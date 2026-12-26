# Cloud Video Rendering Rules

Do NOT run `remotion render`, `ffmpeg`, or any video export/rendering command locally on this computer.

Whenever you create or finish updating an animation:
1. Run `git add .`
2. Run `git commit -m "Render animation"`
3. Run `git push origin main`
4. Tell me that you pushed the code so I can download the MP4 from the GitHub Actions tab.
