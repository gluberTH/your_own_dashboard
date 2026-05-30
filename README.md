# IndieSuite OS — The Ultimate Indie Hacker Bragging Dashboard ⚡

A premium, highly interactive, and completely self-contained financial dashboard designed to showcase and customize product earnings. While it looks like a highly sophisticated financial SaaS administrator panel on the surface, it features a hidden **Brag Engine Customizer** to instantly generate gorgeous, highly-successful revenue statistics—perfect for taking screenshots to share on **Threads** and **X (Twitter)**.

---

## 🎨 Six Curated Visual Themes

Switch between different visual styles in real-time. Changing the theme updates the HTML `<body>` class, smoothly transitioning all custom CSS properties in `0.3s`:

1. **Vibecoding Classic (Default)**: Deep violet space, glowing neon-magenta accents, and high-blur frosted glass cards.
2. **Hacker Terminal**: Jet black background, glowing green terminal text, custom monospace font (`Fira Code`), retro terminal grids, and scanline shaders.
3. **Crimson Heat**: High-octane luxury dark slate paired with fiery glowing ruby gradients and deep card layouts.
4. **Calm Productivity**: Soothing, modern dark slate SaaS palette using ice-blue and soft turquoise accents.
5. **Facebook Ads**: Corporate advertising dashboard style featuring brand blue panels, clean borders, and flat card components.
6. **Light Premium**: Elegant glassmorphic light mode using soft pastel gradients (coral/purple) and clean shadows.

---

## 🚀 Key Feature Highlights

### 1. Vector Charts without Heavy Libraries
To avoid rendering delays, network requests, and blurry canvas prints, the charts are designed using native SVG and CSS vectors:
* **The 15.915 Circumference Donut Trick**: Standard donut charts require heavy JavaScript libraries. This dashboard uses a single SVG circle with a radius $r = 15.915$. The circumference is exactly $2 \times \pi \times 15.915 \approx 100$. This allows the application to map raw percentage integers directly to the native `stroke-dasharray` and `stroke-dashoffset` attributes (e.g., `stroke-dasharray="60 40"` covers exactly $60\%$ of the arc). This guarantees pixel-perfect vector rendering at any scale.
* **Animated Gross Bar Heights**: Built on responsive CSS Flexbox. The script automatically determines the highest value inside your weekly data set to dynamically scale vertical column percentages.

### 2. The ⚡ FLEX Presets Engine (Make Me Rich)
In the configuration modal, click the **⚡ FLEX Presets** button to run a randomized generator that constructs mathematically aligned, boast-worthy indie metrics:
* Believable high-tier daily incomes (from **$2,500** to **$9,000**).
* Coordinated weekly (~$30k) and monthly (~$150k) MRR totals.
* Impressive positive growth trends (from **+15%** to **+125%**).
* Randomly shuffling product profiles (e.g., *Shipped.ly AI*, *VibeFlow Premium*, *VoiceNotes Pro*) with high sales and conversion rates.
* Instant input field updates, allowing you to review, edit, or apply changes instantly.

### 3. LocalStorage Persistence
All custom values—including customized product names, unique dashboard titles, currency symbols, and chart variables—are cached directly in your browser's `LocalStorage`. Refreshing the tab will keep your customized metrics intact.

---

## 🛠️ Technology Stack
This application is built as a lightweight, lightning-fast, offline-first static Single Page Application (SPA):
* **Core Layout**: Semantic HTML5 & inline SVG vectors
* **Styling**: Vanilla CSS3 (Custom variables, Flexbox & Grid, CSS Keyframes, Backdrop-Filters)
* **Logic**: Vanilla ES6 JavaScript (LocalStorage API, dynamic SVG bindings)

---

## ⚡ Getting Started

Since the dashboard contains no compilation steps or external packages, setting it up takes less than 10 seconds.

### Quick Run
1. Clone this repository to your local system:
   ```bash
   git clone https://github.com/yourusername/indiesuite-os.git
   ```
2. Navigate into the folder:
   ```bash
   cd indiesuite-os
   ```
3. Double-click the **`index.html`** file, or drag-and-drop it into any modern web browser (Chrome, Edge, Safari, Firefox).

---

## 📸 Sharing Your Brags
1. Open the dashboard in your browser.
2. Click **Configure** in the top-right corner to open the Customizer panel.
3. Manually type in your own metrics OR click **⚡ FLEX Presets** to generate random successful stats in one click.
4. Press **Apply Settings**.
5. Change the theme to match your screenshot mood.
6. Take a screenshot (e.g. `Win + Shift + S` on Windows, `Cmd + Shift + 4` on macOS) and post it on Threads!

---

## 📝 Fun Disclaimer
*This project is built for entertainment purposes. It is a visual showcase of modern front-end styling techniques (glassmorphism, CSS layouts, reactive states) and a fun way for developers to visualize "what-if" product metrics. Have fun showing off!*
