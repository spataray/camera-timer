# Camera Timer
An offset calculator for security cameras with incorrect timestamps. 

## 🚀 Project Overview
*   **Purpose:** Helps synchronize real-world time with a camera clock to accurately pinpoint when events occurred in recordings.
*   **Core Technology:** Static Web Stack (HTML5, CSS3, ES6 JavaScript).
*   **Key Features:**
    *   **Calibration:** Syncs real system time and records the current camera time to determine the exact offset.
    *   **Calculation:** Accepts a target real-world time and automatically calculates the equivalent timestamp on the camera's recordings.
    *   **Persistence:** Uses `localStorage` to save calibration settings between sessions.
*   **Architecture:** Single-page application (SPA).

## 🛠️ Building and Running
Since this is a static web application, it does not require a compilation step.
*   **Local Development:** Open `index.html` directly in any modern web browser.
*   **Deployment:** Can be hosted via GitHub Pages or any static web server.

## 📜 Development Conventions
*   **Aesthetics:** Maintains a "Gold & Noir" luxury theme with floating CSS charms.
*   **Version Tracking:** Update the version tag in `index.html` (`#version-tag`) when making changes. The format is `vX.X.X (YYYY-MM-DD HH:mm HST)`.
