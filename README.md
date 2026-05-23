# Movies Bro - Premium Movie Search Portal

A responsive, high-impact Movie Search website designed with a dark, immersive **Cinematic Noir** aesthetic. Built with Vanilla HTML5, CSS3, and JavaScript, it features a glassmorphic user interface, dynamic API searches, local sandboxed data fallbacks, voice searching, and robust lists management.

![Cinematic Mockup Screen](screen.png)

---

## 🌟 Key Features

1. **Cinematic Noir Styling System:** Curated palette (OLED black, deep charcoals, action red accents, electric blue highlights), sleek typography (Sora + Inter), smooth transitions, card-scaling micro-animations, and subtle rim-lighting.
2. **Double-Mode API Layer:**
   - **Sandbox Mode (Zero-Setup):** Run the application instantly. Loads pre-compiled mock database containing detailed information for popular blockbusters (cast listings, summaries, ratings, backdrops, and video clips).
   - **Live API Mode:** Input your TMDB key in the settings panel to connect live to TheMovieDB database for global searches, trending listings, full cast lists, and real-time reviews.
3. **Dynamic Auto-Complete Suggestions:** A debounced search bar that retrieves visual suggestions as you type. Clicking any item opens its detail sheet immediately.
4. **Speech-to-Text Voice Search:** Click the mic icon and dictate terms to search. (Uses the native Web Speech API - supported on Chrome, Edge, and other major browsers).
5. **Interactive Details Modal:** Overlay panel with larger backdrop/poster displays, YouTube trailer embeds (stops streaming immediately on exit to prevent background audio bleed), genre badges, cast cards, ratings, and user reviews.
6. **Watchlist & Favorites (LocalStorage):** Persistently save movies you want to remember or track. Tabs isolate items and retain filled state across browser restarts.
7. **Sorting & Filtering:** Refine results by Genre, or sort list grids by High Ratings, Popularity, and Release Date.
8. **Dark/Light Theme Toggle:** Toggle between Cinematic Noir and a clean, contrasting light-mode layout using the top action bar.

---

## 📂 Project Directory Mapping

```text
r:/stitch_movie_search_portal (1)/
├── index.html        # Main markup skeleton (layout, grids, details overlays, settings panels)
├── style.css         # Styling system (variables, glassmorphic filters, shimmer loading, media queries)
├── script.js        # Core controller (mock database, API fetcher, Speech recognition, list handlers)
├── README.md         # Setup and configuration documentation (this file)
└── DESIGN.md         # Design system tokens and specifications
```

---

## 🚀 How to Run the Project

### 1. Locally (Browser Direct)
Since this is built with lightweight vanilla files, you can run it directly:
- Simply double-click `index.html` or drag-and-drop the file into any modern web browser.
- All mock listings, themes, searching, voice dictations, and detail modals will work **instantly**.

### 2. Locally (With Live Server)
If you want to run a local server (which improves video loading and solves rare browser security blocks for certain embeds):
- If using VS Code: Install the **Live Server** extension, open the project folder, and click **Go Live** at the bottom-right.
- If using Node/NPM: Run `npx serve` in the project root folder.
- Open the resulting local URL (usually `http://localhost:3000` or `http://localhost:5000`) in your browser.

---

## 🔑 TMDb API Setup Instructions

To connect to live global movie data:

1. **Register for an Account:**
   - Go to [The Movie Database (TMDb)](https://www.themoviedb.org/).
   - Click **Join TMDb** to create a free account.
2. **Retrieve API Key:**
   - Go to your profile settings, click **Settings**, and select **API** from the left navigation panel.
   - Click **Create** under the API Key section (choose Developer or Personal account).
   - Agree to the terms of use, fill out the basic application form, and copy your **API Key (v3)**.
3. **Configure Movies Bro:**
   - Open your browser running the Movies Bro page.
   - Click the **Gear icon (Settings)** in the top-right navbar.
   - Paste your API Key in the field and click **Save Changes**.
   - The badge in the controls panel will change to `Live TMDb Connected`. You are now browsing live global movie details! (This key is saved locally in your browser's `LocalStorage`).
