# Accountability Matrix — production brief

**Target:** 30-second educational explainer, 1920×1080 at 30 fps. Optional 1080×1920 vertical composition. Initial animation is silent.

## Timeline
- 0–3 s: "When someone causes harm, what happens next?"
- 3–6 s: Four-quadrant matrix and axes appear.
- 6–10 s: Genuine accountability highlighted green.
- 10–14 s: Performative accountability highlighted blue.
- 14–18 s: Denial and avoidance highlighted amber.
- 18–22 s: Active manipulation highlighted red.
- 22–27 s: Complete matrix.
- 27–30 s: "Accountability is not measured by what someone says. It is measured by what they change."

## Interpretation
This is a conceptual framework for teaching and discussion, not a validated diagnostic instrument. Context and patterns over time matter; motives cannot automatically be inferred from single behaviors. Avoid presenting the concept as proof of a mathematically inverse relationship between accountability and abuse.

## Rendering checklist
- TypeScript typecheck and Remotion composition list succeed.
- Inspect frames 30, 120, 240, 360, 480, 600, 720 and 850.
- Confirm horizontal and vertical text fits on screen.
- Export H.264 yuv420p MP4.
- Verify format, duration and full decode using FFmpeg.
- Do not declare the export tested unless actually tested.

## Reproduce the validated exports

Test environment: Windows, Node.js 22.16.0, npm 11.7.0,
Remotion / @remotion/cli 4.0.548, FFmpeg 9.1.

1. Run `npm ci` to install the exact locked dependencies.
2. Run `npm run typecheck` and `npm run build` to check and bundle the source.
3. Run `npm run studio` to inspect either composition in your browser.
4. Run `npm run render` and `npm run render:vertical` to create both MP4 files in `out/`.
5. Run `npm run verify` to assert both files are 30 seconds, 900 frames,
   30 fps, the expected dimensions, H.264 and yuv420p, then decode every frame.

These are silent exports: there is deliberately no audio track.
The persistent educational / non-clinical label applies to every scene.
Highlights last the full four-second section; the closing crossfade starts
at frame 810 (27 seconds).

GitHub Actions runs typecheck, bundle, and representative still renders for both
sizes. This smoke test is a quick check, not a substitute for full export QA.

Encoding uses PNG source frames and explicit BT.709 conversion. Without these
settings, the first render was tagged full-range yuvj420p and correctly failed
the strict export verifier. The final export must pass as yuv420p.

The lockfile pins the dependency tree. A ws 8.23.1 override fixes the dependency
audit finding in Remotion's renderer; npm audit reports zero vulnerabilities.
