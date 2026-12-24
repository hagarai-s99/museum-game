# points-game-next

Working copy of the timer build of «أبطال الحصة» (the points tool), kept as the base for a new, different game.

- Source: `points-preview-v2/index.html` on the live site, the version she uses in lessons (v21).
- Copied byte for byte on 24 Dec 2026. Nothing in it was changed.
- Deploys like the rest of the repo: GitHub Pages serves `museum-game/points-game-next/` straight from this folder on `main`. No build step; commit the file and the link updates.

Note before building on it: it saves its data in localStorage under the key `abtal-alhessa-v2`, the same key the live timer build uses, because both pages are on the same GitHub Pages domain. Give the new game its own key so the two never share her students or points.
