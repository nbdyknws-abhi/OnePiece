# 🏴‍☠️ THE GRAND LINE | A One Piece Storytelling Experience

An immersive, premium web application built for fans of **One Piece**. Experience the voyage along the Grand Line with high-fidelity custom visuals, interactive manga archives, and localized orchestrations.

---

## 🌟 Key Features

1. **Cinematic Intro Loading Screen**: A dramatic landing transition utilizing a dynamic Canvas pixel transparentizer to render a glowing white Jolly Roger silhouette of Luffy's straw hat skull.
2. **Straw Hat Crew Codex**: Deep-dive interactive profile cards for all 10 crew members, detailing their bounty progression, devil fruits, haki masteries, and signature quotes.
3. **Canonical Journey Timeline**: Scroll-guided chronicle of key sagas tracking the crew's progress from the *East Blue* all the way down to *Egghead* and the legendary land of *Elbaph*.
4. **Interactive Ohara World Map**: Fullscreen integrated Log Pose map from *The Library of Ohara* allowing you to search specific islands, check coordinates, and toggle poneglyph locations.
5. **Manga Memory Reader**: Interactive manga viewer featuring **15 legendary volumes** (including Zoro's *"Nothing Happened"*, Ace's final words, and Luffy's Gear 5 awakening) with dynamic high-contrast artwork, arrow-key navigation, and translation indicators.
6. **Soundtrack Soundboard**: Local HTML5 audio stream system featuring curated orchestrations (*Overtaken*, *To the Grand Line*, *The Very, Very, Very Strongest*, and *Binks' Sake*) complete with progress tracking and drag-interactive volume control.

---

## 🛠️ Tech Stack

*   **Framework**: React (v18) + TypeScript
*   **Bundler**: Vite
*   **Styling**: Tailwind CSS
*   **Animations**: Framer Motion + GSAP
*   **Smooth Scroll**: Lenis Scroll Engine
*   **Icons**: Lucide React
*   **Audio Engine**: Native HTML5 Web Audio

---

## 🚀 Local Development Setup

Follow these commands to get the server running locally:

### 1. Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed (v18+ recommended).

### 2. Install Dependencies
```bash
npm install
```

### 3. Start Development Server
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser to view the application.

### 4. Build Production Bundle
```bash
npm run build
```
The compiled, optimized bundle will be generated inside the `dist/` directory.

---

## 🌐 Production Deployment

This project is configured to deploy as a **Static Site** on hosting services like **Render**, Vercel, or Netlify:

*   **Build Command**: `npm run build`
*   **Publish Directory**: `dist`
*   **For Client-Side Routing**: Add a rewrite rule mapping `/*` to `/index.html` if routing is introduced.

---

## 🎨 Creative Credits & Disclaimers

*   **Artwork & Manga Panels**: Inspired by the legendary works of **Eiichiro Oda** (creator of *One Piece*), Shueisha, and Toei Animation.
*   **Interactive World Map**: Developed by **Artur** from [*The Library of Ohara*](https://thelibraryofohara.com/).
*   **Disclaimer**: This is a non-commercial, fan-made interactive tribute project built strictly for educational and portfolio demonstration purposes.
