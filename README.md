# open1

5 second stack-figure intro reel: `hello world`.

- `web/` — the animation (canvas): scenes in `web/shots.js`, helper art in `web/lib.js`, `web/chars.js`, `web/env2.js`, compositor in `web/main.js`
- `audio/` — voice take (`vo.wav`) and mixed music + SFX (`mix.wav`); regenerate the mix with `python audio.py`
- `script.json` — voiceover line; `audio/words_ref.json` — aligned word times
- `engine/tools/render.js` — headless Chromium frame renderer (runs in GitHub Actions)
- `.github/workflows/render.yml` — installs Playwright + FFmpeg, renders 150 frames at 30 fps, muxes audio, uploads `rendered-video` artifact (`out/video.mp4`)

Pushing to `main` (or running the workflow manually) renders the MP4 in the cloud. Download it from the workflow run's Artifacts section.
