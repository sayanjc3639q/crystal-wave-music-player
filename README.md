# Crystal Wave Custom Web Music Player

An intermediate HTML, CSS, and vanilla JavaScript web music player with a hardcoded local track list, playback controls, playlist search, and Netlify static hosting configuration.

## Features
- Hardcoded local track catalog (`js/tracks.js`) with local `.wav` audio files and SVG cover art
- Play, Pause, Previous, Next, Shuffle, and Repeat modes
- Interactive seek bar with elapsed/total time display
- Volume slider with Mute toggle and `localStorage` persistence
- Live playlist search filter and keyboard shortcuts (`Space`, `ArrowLeft`, `ArrowRight`)
- Animated visualizer bars during playback

## Project Structure
- `index.html` — Player layout and playlist view
- `css/base.css` & `css/player.css` — Modular dark crystal theme styles
- `js/tracks.js` — Hardcoded track metadata
- `js/player.js` — Audio playback, playlist, and keyboard controls
- `audio/` — Local audio tracks
- `assets/covers/` — Album cover artwork
- `netlify.toml` — Static hosting configuration

## How to Run
Open `index.html` with VS Code Live Server or any static file server, or deploy directly to Netlify.
