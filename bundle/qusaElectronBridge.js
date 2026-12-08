'use strict';

const { app, BrowserWindow, ipcMain, protocol } = require('electron');
const { spawn } = require('node:child_process');
const crypto = require('node:crypto');
const fs = require('node:fs');
const http = require('node:http');
const os = require('node:os');
const path = require('node:path');

let initialized = false;
let sidecarProc = null;
let sidecarPort = 0;
let sidecarToken = '';
let sidecarReadyPromise = null;
let sseReq = null;
let shuttingDown = false;
let primaryHwnd = 0;

function getAddonDir() {
  return path.join(os.homedir(), '.gemini', 'antigravity', 'rust-addons', 'qusa');
}

function readWindowHwnd(win) {
  try {
    const buf = win.getNativeWindowHandle();
    if (!buf || buf.length < 4) return 0;
    if (buf.length >= 8 && typeof buf.readBigInt64LE === 'function') {
      return Number(buf.readBigInt64LE(0));
    }
    return buf.readInt32LE(0);
  } catch {
    return 0;
  }
}

function ensureSidecar(hwndHint) {
  if (sidecarReadyPromise) return sidecarReadyPromise;
  const addonDir = getAddonDir();
  const binPath = path.join(addonDir, 'qusa-addon.exe');
  if (!fs.existsSync(binPath)) {
    return Promise.resolve(null);
  }

  sidecarToken = crypto.randomBytes(32).toString('hex');
  const hwndVal = hwndHint || primaryHwnd || 0;

  sidecarReadyPromise = new Promise((resolve) => {
    let settled = false;
    const done = (val) => {
      if (settled) return;
      settled = true;
      resolve(val);
    };

    try {
      const env = {
        ...process.env,
        ANTIGRAVITY_RUST_EXE: process.execPath,
        ANTIGRAVITY_RUST_PID: String(process.pid),
      };
      sidecarProc = spawn(
        binPath,
        ['--port', '0', '--token', sidecarToken, '--parent-hwnd', String(hwndVal), '--addon-dir', addonDir],
        {
          cwd: addonDir,
          env,
          stdio: ['ignore', 'pipe', 'ignore'],
          windowsHide: true,
        }
      );

      let buf = '';
      sidecarProc.stdout.on('data', (chunk) => {
        buf += chunk.toString('utf8');
        let idx;
        while ((idx = buf.indexOf('\n')) !== -1) {
          const line = buf.slice(0, idx).trim();
          buf = buf.slice(idx + 1);
          if (line.startsWith('SIDECAR_PORT=')) {
            const p = parseInt(line.slice('SIDECAR_PORT='.length).trim(), 10);
            if (p > 0) {
              sidecarPort = p;
              startSseListener();
              done({ port: sidecarPort, token: sidecarToken });
            }
          }
        }
      });

      sidecarProc.on('exit', () => {
        sidecarProc = null;
        sidecarPort = 0;
        if (!settled) done(null);
      });
      sidecarProc.on('error', () => {
        sidecarProc = null;
        if (!settled) done(null);
      });

      setTimeout(() => {
        if (!settled) done(sidecarPort > 0 ? { port: sidecarPort, token: sidecarToken } : null);
      }, 10000);
    } catch {
      done(null);
    }
  });

  return sidecarReadyPromise;
}

function httpRequestLocal(method, reqPath, headers, bodyBuf) {
  return new Promise((resolve, reject) => {
    if (!sidecarPort) return reject(new Error('sidecar not ready'));
    const req = http.request(
      {
        hostname: '127.0.0.1',
        port: sidecarPort,
        path: reqPath,
        method,
        headers: {
          Authorization: `Bearer ${sidecarToken}`,
          ...(headers || {}),
        },
      },
      (res) => {
        const chunks = [];
        res.on('data', (c) => chunks.push(c));
        res.on('end', () => {
          resolve({
            status: res.statusCode || 200,
            headers: res.headers,
            body: Buffer.concat(chunks),
          });
        });
      }
    );
    req.on('error', reject);
    if (bodyBuf && bodyBuf.length) req.write(bodyBuf);
    req.end();
  });
}

function startSseListener() {
  if (shuttingDown || !sidecarPort || sseReq) return;
  try {
    sseReq = http.request(
      {
        hostname: '127.0.0.1',
        port: sidecarPort,
        path: '/events',
        method: 'GET',
        headers: { Authorization: `Bearer ${sidecarToken}` },
      },
      (res) => {
        let raw = Buffer.alloc(0);
        res.on('data', (chunk) => {
          raw = Buffer.concat([raw, chunk]);
          let nl;
          while ((nl = raw.indexOf(0x0a)) !== -1) {
            const line = raw.slice(0, nl).toString('utf8').trim();
            raw = raw.slice(nl + 1);
            if (line.startsWith('data:')) {
              try {
                const msg = JSON.parse(line.slice(5).trim());
                if (msg && msg.channel) {
                  for (const w of BrowserWindow.getAllWindows()) {
                    if (!w.isDestroyed() && !w.webContents.isDestroyed()) {
                      w.webContents.send('qusa:event', msg);
                    }
                  }
                }
              } catch {}
            }
          }
        });
        res.on('end', () => {
          sseReq = null;
          if (!shuttingDown && sidecarProc) setTimeout(startSseListener, 2000);
        });
      }
    );
    sseReq.on('error', () => {
      sseReq = null;
      if (!shuttingDown && sidecarProc) setTimeout(startSseListener, 2000);
    });
    sseReq.end();
  } catch {
    sseReq = null;
  }
}

async function injectQusaIntoWebContents(wc, hwndHint) {
  try {
    const url = wc.getURL() || '';
    if (!/^https?:\/\/(127\.0\.0\.1|localhost)(:\d+)?\//i.test(url)) return;
    const sc = await ensureSidecar(hwndHint);
    if (!sc) return;

    const addonDir = getAddonDir();
    let bootstrapJs = '';
    try {
      const r = await httpRequestLocal('GET', '/bootstrap');
      if (r.status >= 200 && r.status < 300) {
        bootstrapJs = r.body.toString('utf8');
      }
    } catch {}

    const parts = [bootstrapJs];
    for (const rel of ['qusaCustomUI.js', 'qusaMusicApp.js']) {
      const fp = path.join(addonDir, rel);
      if (fs.existsSync(fp)) {
        parts.push(`\n// --- ${rel} ---\n` + fs.readFileSync(fp, 'utf8'));
      }
    }
    const combined = parts.join('\n');
    if (combined.trim() && !wc.isDestroyed()) {
      await wc.executeJavaScript(combined, true).catch(() => {});
    }
  } catch {}
}

function registerHandlers() {
  ipcMain.handle('qusa:invoke', async (_ev, channel, args) => {
    const sc = await ensureSidecar(primaryHwnd);
    if (!sc) return { ok: false, error: 'Qusa sidecar is not running' };
    try {
      const payload = Buffer.from(
        JSON.stringify({ channel: String(channel || ''), args: Array.isArray(args) ? args : [] }),
        'utf8'
      );
      const res = await httpRequestLocal(
        'POST',
        '/ipc',
        { 'Content-Type': 'application/json', 'Content-Length': String(payload.length) },
        payload
      );
      const parsed = JSON.parse(res.body.toString('utf8'));
      if (parsed && typeof parsed === 'object' && Object.prototype.hasOwnProperty.call(parsed, 'value')) {
        return parsed.value;
      }
      return parsed;
    } catch (e) {
      return { ok: false, error: String(e && e.message ? e.message : e) };
    }
  });

  try {
    protocol.handle('agy-theme', async (request) => {
      const sc = await ensureSidecar(primaryHwnd);
      if (!sc) return new Response('sidecar unavailable', { status: 502 });
      try {
        const u = new URL(request.url);
        const targetPath = `/protocol/agy-theme/${u.host}${u.pathname}${u.search}`;
        const fwdHeaders = {};
        const range = request.headers.get('range');
        if (range) fwdHeaders.Range = range;
        const r = await httpRequestLocal('GET', targetPath, fwdHeaders);
        const outHeaders = {
          'Content-Type': r.headers['content-type'] || 'application/octet-stream',
          'Access-Control-Allow-Origin': '*',
          'Cache-Control': 'private, max-age=3600',
        };
        if (r.headers['content-range']) outHeaders['Content-Range'] = r.headers['content-range'];
        if (r.headers['accept-ranges']) outHeaders['Accept-Ranges'] = r.headers['accept-ranges'];
        return new Response(r.body, { status: r.status, headers: outHeaders });
      } catch {
        return new Response('proxy error', { status: 502 });
      }
    });
  } catch {}
}

function stopSidecar() {
  shuttingDown = true;
  if (sseReq) {
    try { sseReq.destroy(); } catch {}
    sseReq = null;
  }
  if (sidecarProc) {
    try { sidecarProc.kill(); } catch {}
    sidecarProc = null;
  }
}

function init() {
  if (initialized) return;
  initialized = true;

  app.whenReady().then(() => {
    registerHandlers();
    for (const w of BrowserWindow.getAllWindows()) {
      const h = readWindowHwnd(w);
      if (h && !primaryHwnd) primaryHwnd = h;
      w.webContents.on('dom-ready', () => { void injectQusaIntoWebContents(w.webContents, h); });
    }
  });

  app.on('browser-window-created', (_ev, win) => {
    const h = readWindowHwnd(win);
    if (h && !primaryHwnd) primaryHwnd = h;
    win.webContents.on('dom-ready', () => {
      const curH = readWindowHwnd(win) || primaryHwnd;
      if (curH && !primaryHwnd) primaryHwnd = curH;
      void injectQusaIntoWebContents(win.webContents, curH);
    });
  });

  app.on('before-quit', stopSidecar);
  app.on('will-quit', stopSidecar);
}

module.exports = { init };
