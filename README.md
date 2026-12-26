# open1

Stick-figure explainer reel: **“Why some countries drive on the left”** — 38.3 s, 1080×1920, 30 fps, 20 scenes, Kokoro narration, word-synced captions, ukulele/glock underscore and cartoon SFX.

- `left/` — the current reel
  - `left/script.json` — 10-line voiceover script
  - `left/audio/vo.wav` — Kokoro narration (`am_michael`, speed 1.40)
  - `left/audio/words_new.json` (→ `left/web/words.js`) — word-level timings for captions
  - `left/web/` — the animation (canvas): scenes in `shots.js`, library art in `lib.js`, `chars.js`, `env2.js`, `props.js`, `props2.js`, compositor in `main.js`
  - `left/audio.py` — generates the 38.3 s stereo mix (`left/audio/mix.wav`) from the voice take + synthesized music and SFX
- `web/`, `audio/`, `audio.py`, `script.json` — the earlier 5 s “hello world” intro reel
- `engine/tools/render.js` — headless Chromium frame renderer (runs in GitHub Actions, never locally)
- `.github/workflows/render.yml` — installs Playwright + FFmpeg, renders `left/` to 1149 frames at 30 fps, muxes `left/audio/mix.wav`, uploads the `rendered-video` artifact (`out/video.mp4`)

Pushing to `main` (or running the workflow manually) renders the MP4 in the cloud. Download it from the workflow run's Artifacts section.
