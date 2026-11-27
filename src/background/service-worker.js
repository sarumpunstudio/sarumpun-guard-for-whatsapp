importScripts('../shared/defaults.js');

const { DEFAULT_SETTINGS, mergeSettings } = globalThis.SarumpunShared;

function clearBadge() {
  chrome.action.setBadgeText({ text: '' });
}

chrome.runtime.onInstalled.addListener(() => {
  clearBadge();
  chrome.storage.local.get(null, (existing) => {
    const merged = mergeSettings(existing);
    chrome.storage.local.set(merged);
  });
});

chrome.runtime.onStartup.addListener(() => {
  clearBadge();
});

chrome.commands.onCommand.addListener((command) => {
  if (command !== 'toggle-guard') return;
  chrome.storage.local.get(DEFAULT_SETTINGS, (stored) => {
    const current = mergeSettings(stored);
    chrome.storage.local.set({ enabled: !current.enabled });
  });
});
