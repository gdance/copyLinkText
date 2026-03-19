chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "copyLinkText",
    title: "Copy Link Text",
    contexts: ["link"]
  });
});

chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId !== "copyLinkText") return;
  chrome.tabs.sendMessage(tab.id, { type: "copyLinkText" });
});
