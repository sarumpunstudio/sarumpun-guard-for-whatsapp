(() => {
  'use strict';

  const { DEFAULT_SETTINGS, mergeSettings } = globalThis.SarumpunShared;
  const { getStrings } = globalThis.SarumpunI18n;

  let settings = { ...DEFAULT_SETTINGS };
  const darkMedia = window.matchMedia('(prefers-color-scheme: dark)');

  const el = {
    heroCard: document.getElementById('hero-card'),
    statusText: document.getElementById('status-text'),
    masterDesc: document.getElementById('master-desc'),
    toggleEnabled: document.getElementById('toggle-enabled'),
    blurIntensity: document.getElementById('blur-intensity'),
    blurValue: document.getElementById('blur-value'),
    btnTheme: document.getElementById('btn-theme')
  };

  function setText(id, value) {
    const node = document.getElementById(id);
    if (node) node.textContent = value;
  }

  function applyTheme() {
    const t = getStrings(settings.language);
    const pref = settings.theme || 'system';
    const resolved = pref === 'system' ? (darkMedia.matches ? 'dark' : 'light') : pref;

    document.documentElement.dataset.theme = resolved;
    document.documentElement.dataset.themePref = pref;

    const label =
      pref === 'light' ? t.themeLight : pref === 'dark' ? t.themeDark : t.themeSystem;
    if (el.btnTheme) {
      el.btnTheme.title = label;
      el.btnTheme.setAttribute('aria-label', label);
    }
  }

  function nextTheme() {
    const order = darkMedia.matches ? ['system', 'light', 'dark'] : ['system', 'dark', 'light'];
    const idx = order.indexOf(settings.theme || 'system');
    return order[(idx + 1) % order.length];
  }

  function applyTranslations() {
    const t = getStrings(settings.language);
    document.documentElement.lang = settings.language;

    setText('brand-name', t.brandName);
    setText('brand-by', t.brandBy);
    setText('section-blur', t.sectionBlur);
    setText('lbl-blurLastMessage', t.blurLastMessage);
    setText('desc-blurLastMessage', t.blurLastMessageDesc);
    setText('lbl-blurMessages', t.blurMessages);
    setText('desc-blurMessages', t.blurMessagesDesc);
    setText('lbl-blurMedia', t.blurMedia);
    setText('desc-blurMedia', t.blurMediaDesc);
    setText('lbl-blurNames', t.blurNames);
    setText('desc-blurNames', t.blurNamesDesc);
    setText('lbl-blurAvatars', t.blurAvatars);
    setText('desc-blurAvatars', t.blurAvatarsDesc);
    setText('lbl-blurInput', t.blurInput);
    setText('desc-blurInput', t.blurInputDesc);
    setText('section-behavior', t.sectionBehavior);
    setText('lbl-hoverReveal', t.hoverReveal);
    setText('desc-hoverReveal', t.hoverRevealDesc);
    setText('lbl-blurIntensity', t.blurIntensity);
    setText('shortcuts-hint', t.shortcutsHint);
    setText('footer-text', t.footerText);

    for (const btn of document.querySelectorAll('.lang-btn')) {
      btn.classList.toggle('active', btn.dataset.lang === settings.language);
    }
  }

  function syncRangeTrack(val) {
    const min = Number(el.blurIntensity.min) || 3;
    const max = Number(el.blurIntensity.max) || 20;
    const pct = Math.max(0, Math.min(100, ((val - min) / (max - min)) * 100));
    el.blurIntensity.style.setProperty('--range-pct', `${pct}%`);
  }

  function renderState() {
    const t = getStrings(settings.language);
    applyTheme();
    applyTranslations();

    el.toggleEnabled.checked = settings.enabled;
    el.heroCard.classList.toggle('paused', !settings.enabled);

    if (settings.enabled) {
      el.statusText.textContent = t.statusActive;
      el.masterDesc.textContent = t.masterDescActive;
    } else {
      el.statusText.textContent = t.statusPaused;
      el.masterDesc.textContent = t.masterDescPaused;
    }

    for (const input of document.querySelectorAll('input[data-setting]')) {
      const key = input.dataset.setting;
      input.checked = Boolean(settings[key]);
    }

    el.blurIntensity.value = settings.blurIntensity;
    el.blurValue.textContent = `${settings.blurIntensity}px`;
    syncRangeTrack(settings.blurIntensity);
  }

  function savePatch(patch) {
    settings = mergeSettings({ ...settings, ...patch });
    renderState();
    chrome.storage.local.set(patch);
  }

  el.toggleEnabled.addEventListener('change', () => {
    savePatch({ enabled: el.toggleEnabled.checked });
  });

  if (el.btnTheme) {
    el.btnTheme.addEventListener('click', () => {
      savePatch({ theme: nextTheme() });
    });
  }

  darkMedia.addEventListener('change', () => {
    if ((settings.theme || 'system') === 'system') {
      applyTheme();
    }
  });

  for (const input of document.querySelectorAll('input[data-setting]')) {
    input.addEventListener('change', () => {
      savePatch({ [input.dataset.setting]: input.checked });
    });
  }

  el.blurIntensity.addEventListener('input', () => {
    const val = Number(el.blurIntensity.value);
    el.blurValue.textContent = `${val}px`;
    syncRangeTrack(val);
    savePatch({ blurIntensity: val });
  });

  for (const btn of document.querySelectorAll('.lang-btn')) {
    btn.addEventListener('click', () => {
      savePatch({ language: btn.dataset.lang });
    });
  }

  chrome.storage.local.get(DEFAULT_SETTINGS, (stored) => {
    settings = mergeSettings(stored);
    renderState();
  });

  chrome.storage.onChanged.addListener((changes, areaName) => {
    if (areaName !== 'local') return;
    const patch = {};
    for (const [k, change] of Object.entries(changes)) {
      patch[k] = change.newValue;
    }
    settings = mergeSettings({ ...settings, ...patch });
    renderState();
  });
})();
