(function () {
  if (window.qusaBridge) return;
  const host = window.__agyRustBridge;
  if (!host || typeof host.invoke !== 'function') return;

  const inv = (ch, ...args) => host.invoke(ch, ...args);
  const sub = (ch, cb) => (typeof host.subscribe === 'function' ? host.subscribe(ch, cb) : () => {});

  const qusaBridge = {
    saveConfig: (cfg) => inv('qusa:save-config', cfg),
    miniPlayerOpen: (payload) => inv('window:mini-player-open', payload),
    miniPlayerClose: () => inv('window:mini-player-close'),
    miniPlayerState: (payload) => inv('window:mini-player-state', payload),
    onMiniPlayerControl: (cb) => sub('window:mini-player-control', cb),
    onMiniPlayerClosed: (cb) => sub('window:mini-player-closed', cb),
    getMediaState: () => inv('qusa:get-media-state'),
    mediaControl: (action) => inv('qusa:media-control', action),
    mediaSeek: (seconds) => inv('qusa:media-seek', seconds),
    getLyrics: (payload) => inv('qusa:get-lyrics', payload),
    getHdCover: (payload) => inv('qusa:get-hd-cover', payload),
    isFullScreen: () => Promise.resolve(Boolean(document.fullscreenElement)),
    translateText: (payload) => inv('qusa:translate-text', payload),
    pickFont: () => inv('qusa:pick-font'),
    pickBg: () => inv('qusa:pick-bg'),
    pickModelIcon: () => inv('qusa:pick-model-icon'),
    pickSnowdriftImg: () => inv('qusa:pick-snowdrift-img'),
    getActivityStats: () => inv('qusa:get-activity-stats'),
    startWorkSession: (payload) => inv('qusa:start-work-session', payload),
    stopWorkSession: () => inv('qusa:stop-work-session'),
    getWorkStatus: () => inv('qusa:get-work-status'),
    respondWorkPermission: (payload) => inv('qusa:respond-work-permission', payload),
    fetchImageDataUrl: (payload) => inv('qusa:fetch-image-dataurl', payload),
    writeClipboardImage: (dataUrl) => inv('qusa:write-clipboard-image', dataUrl),
    pasteClipboard: () => inv('qusa:paste-clipboard'),
    ieDebugLog: (payload) => inv('qusa:ie-debug-log', payload),
    listAccounts: () => inv('qusa:accounts-list'),
    saveCurrentAccount: (label) => inv('qusa:accounts-save-current', label),
    switchAccount: (id) => inv('qusa:accounts-switch', id),
    addAccount: () => inv('qusa:accounts-add'),
    removeAccount: (id) => inv('qusa:accounts-remove', id),
    musicAppInit: () => inv('qusa:music-app-init'),
    musicAppSaveLib: (lib) => inv('qusa:music-app-save-lib', lib),
    musicAppHome: () => inv('qusa:music-app-home'),
    musicAppSearch: (q) => inv('qusa:music-app-search', q),
    musicAppArtist: (id) => inv('qusa:music-app-artist', id),
    musicAppAlbum: (id) => inv('qusa:music-app-album', id),
    musicAppWave: (track) => inv('qusa:music-app-wave', track),
    musicAppSimilar: (seeds) => inv('qusa:music-app-similar', seeds),
    musicAppImportUrl: (url) => inv('qusa:music-app-import-url', url),
    musicAppResolve: (payload) => inv('qusa:music-app-resolve', payload),
    musicAppDownload: (track) => inv('qusa:music-app-download', track),
    onMusicAppDownloadProgress: (cb) => sub('qusa:music-app-dl-progress', cb),
    musicAppDeleteDownload: (id) => inv('qusa:music-app-delete-download', id),
    musicAppPickLocal: () => inv('qusa:music-app-pick-local'),
    musicAppTestNetwork: () => inv('qusa:music-app-test-network'),
    musicAppSpotifyLogin: () => inv('qusa:music-app-spotify-login'),
    musicAppSpotifyLogout: () => inv('qusa:music-app-spotify-logout'),
    musicAppSpotifyStatus: () => inv('qusa:music-app-spotify-status'),
  };

  try {
    Object.defineProperty(window, 'qusaBridge', {
      value: qusaBridge,
      writable: false,
      configurable: true,
      enumerable: true,
    });
  } catch {
    window.qusaBridge = qusaBridge;
  }
})();
