// === QUSA_ELECTRON_PRELOAD_START ===
(function () {
  try {
    const { contextBridge: __qCb, ipcRenderer: __qIpc } = require('electron');
    const __qInv = (ch, ...args) => __qIpc.invoke('qusa:invoke', ch, args);
    const __qListeners = new Map();
    __qIpc.on('qusa:event', (_ev, msg) => {
      if (!msg || !msg.channel) return;
      const set = __qListeners.get(msg.channel);
      if (!set) return;
      for (const cb of Array.from(set)) {
        try { cb(msg.payload); } catch {}
      }
    });
    const __qSub = (ch, cb) => {
      if (typeof cb !== 'function') return () => {};
      let set = __qListeners.get(ch);
      if (!set) { set = new Set(); __qListeners.set(ch, set); }
      set.add(cb);
      return () => { set.delete(cb); if (set.size === 0) __qListeners.delete(ch); };
    };
    const __qusaBridge = {
      saveConfig: (cfg) => __qInv('qusa:save-config', cfg),
      miniPlayerOpen: (payload) => __qInv('window:mini-player-open', payload),
      miniPlayerClose: () => __qInv('window:mini-player-close'),
      miniPlayerState: (payload) => __qInv('window:mini-player-state', payload),
      onMiniPlayerControl: (cb) => __qSub('window:mini-player-control', cb),
      onMiniPlayerClosed: (cb) => __qSub('window:mini-player-closed', cb),
      getMediaState: () => __qInv('qusa:get-media-state'),
      mediaControl: (action) => __qInv('qusa:media-control', action),
      mediaSeek: (seconds) => __qInv('qusa:media-seek', seconds),
      getLyrics: (payload) => __qInv('qusa:get-lyrics', payload),
      getHdCover: (payload) => __qInv('qusa:get-hd-cover', payload),
      isFullScreen: () => Promise.resolve(Boolean(document.fullscreenElement)),
      translateText: (payload) => __qInv('qusa:translate-text', payload),
      pickFont: () => __qInv('qusa:pick-font'),
      pickBg: () => __qInv('qusa:pick-bg'),
      pickModelIcon: () => __qInv('qusa:pick-model-icon'),
      pickSnowdriftImg: () => __qInv('qusa:pick-snowdrift-img'),
      getActivityStats: () => __qInv('qusa:get-activity-stats'),
      startWorkSession: (payload) => __qInv('qusa:start-work-session', payload),
      stopWorkSession: () => __qInv('qusa:stop-work-session'),
      getWorkStatus: () => __qInv('qusa:get-work-status'),
      respondWorkPermission: (payload) => __qInv('qusa:respond-work-permission', payload),
      fetchImageDataUrl: (payload) => __qInv('qusa:fetch-image-dataurl', payload),
      writeClipboardImage: (dataUrl) => __qInv('qusa:write-clipboard-image', dataUrl),
      pasteClipboard: () => __qInv('qusa:paste-clipboard'),
      ieDebugLog: (payload) => __qInv('qusa:ie-debug-log', payload),
      listAccounts: () => __qInv('qusa:accounts-list'),
      saveCurrentAccount: (label) => __qInv('qusa:accounts-save-current', label),
      switchAccount: (id) => __qInv('qusa:accounts-switch', id),
      addAccount: () => __qInv('qusa:accounts-add'),
      removeAccount: (id) => __qInv('qusa:accounts-remove', id),
      musicAppInit: () => __qInv('qusa:music-app-init'),
      musicAppSaveLib: (lib) => __qInv('qusa:music-app-save-lib', lib),
      musicAppHome: () => __qInv('qusa:music-app-home'),
      musicAppSearch: (q) => __qInv('qusa:music-app-search', q),
      musicAppArtist: (id) => __qInv('qusa:music-app-artist', id),
      musicAppAlbum: (id) => __qInv('qusa:music-app-album', id),
      musicAppWave: (track) => __qInv('qusa:music-app-wave', track),
      musicAppSimilar: (seeds) => __qInv('qusa:music-app-similar', seeds),
      musicAppImportUrl: (url) => __qInv('qusa:music-app-import-url', url),
      musicAppResolve: (payload) => __qInv('qusa:music-app-resolve', payload),
      musicAppDownload: (track) => __qInv('qusa:music-app-download', track),
      onMusicAppDownloadProgress: (cb) => __qSub('qusa:music-app-dl-progress', cb),
      musicAppDeleteDownload: (id) => __qInv('qusa:music-app-delete-download', id),
      musicAppPickLocal: () => __qInv('qusa:music-app-pick-local'),
      musicAppTestNetwork: () => __qInv('qusa:music-app-test-network'),
      musicAppSpotifyLogin: () => __qInv('qusa:music-app-spotify-login'),
      musicAppSpotifyLogout: () => __qInv('qusa:music-app-spotify-logout'),
      musicAppSpotifyStatus: () => __qInv('qusa:music-app-spotify-status'),
    };
    __qCb.exposeInMainWorld('qusaBridge', __qusaBridge);
  } catch (e) {
    console.error('[QusaElectronPreload]', e);
  }
})();
// === QUSA_ELECTRON_PRELOAD_END ===
