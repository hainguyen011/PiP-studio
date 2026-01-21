/**
 * PiP Studio - Video Extractor
 * Trích xuất dữ liệu video từ trang YouTube
 */

export class VideoExtractor {
    /**
     * Trích xuất dữ liệu video từ trang hiện tại
     * @returns {Object} - Video data
     */
    static extractVideoData() {
        // Tìm video element
        const video = document.querySelector('video.html5-main-video');

        if (!video) {
            throw new Error('Không tìm thấy video trên trang');
        }

        // Lấy video ID từ URL
        const videoId = this.getVideoIdFromUrl();

        // Lấy tiêu đề video
        const title = this.getVideoTitle();

        // Lấy thumbnail
        const thumbnail = this.getVideoThumbnail(videoId);

        // Lấy thời gian hiện tại
        const currentTime = video.currentTime || 0;

        // Lấy thời lượng
        const duration = video.duration || 0;

        return {
            videoId,
            title,
            thumbnail,
            currentTime,
            duration,
            videoElement: video
        };
    }

    /**
     * Lấy video ID từ URL
     */
    static getVideoIdFromUrl() {
        const url = new URL(window.location.href);
        return url.searchParams.get('v') || '';
    }

    /**
     * Lấy tiêu đề video
     */
    static getVideoTitle() {
        // Thử nhiều selectors khác nhau
        const selectors = [
            'h1.ytd-video-primary-info-renderer',
            'h1.title',
            'h1 yt-formatted-string',
            '#container h1'
        ];

        for (const selector of selectors) {
            const element = document.querySelector(selector);
            if (element && element.textContent) {
                return element.textContent.trim();
            }
        }

        // Fallback: lấy từ document title
        return document.title.replace(' - YouTube', '');
    }

    /**
     * Lấy thumbnail URL
     */
    static getVideoThumbnail(videoId) {
        if (!videoId) return '';

        // YouTube thumbnail URL pattern
        return `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
    }

    /**
     * Sao chép video element
     * @returns {HTMLVideoElement} - Cloned video element
     */
    static cloneVideoElement() {
        const video = document.querySelector('video.html5-main-video');

        if (!video) {
            throw new Error('Không tìm thấy video để sao chép');
        }

        // Tạo video element mới với cùng src
        const clonedVideo = document.createElement('video');
        clonedVideo.src = video.src;
        clonedVideo.currentTime = video.currentTime;
        clonedVideo.volume = video.volume;
        clonedVideo.muted = video.muted;

        // Copy attributes
        clonedVideo.controls = false; // Chúng ta sẽ tạo custom controls
        clonedVideo.autoplay = false;

        return clonedVideo;
    }

    /**
     * Lấy metadata video
     */
    static getVideoMetadata() {
        const video = document.querySelector('video.html5-main-video');

        if (!video) {
            return null;
        }

        return {
            duration: video.duration,
            currentTime: video.currentTime,
            volume: video.volume,
            muted: video.muted,
            paused: video.paused,
            playbackRate: video.playbackRate,
            videoWidth: video.videoWidth,
            videoHeight: video.videoHeight
        };
    }

    /**
     * Lấy thời gian phát hiện tại
     */
    static getCurrentTime() {
        const video = document.querySelector('video.html5-main-video');
        return video ? video.currentTime : 0;
    }

    /**
     * Kiểm tra xem có video trên trang không
     */
    static hasVideo() {
        return !!document.querySelector('video.html5-main-video');
    }

    /**
     * Lấy URL video stream (nếu có thể)
     */
    static getVideoStreamUrl() {
        const video = document.querySelector('video.html5-main-video');

        if (!video) return null;

        // Lấy src hoặc từ source elements
        if (video.src) {
            return video.src;
        }

        const source = video.querySelector('source');
        return source ? source.src : null;
    }

    /**
     * Format thời gian từ seconds sang MM:SS
     */
    static formatTime(seconds) {
        if (!seconds || isNaN(seconds)) return '0:00';

        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    }
}
