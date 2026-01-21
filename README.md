# 🎯 PiP Studio (Pro)

**PiP Studio** is a powerful Chrome Extension designed for power users who want to multitask efficiently. It allows you to watch YouTube videos in a professional Picture-in-Picture (PiP) mode, and even supports **Multi-View PiP** for a true command center experience.

---

## ✨ Key Features

- 🎬 **Instant PiP Activation** - One-click to detonate any video into a floating window.
- 🚀 **Multi-View PiP (Exclusive)** - Open multiple floating windows simultaneously using the Document Picture-in-Picture API.
- 🎨 **Hyper-Modern UI** - Cyber-noir aesthetic with glassmorphism and smooth animations.
- 🛠️ **Professional Controls** - Direct access to video playback and window management.
- ⚡ **Optimized Performance** - Built with efficiency in mind, ensuring zero impact on your browsing speed.

---

## 🛠️ Project Architecture

```text
YouTube-PiP-Pro/
├── src/
│   ├── background/        # Background service worker (Event orchestration)
│   ├── content/           # Content scripts (YouTube DOM interaction)
│   ├── core/              # Core logic & Utility engine
│   │   ├── config.js          # Central configuration
│   │   ├── utils.js           # Shared helpers
│   │   ├── video-extractor.js # Advanced video detection
│   │   └── window-manager.js  # PiP session management
│   ├── floating/          # Multi-View PiP assets
│   │   ├── pip-window.html    # PiP window template
│   │   └── pip-window.css     # Styling for PiP windows
│   ├── icons/             # Branding assets
│   └── popup/             # Main Control Center UI
├── manifest.json          # Extension manifest (v3)
└── README.md              # Documentation
```

---

## 🚀 Installation

### Developer Mode Installation

1. **Clone/Download** the repository to your local machine.
2. Open **Google Chrome** and navigate to `chrome://extensions/`.
3. Enable **"Developer mode"** in the top-right corner.
4. Click **"Load unpacked"** and select the `YouTube-PiP-Pro` directory.
5. **Pin** PiP Studio to your toolbar for quick access.

---

## 📖 How to Use

### Basic Picture-in-Picture
1. Go to any YouTube video.
2. Click the **PiP Studio** icon in your toolbar.
3. Click **"DETONATE PiP"** to pop the video out.

### Multi-View Mode (Pro)
1. In the PiP Studio popup, toggle **"MULTI-VIEW"**.
2. Click **"DETONATE PiP"** for each video you want to float.
3. Arrange your windows anywhere on your screens!

---

## 🧪 Technologies

- **Chrome Extension API v3**
- **Document Picture-in-Picture API** (Modern floating windows)
- **ES6+ JavaScript** (Modular and clean code)
- **Vanilla CSS** (High-performance, custom-crafted UI)

---

## 🔒 Privacy & Security

PiP Studio does **not** collect any personal data. It only interacts with video elements on the pages you visit to provide the PiP functionality. Your browsing history is never stored or transmitted.

---

## 👨‍💻 Contribution

We welcome contributions! Please feel free to submit a Pull Request or report issues.

1. Fork the project.
2. Create your feature branch (`git checkout -b feature/AmazingFeature`).
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`).
4. Push to the branch (`git push origin feature/AmazingFeature`).
5. Open a Pull Request.

---

## 📝 License

Distributed under the **MIT License**. See `LICENSE` for more information.

---

<p align="center">
  Built with ❤️ for the Multitasking Community
</p>
