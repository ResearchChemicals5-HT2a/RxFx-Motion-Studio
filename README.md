# RxFx Motion Studio

Code-driven educational motion graphics using **Remotion, React, and TypeScript**.

## First video: The Accountability Matrix

A 30-second educational animation about accountability following interpersonal harm in family dynamics and friendship dynamics.

## Getting started

Requires Node.js 20+, npm, Chromium, and FFmpeg for validation.

```bash
npm install
npm run typecheck
npm run studio
npm run render
npm run verify
```

The standard output is `out/accountability-matrix.mp4` (1920×1080, 30 fps). A vertical version can be created with `npm run render:vertical`.

The project is currently a source-code scaffold, not a completed verified export. See `docs/PRODUCTION.md` for storyboard and quality gates.

## Structure

- `src/AccountabilityMatrix.tsx` — frame-based animated matrix
- `src/Root.tsx` — Remotion composition definitions
- `AGENTS.md` — coding-agent instructions for Codex
- `scripts/verify-export.sh` — media decode validation
- `docs/PRODUCTION.md` — production and QA brief

The presentation is an educational conceptual framework, **not a clinically validated assessment**. The first video is silent; adding voiceover and audio licensing is a separate production step.
