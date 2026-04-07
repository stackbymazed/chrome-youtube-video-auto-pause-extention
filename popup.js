document.addEventListener('DOMContentLoaded', () => {
  const toggleSwitch = document.getElementById('toggleSwitch');

  // Load the current state from storage
  chrome.storage.local.get(['isActive'], (result) => {
    // Default is true if not set
    if (result.isActive === undefined) {
      toggleSwitch.checked = true;
    } else {
      toggleSwitch.checked = result.isActive;
    }
  });

  // Listen for changes and save to storage
  toggleSwitch.addEventListener('change', () => {
    const isActive = toggleSwitch.checked;
    chrome.storage.local.set({ isActive: isActive }, () => {
      console.log('Extension state saved:', isActive);
    });
  });
});
