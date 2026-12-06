# Issue #1 validation

## Changes

- Kept quadrant highlights active for their full four-second teaching sections.
- Started the conclusion crossfade at 27 seconds.
- Rendered PNG frames with BT.709 conversion so the MP4 uses yuv420p.
- Added a lockfile, pinned Remotion 4.0.548, and fixed the ws audit finding.
- Added a production bundle command, Windows-compatible verification for both
  exports, and a GitHub Actions typecheck / bundle / still-render smoke test.

## Local checks

Node 22.16.0, npm 11.7.0, Remotion 4.0.548, FFmpeg 9.1 on Windows.
Typecheck, production bundle and composition listing passed.
Dependency audit: zero vulnerabilities.

## Visual review

Reviewed Studio previews and extracted export frames 30, 120, 240, 360, 480,
600, 720 and 850 in both formats. No clipped or overlapping typography found.
The dark quadrants are deliberately dim until their teaching section begins.
Both family and friendship dynamics appear together. Every scene retains the
educational conceptual framework / not a clinical assessment label.

Contact sheets read left to right, then top to bottom:

![Landscape requested frames](qa/landscape.jpg)

![Vertical requested frames](qa/vertical.jpg)

## Audio and design scope

Silent MVP as specified: no audio track, narration or music. Narration and
captions remain optional future production work. This is an illustrative
teaching model, not a validated diagnostic instrument; context and sustained
patterns matter, and motives cannot be inferred from isolated behavior.

## Reproduction

Run `npm ci`, `npm run typecheck`, `npm run build`, `npm run render`,
`npm run render:vertical`, then `npm run verify`. Outputs are in `out/`.
GitHub Actions is configured separately; a local pass does not claim a remote CI pass.

## Final MP4 verification

Both final MP4s passed strict metadata checks and full FFmpeg decoding:

| Export | Dimensions | Duration | Frames / rate | Video |
| --- | --- | --- | --- | --- |
| Landscape | 1920x1080 | 30.000 s | 900 / 30 fps | H.264, yuv420p, BT.709 |
| Vertical | 1080x1920 | 30.000 s | 900 / 30 fps | H.264, yuv420p, BT.709 |

FFmpeg reported no decoding errors for either file. The first full-range
render failed the pixel-format check; the final renders corrected that failure.
