(() => {
  'use strict';

  const { DEFAULT_SETTINGS, mergeSettings } = globalThis.SarumpunShared;

  let settings = { ...DEFAULT_SETTINGS };
  let scanScheduled = false;

  /**
   * Apply current settings as CSS classes and variables on <html>.
   */
  function applyRootClasses() {
    const root = document.documentElement;
    if (!root) return;

    root.classList.toggle('sg-enabled', Boolean(settings.enabled));
    root.classList.toggle('sg-blur-last-msg', Boolean(settings.blurLastMessage));
    root.classList.toggle('sg-blur-messages', Boolean(settings.blurMessages));
    root.classList.toggle('sg-blur-names', Boolean(settings.blurNames));
    root.classList.toggle('sg-blur-avatars', Boolean(settings.blurAvatars));
    root.classList.toggle('sg-blur-media', Boolean(settings.blurMedia));
    root.classList.toggle('sg-blur-input', Boolean(settings.blurInput));
    root.classList.toggle('sg-hover-reveal', Boolean(settings.hoverReveal));

    const blurPx = settings.blurIntensity;
    const mediaPx = Math.min(28, Math.round(blurPx * 1.65));
    root.style.setProperty('--sg-blur-amount', `${blurPx}px`);
    root.style.setProperty('--sg-blur-media-amount', `${mediaPx}px`);
  }

  /**
   * Structural DOM tagger for WhatsApp Web.
   * Resilient to hashed class name changes because it inspects layout structure
   * and ARIA/data attributes inside #pane-side and #main.
   */
  function tagWhatsAppDom() {
    scanScheduled = false;

    const paneSide = document.getElementById('pane-side');
    if (paneSide) {
      const rows = paneSide.querySelectorAll('[role="listitem"], [role="row"]');
      for (const row of rows) {
        tagChatRow(row);
      }
    }

    const main = document.getElementById('main');
    if (main) {
      const header = main.querySelector('header');
      if (header) {
        tagHeader(header);
      }
      const msgRows = main.querySelectorAll('[data-id]');
      for (const msgRow of msgRows) {
        if (!msgRow.hasAttribute('data-sg-tagged-msg')) {
          msgRow.setAttribute('data-sg-tagged-msg', '1');
          const bubble =
            msgRow.querySelector('[data-testid="msg-container"]') ||
            msgRow.querySelector('.copyable-text')?.closest('div[class]')?.parentElement ||
            msgRow.firstElementChild;
          if (bubble && bubble !== msgRow) {
            bubble.setAttribute('data-sg-role', 'msg-bubble');
          } else {
            msgRow.setAttribute('data-sg-role', 'msg-bubble');
          }
        }
      }
    }
  }

  /**
   * Identify avatar, contact name, and last message preview inside a sidebar chat row.
   */
  function tagChatRow(row) {
    if (!(row instanceof HTMLElement)) return;

    if (!row.querySelector('[data-sg-role="avatar"]')) {
      const avatar =
        row.querySelector('img[src*="pps.whatsapp.net"], img[src*="dyn.web.whatsapp.com"], img[draggable="false"]') ||
        row.querySelector('[data-testid="default-user"], [data-testid="default-group"]');
      if (avatar) {
        avatar.setAttribute('data-sg-role', 'avatar');
      }
    }

    const testIdTitle = row.querySelector('[data-testid="cell-frame-title"]');
    const testIdSecondary = row.querySelector('[data-testid="cell-frame-secondary"]');
    if (testIdTitle && !testIdTitle.hasAttribute('data-sg-role')) {
      testIdTitle.setAttribute('data-sg-role', 'contact-name');
    }
    if (testIdSecondary && !testIdSecondary.hasAttribute('data-sg-role')) {
      testIdSecondary.setAttribute('data-sg-role', 'last-msg');
    }
    if (testIdTitle && testIdSecondary) return;

    let container = row;
    for (let depth = 0; depth < 5; depth++) {
      const children = Array.from(container.children).filter(
        (el) => el instanceof HTMLElement && el.offsetHeight > 0
      );
      if (children.length === 1) {
        container = children[0];
      } else {
        break;
      }
    }

    const candidates = Array.from(container.children).filter((el) => el instanceof HTMLElement);
    let textColumn = null;
    for (const child of candidates) {
      const subRows = Array.from(child.children).filter((el) => el instanceof HTMLElement);
      if (subRows.length >= 2 && child.innerText && child.innerText.trim().length > 0) {
        textColumn = child;
        break;
      }
    }

    if (!textColumn) {
      for (const child of candidates) {
        for (const grand of Array.from(child.children)) {
          if (
            grand instanceof HTMLElement &&
            grand.children.length >= 2 &&
            grand.innerText &&
            grand.innerText.trim().length > 0
          ) {
            textColumn = grand;
            break;
          }
        }
        if (textColumn) break;
      }
    }

    if (!textColumn) return;

    const stack = Array.from(textColumn.children).filter((el) => el instanceof HTMLElement);
    if (stack.length < 2) return;

    const topRow = stack[0];
    if (!topRow.querySelector('[data-sg-role="contact-name"]')) {
      const nameEl =
        topRow.querySelector('span[title]') ||
        topRow.firstElementChild ||
        topRow;
      if (nameEl instanceof HTMLElement) {
        nameEl.setAttribute('data-sg-role', 'contact-name');
      }
    }

    const bottomRow = stack[1];
    if (!bottomRow.querySelector('[data-sg-role="last-msg"]') && bottomRow.getAttribute('data-sg-role') !== 'last-msg') {
      const previewEl =
        bottomRow.querySelector('[data-testid="last-msg-status"]')?.parentElement ||
        bottomRow.firstElementChild ||
        bottomRow;
      if (previewEl instanceof HTMLElement) {
        previewEl.setAttribute('data-sg-role', 'last-msg');
      }
    }
  }

  /**
   * Tag active chat header avatar and contact/group name.
   */
  function tagHeader(header) {
    if (!header.querySelector('[data-sg-role="avatar"]')) {
      const avatar =
        header.querySelector('img[src*="pps.whatsapp.net"], img[src*="dyn.web.whatsapp.com"], img[draggable="false"]') ||
        header.querySelector('[data-testid="default-user"], [data-testid="default-group"]');
      if (avatar) avatar.setAttribute('data-sg-role', 'avatar');
    }

    if (!header.querySelector('[data-sg-role="header-name"]')) {
      const titleEl =
        header.querySelector('[data-testid="conversation-info-header-chat-title"]') ||
        header.querySelector('span[title]') ||
        header.querySelector('[role="button"] span[dir="auto"]');
      if (titleEl) titleEl.setAttribute('data-sg-role', 'header-name');
    }
  }

  function scheduleScan() {
    if (scanScheduled) return;
    scanScheduled = true;
    requestAnimationFrame(tagWhatsAppDom);
  }

  /* =========================================================
     BOOTSTRAP & LISTENERS
     ========================================================= */
  applyRootClasses();

  if (typeof chrome !== 'undefined' && chrome.storage?.local) {
    chrome.storage.local.get(DEFAULT_SETTINGS, (stored) => {
      settings = mergeSettings(stored);
      applyRootClasses();
      if (document.body) {
        scheduleScan();
      }
    });

    chrome.storage.onChanged.addListener((changes, areaName) => {
      if (areaName !== 'local') return;
      const patch = {};
      for (const [key, change] of Object.entries(changes)) {
        patch[key] = change.newValue;
      }
      settings = mergeSettings({ ...settings, ...patch });
      applyRootClasses();
    });
  }

  const observer = new MutationObserver(() => {
    scheduleScan();
  });

  function onDomReady() {
    scheduleScan();
    if (document.body) {
      observer.observe(document.body, { childList: true, subtree: true });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', onDomReady, { once: true });
  } else {
    onDomReady();
  }
})();
