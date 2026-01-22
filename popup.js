document.getElementById("extract").onclick = () => {

    chrome.tabs.query(
        { active: true, currentWindow: true },
        (tabs) => {

            chrome.scripting.executeScript({
                target: { tabId: tabs[0].id },
                files: ["content.js"]
            });

        }
    );
};

chrome.runtime.onMessage.addListener((message) => {
    document.getElementById("output").innerText = message.data;
});