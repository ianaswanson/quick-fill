// Background script that handles extension icon clicks
chrome.action.onClicked.addListener((tab) => {
  // Inject scripts in order: data generator, data loader, then content script
  chrome.scripting.executeScript({
    target: { tabId: tab.id },
    files: ['data-generator.js', 'data-loader.js', 'content.js']
  });
});
