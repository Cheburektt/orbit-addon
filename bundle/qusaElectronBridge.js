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
let miniWin = null;
let miniPendingState = null;

function broadcastMainEvent(channel, payload) {
  for (const w of BrowserWindow.getAllWindows()) {
    if (w !== miniWin && !w.isDestroyed() && !w.webContents.isDestroyed()) {
      w.webContents.send('qusa:event', { channel, payload });
    }
  }
}

function pushStateToElectronMini(st) {
  miniPendingState = st;
  if (miniWin && !miniWin.isDestroyed() && !miniWin.webContents.isDestroyed()) {
    const json = JSON.stringify(st || {});
    miniWin.webContents.executeJavaScript(`window.__applyMiniState && window.__applyMiniState(${json});`, true).catch(() => {});
  }
}

function getElectronMiniHtml() {
  return `<!doctype html><html lang="ru"><head><meta charset="utf-8"><style>
*{box-sizing:border-box;margin:0;padding:0}html,body{width:100%;height:100%;overflow:hidden;background:#0b0f19;font-family:'Google Sans','Segoe UI',system-ui,sans-serif;color:#f8fafc;user-select:none}
#mini{position:relative;width:100%;height:100%;display:flex;align-items:center;justify-content:center;overflow:hidden;background:linear-gradient(135deg,var(--bg1,#1e293b) 0%,var(--bg2,#0f172a) 100%);transition:background .45s ease}
.cover-stage{position:relative;height:100%;aspect-ratio:1/1;max-width:100%;flex-shrink:0;overflow:hidden;background:#0b0f19;box-shadow:0 0 36px rgba(0,0,0,.42)}
.cover-img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;transition:filter .34s,transform .38s,opacity .3s}
#mini:hover .cover-img{filter:blur(11px) brightness(.54) saturate(130%);transform:scale(1.07)}
@keyframes nextIn{from{transform:translateX(100%);opacity:.35}to{transform:translateX(0);opacity:1}}@keyframes nextOut{from{transform:translateX(0);opacity:1}to{transform:translateX(-100%);opacity:.2}}
@keyframes prevIn{from{transform:translateX(-100%);opacity:.35}to{transform:translateX(0);opacity:1}}@keyframes prevOut{from{transform:translateX(0);opacity:1}to{transform:translateX(100%);opacity:.2}}
.anim-next-in{animation:nextIn .36s cubic-bezier(.22,1,.36,1) forwards!important}.anim-next-out{animation:nextOut .36s cubic-bezier(.22,1,.36,1) forwards!important}
.anim-prev-in{animation:prevIn .36s cubic-bezier(.22,1,.36,1) forwards!important}.anim-prev-out{animation:prevOut .36s cubic-bezier(.22,1,.36,1) forwards!important}
.top-bar{position:absolute;top:8px;left:10px;right:10px;z-index:6;display:flex;align-items:center;justify-content:space-between;pointer-events:none;opacity:0;transform:translateY(-10px);transition:opacity .26s,transform .3s}
#mini:hover .top-bar{opacity:1;transform:translateY(0)}
.drag-btn,.close-btn{pointer-events:auto;display:inline-flex;align-items:center;justify-content:center;height:26px;border-radius:999px;border:1px solid rgba(255,255,255,.2);background:rgba(8,12,22,.58);backdrop-filter:blur(12px);color:#f8fafc}
.drag-btn{width:34px;-webkit-app-region:drag;cursor:grab}.close-btn{width:26px;-webkit-app-region:no-drag;cursor:pointer}.close-btn:hover{background:rgba(239,68,68,.82)}
.body{position:absolute;inset:0;z-index:4;display:flex;flex-direction:column;justify-content:flex-end;padding:36px 14px 12px;background:linear-gradient(180deg,rgba(6,9,16,.12),rgba(6,9,16,.78));opacity:0;transform:translateY(10px);pointer-events:none;transition:opacity .28s,transform .32s}
#mini:hover .body{opacity:1;transform:translateY(0);pointer-events:auto}
.meta{display:flex;flex-direction:column;gap:4px;min-width:0;margin-bottom:10px}
.title{font-size:15px;font-weight:800;color:var(--title-col,#93c5fd);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.artist-row{display:flex;align-items:center;gap:6px;min-width:0}.avatar{width:19px;height:19px;border-radius:50%;object-fit:cover;display:none}
.artist{font-size:12px;color:rgba(241,245,249,.88);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.controls{display:flex;align-items:center;justify-content:center;gap:8px;-webkit-app-region:no-drag}
.cbtn{width:30px;height:30px;border-radius:50%;border:none;background:rgba(255,255,255,.1);color:#f8fafc;display:inline-flex;align-items:center;justify-content:center;cursor:pointer}
.cbtn svg{width:14px;height:14px;fill:currentColor}.cbtn.stroke svg{fill:none}.cbtn.primary{width:36px;height:36px;background:var(--title-col,#60a5fa);color:#090d16}.cbtn.active{color:var(--title-col,#60a5fa)}.cbtn.off{opacity:.54}
</style></head><body><div id="mini" data-wide="0"><div class="cover-stage" id="stage"></div><div class="top-bar"><div class="drag-btn" title="Переместить"><svg width="16" height="10" viewBox="0 0 16 10" fill="currentColor"><circle cx="3" cy="2.5" r="1.35"/><circle cx="8" cy="2.5" r="1.35"/><circle cx="13" cy="2.5" r="1.35"/><circle cx="3" cy="7.5" r="1.35"/><circle cx="8" cy="7.5" r="1.35"/><circle cx="13" cy="7.5" r="1.35"/></svg></div><button class="close-btn" id="btn-close">✕</button></div><div class="body"><div class="meta"><div class="title" id="m-title">Нет трека</div><div class="artist-row"><img class="avatar" id="m-avatar"/><div class="artist" id="m-artist"></div></div></div><div class="controls"><button class="cbtn stroke" id="btn-shuf">⇄</button><button class="cbtn" id="btn-prev">⏮</button><button class="cbtn primary" id="btn-toggle">▶</button><button class="cbtn" id="btn-next">⏭</button><button class="cbtn stroke" id="btn-rep">↻</button></div></div></div><script>
const mini=document.getElementById('mini'),stage=document.getElementById('stage');
const sync=()=>{const w=window.innerWidth||216,h=window.innerHeight||216;mini.style.setProperty('--mini-h',h+'px');mini.setAttribute('data-wide',w>h*1.16?'1':'0');};
window.addEventListener('resize',sync);sync();
let lastK='',lastC='',dir='next';
document.getElementById('btn-close').onclick=()=>console.log('QMINI:close');
['shuf:shuffle','prev:prev','toggle:toggle','next:next','rep:repeat'].forEach(p=>{const [id,a]=p.split(':');document.getElementById('btn-'+id).onclick=()=>{if(a==='prev')dir='prev';if(a==='next')dir='next';console.log('QMINI:ctrl:'+a);};});
window.__applyMiniState=(st)=>{if(!st)return;if(st.titleColor)mini.style.setProperty('--title-col',st.titleColor);if(st.bg1)mini.style.setProperty('--bg1',st.bg1);if(st.bg2)mini.style.setProperty('--bg2',st.bg2);if(st.swipeDir)dir=st.swipeDir;document.getElementById('m-title').textContent=st.title||'Нет трека';document.getElementById('m-artist').textContent=st.artist||'';const av=document.getElementById('m-avatar');const as=st.artistAvatar||st.thumb||'';if(as){av.src=as;av.style.display='block';}else av.style.display='none';document.getElementById('btn-toggle').textContent=st.playing?'❚❚':'▶';document.getElementById('btn-shuf').classList.toggle('active',!!st.shuffle);document.getElementById('btn-rep').classList.toggle('active',(st.repeatMode||'ALL')!=='OFF');const tk=(st.artist||'')+'|'+(st.title||'');const isNew=tk!==lastK&&lastK!=='';lastK=tk;const src=st.thumb||'';if(!src){if(window.__cT){clearTimeout(window.__cT);window.__cT=null;}stage.querySelectorAll('img').forEach(x=>x.remove());window.__cI=null;lastC='';return;}if(src!==lastC||isNew||!window.__cI||!window.__cI.isConnected){lastC=src;if(window.__cT){clearTimeout(window.__cT);window.__cT=null;}if(!isNew&&window.__cI&&window.__cI.isConnected){stage.querySelectorAll('img').forEach(x=>{if(x!==window.__cI)x.remove();});if(window.__cI.src!==src)window.__cI.src=src;}else{const prev=(window.__cI&&window.__cI.isConnected)?window.__cI:stage.querySelector('img:last-of-type');stage.querySelectorAll('img').forEach(x=>{if(x!==prev)x.remove();});const im=document.createElement('img');im.className='cover-img';im.src=src;window.__cI=im;if(isNew&&prev){prev.classList.add(dir==='prev'?'anim-prev-out':'anim-next-out');im.classList.add(dir==='prev'?'anim-prev-in':'anim-next-in');stage.appendChild(im);window.__cT=setTimeout(()=>{window.__cT=null;stage.querySelectorAll('img').forEach(x=>{if(x!==window.__cI)x.remove();});if(window.__cI)window.__cI.classList.remove('anim-next-in','anim-prev-in');},390);}else{if(prev)prev.remove();stage.appendChild(im);}}}};
</script></body></html>`;
}

function openElectronMiniWindow(opts) {
  const x = Math.max(0, Math.round(Number(opts && opts.x) || 120));
  const y = Math.max(0, Math.round(Number(opts && opts.y) || 120));
  const w = Math.max(150, Math.min(620, Math.round(Number(opts && opts.width) || 216)));
  const h = Math.max(150, Math.min(460, Math.round(Number(opts && opts.height) || 216)));
  if (opts && opts.state) miniPendingState = opts.state;
  if (miniWin && !miniWin.isDestroyed()) {
    try { miniWin.setBounds({ x, y, width: w, height: h }); miniWin.setAlwaysOnTop(true, 'floating'); miniWin.show(); } catch {}
    if (miniPendingState) pushStateToElectronMini(miniPendingState);
    return { ok: true, native: true };
  }
  miniWin = new BrowserWindow({
    x, y, width: w, height: h, minWidth: 150, minHeight: 150, maxWidth: 620, maxHeight: 460,
    frame: false, alwaysOnTop: true, skipTaskbar: true, resizable: true, backgroundColor: '#0b0f19',
    webPreferences: { contextIsolation: true, nodeIntegration: false, sandbox: true },
  });
  miniWin.webContents.on('console-message', (_ev, _lvl, msg) => {
    if (typeof msg !== 'string' || !msg.startsWith('QMINI:')) return;
    const cmd = msg.slice(6);
    if (cmd === 'close') {
      if (miniWin && !miniWin.isDestroyed()) miniWin.hide();
      broadcastMainEvent('window:mini-player-closed', true);
    } else if (cmd.startsWith('ctrl:')) {
      broadcastMainEvent('window:mini-player-control', cmd.slice(5));
    }
  });
  miniWin.on('close', (e) => {
    if (!shuttingDown && miniWin && !miniWin.isDestroyed()) {
      e.preventDefault();
      miniWin.hide();
      broadcastMainEvent('window:mini-player-closed', true);
    }
  });
  miniWin.webContents.on('did-finish-load', () => {
    if (miniPendingState) pushStateToElectronMini(miniPendingState);
  });
  miniWin.loadURL('data:text/html;charset=utf-8,' + encodeURIComponent(getElectronMiniHtml())).catch(() => {});
  return { ok: true, native: true };
}

function getAddonDir() {
  const orbitDir = path.join(os.homedir(), '.gemini', 'antigravity', 'rust-addons', 'orbit');
  if (fs.existsSync(orbitDir)) return orbitDir;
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
  const orbitBin = path.join(addonDir, 'orbit-addon.exe');
  const binPath = fs.existsSync(orbitBin) ? orbitBin : path.join(addonDir, 'qusa-addon.exe');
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

let cachedBundleJs = null;

function readBundleScriptsSync() {
  if (cachedBundleJs !== null) return cachedBundleJs;
  const addonDir = getAddonDir();
  const parts = [];
  for (const rel of ['qusaCustomUI.js', 'qusaMusicApp.js']) {
    const fp = path.join(addonDir, rel);
    if (fs.existsSync(fp)) {
      parts.push(`\n// --- ${rel} ---\n` + fs.readFileSync(fp, 'utf8'));
    }
  }
  cachedBundleJs = parts.join('\n');
  return cachedBundleJs;
}

async function injectQusaIntoWebContents(wc, hwndHint) {
  try {
    const url = wc.getURL() || '';
    if (!/^https?:\/\/(127\.0\.0\.1|localhost)(:\d+)?\//i.test(url)) return;
    const sc = await ensureSidecar(hwndHint);
    if (!sc) return;

    let bootstrapJs = '';
    try {
      const r = await httpRequestLocal('GET', '/bootstrap');
      if (r.status >= 200 && r.status < 300) {
        bootstrapJs = r.body.toString('utf8');
      }
    } catch {}

    const combined = bootstrapJs + '\n' + readBundleScriptsSync();
    if (combined.trim() && !wc.isDestroyed()) {
      await wc.executeJavaScript(combined, true).catch(() => {});
    }
  } catch {}
}

function registerHandlers() {
  ipcMain.handle('qusa:invoke', async (_ev, channel, args) => {
    const ch = String(channel || '');
    if (ch === 'window:mini-player-open') {
      return openElectronMiniWindow(Array.isArray(args) ? args[0] : {});
    }
    if (ch === 'window:mini-player-close') {
      if (miniWin && !miniWin.isDestroyed()) miniWin.hide();
      return { ok: true };
    }
    if (ch === 'window:mini-player-state') {
      pushStateToElectronMini(Array.isArray(args) ? args[0] : {});
      return { ok: true };
    }
    const sc = await ensureSidecar(primaryHwnd);
    if (!sc) return { ok: false, error: 'Orbit sidecar is not running' };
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
  if (miniWin && !miniWin.isDestroyed()) {
    try { miniWin.destroy(); } catch {}
    miniWin = null;
  }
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
    // Pre-warm Rust sidecar and cache UI bundle in RAM immediately at app startup (parallel with language_server!)
    // so dom-ready injection runs in <5ms with zero cold-start delay.
    try { readBundleScriptsSync(); } catch {}
    void ensureSidecar(0);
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
