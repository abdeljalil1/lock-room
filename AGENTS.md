<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Cipher Division

Marketing and booking site for an escape-room operator with two Düsseldorf
locations. Built from the Claude Design project in
`Cipher Division Escape Room/` (`*.dc.html` prototypes — reference only, not
built or deployed).

## Conventions

- **Routing** is locale-prefixed: every page lives under `src/app/[locale]/`,
  and `src/proxy.ts` redirects unprefixed paths. Never hard-code a path — use
  the helpers in `src/lib/routes.ts`.
- **Copy lives in the dictionaries**, never inline in a component.
  `src/lib/i18n/dictionaries/en.ts` is the source of truth; `de.ts` and `fr.ts`
  must mirror its shape exactly (the `Dictionary` type enforces this, so a
  missing key is a build error). Structural facts that are not language
  dependent — fear levels, durations, image paths — belong in `src/lib/data/`.
- **Server components by default.** Reach for `"use client"` only for genuine
  interactivity, and pass narrow prop objects rather than the whole dictionary
  across the boundary (see `src/lib/mission-cards.ts`).
- **Design tokens** are the `@theme` block in `src/app/globals.css`. Use the
  named colours (`text-ink`, `border-edge/20`, `bg-paper-alt`) instead of raw
  hex.
- **Disclosure UI** uses native `<details name="...">` for accordions, so the
  FAQ and the "three steps" cards work without JavaScript.

## 3D / Three.js (when used)

Carried over from the design project's own rules:

- Load Three.js lazily: dynamic-import the module only on IntersectionObserver
  entry of the 3D section; it must never block first paint.
- Show a static poster image until the module is ready.
- Dispose geometries, materials, and the renderer on unmount.
- Cap `devicePixelRatio` at 2.
- Pause the render loop on `visibilitychange` (tab hidden).
