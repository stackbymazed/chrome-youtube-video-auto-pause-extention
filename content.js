let autoPaused = false;

function handleVisibilityChange() {
  // Check settings before executing
  chrome.storage.local.get(['isActive'], (result) => {
    // If setting is false, do not execute
    if (result.isActive === false) return;

    const video = document.querySelector("video");
    
    if (video) {
        // If picture-in-picture is active, do not pause
        if (document.pictureInPictureElement) {
            return;
        }

        if (document.visibilityState === "hidden") {
          // If the tab is not active, pause the video if it is currently playing
          if (!video.paused) {
            video.pause();
            autoPaused = true; // Remember that we paused it automatically
          } else {
            autoPaused = false; // It was manually paused before, do not auto-play later
          }
        } else if (document.visibilityState === "visible") {
          // If the tab is active again, play the video only if it was auto-paused
          if (autoPaused && video.paused) {
            let playPromise = video.play();
            if (playPromise !== undefined) {
              playPromise.catch(error => {
                console.log("Auto-play was prevented by the browser:", error);
              });
            }
            autoPaused = false; // Reset the state
          }
        }
    }
  });
}

// Add the event listener for the visibility change
document.addEventListener("visibilitychange", handleVisibilityChange);
