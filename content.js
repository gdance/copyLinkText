let lastRightClickedElement = null;

document.addEventListener('contextmenu', (e) => {
  lastRightClickedElement = e.target;
}, true);

chrome.runtime.onMessage.addListener((message) => {
  if (message.type !== 'copyLinkText') return;
  const link = lastRightClickedElement?.closest('a') ?? lastRightClickedElement;
  const text = link?.textContent?.trim();
  if (text) {
    navigator.clipboard.writeText(text);
  }
});
