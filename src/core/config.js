/**
 * PiP Studio - Configuration
 * Central configuration file for extension settings
 */

export const CONFIG = {
    // Extension metadata
    NAME: "PiP Studio",
    VERSION: "1.0",

    // YouTube selectors
    SELECTORS: {
        VIDEO: 'video.video-stream.html5-main-video'
    },

    // Messages
    MESSAGES: {
        NO_VIDEO: "Không tìm thấy video nào trên trang này.",
        PIP_NOT_SUPPORTED: "Trình duyệt hoặc website không hỗ trợ PiP cho video này.",
        EXTENSION_INSTALLED: "PiP Studio extension đã được cài đặt."
    }
};
