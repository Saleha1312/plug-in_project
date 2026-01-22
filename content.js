let pageText = document.body.innerText;

chrome.runtime.sendMessage({
    data: pageText.substring(0, 1000)
});