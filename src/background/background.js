/**
 * PiP Studio - Background Service Worker
 * Handles extension lifecycle events and background tasks
 */

chrome.runtime.onInstalled.addListener(() => {
    console.log("PiP Studio extension đã được cài đặt.");
});
