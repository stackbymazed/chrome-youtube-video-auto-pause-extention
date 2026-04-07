# YouTube Auto Pause ⏯️

A smart and lightweight Chrome Extension that automatically pauses your YouTube video when you switch to another browser tab and magically resumes playing when you return to the YouTube tab!

## ✨ Features
- **Auto-Pause:** Instantly pauses the video when you leave the tab.
- **Auto-Resume:** Continues exactly where you left off when you come back.
- **Picture-in-Picture (PiP) Friendly:** Does NOT pause if you are watching a video in Picture-in-Picture mode.
- **Smart Tracking:** Only auto-resumes videos that were auto-paused by the extension. If you manually paused a video and switch tabs, it won't force it to play upon your return.
- **Secure & Fast:** Does NOT collect any data. Works directly and safely on `youtube.com`.

## 🛠️ How it Works
The extension relies on the browser's native **Page Visibility API** (`document.visibilityState`). It intelligently monitors whether the YouTube tab is currently visible or hidden to the user on the screen.

## 🚀 How to Install Locally

Since this extension is an open-source project, you can easily install it in Developer Mode. 

1. Click on the green **"Code"** button above and select **"Download ZIP"**.
2. Extract the downloaded ZIP file to any folder on your computer.
3. Open Google Chrome and type `chrome://extensions/` in your address bar and hit Enter.
4. Turn on the **Developer mode** toggle at the top right corner.
5. Click on the **Load unpacked** button (top left).
6. Select the extracted folder containing the extension files.

That's it! Open any YouTube video and switch tabs to see it in action! 💻🎉

---
*Developed by [Mazed](https://github.com/stackbymazed)*
