# RxFx Motion Studio: Codex agent instructions

## Goal
Deliver reusable educational motion graphics using Remotion, React and TypeScript. First production is "The Accountability Matrix".

## Rules
- Work with deterministic frame-indexed animation; avoid generative AI text baked into frames.
- Keep the default composition 1920x1080, 30 fps, 900 frames, and a vertical 1080x1920 variant.
- Explain accountability in both family and friendship dynamics without treating them as opposing categories.
- Measure observable behavior; do not imply unverified psychological motives or diagnose individuals.
- Maintain accessible colors, safe margins, large typography, no flashing effects.
- Do not commit API keys, copyrighted stock footage, unlicensed music or private data.
- Keep animations modular and reusable.
- Try `npm install`, `npm run typecheck`, `npm run render`, and `npm run verify`; report any environmental blocker or failed test honestly.
- Review frames at the start, each quadrant activation, and the conclusion; inspect horizontal and vertical output.

## Quality gates
- H.264 yuv420p MP4; 30 seconds; error-free full decode.
- No clipped or overlapping typography.
- Audio is optional for MVP, but may be added in a later PR.
- Every scientific or clinical-sounding statement is identified as either supported evidence or an illustrative model.

## Suggested follow-up work
1. Test and refine first render on a Node/Chromium-capable Codex environment.
2. Add screenshot-based visual regression tests.
3. Add narration and captions with licensed or original audio.
4. Develop a library of RxFx motion graphic compositions.
