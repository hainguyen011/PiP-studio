/**
 * PiP Studio - Content Script
 * Chịu trách nhiệm tương tác với phần tử video trên trang web
 */

console.log("PiP Studio: Content script loaded.");

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === "ACTIVATE_PIP") {
        activatePiP()
            .then(() => sendResponse({ success: true }))
            .catch((error) => sendResponse({ success: false, error: error.message }));
        return true; // Giữ kết nối để gửi phản hồi bất đồng bộ
    }
});

async function activatePiP() {
    // Tìm video đang phát hoặc video đầu tiên tìm thấy
    const videos = Array.from(document.querySelectorAll('video'));
    const video = videos.find(v => !v.paused) || videos[0];

    if (!video) {
        throw new Error("Không tìm thấy video nào trên trang này.");
    }

    if (document.pictureInPictureElement) {
        await document.exitPictureInPicture();
    } else {
        try {
            await video.requestPictureInPicture();
        } catch (error) {
            console.error("Lỗi khi kích hoạt PiP:", error);
            throw new Error("Trình duyệt hoặc website không hỗ trợ PiP cho video này.");
        }
    }
}
