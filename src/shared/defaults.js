(() => {
  'use strict';

  const DEFAULT_SETTINGS = {
    enabled: true,
    blurLastMessage: true,
    blurMessages: true,
    blurNames: false,
    blurAvatars: false,
    blurMedia: true,
    blurInput: false,
    hoverReveal: true,
    blurIntensity: 8, // px (range 3..20)
    language: 'id', // 'id' | 'en'
    theme: 'system' // 'system' | 'light' | 'dark'
  };

  function mergeSettings(raw) {
    const merged = { ...DEFAULT_SETTINGS, ...(raw || {}) };
    const intensity = Number(merged.blurIntensity);
    merged.blurIntensity = Number.isFinite(intensity)
      ? Math.min(20, Math.max(3, Math.round(intensity)))
      : DEFAULT_SETTINGS.blurIntensity;
    if (merged.language !== 'id' && merged.language !== 'en') {
      merged.language = DEFAULT_SETTINGS.language;
    }
    if (merged.theme !== 'system' && merged.theme !== 'light' && merged.theme !== 'dark') {
      merged.theme = DEFAULT_SETTINGS.theme;
    }
    return merged;
  }

  globalThis.SarumpunShared = {
    DEFAULT_SETTINGS,
    mergeSettings
  };
})();
