# Mix and match builder

Date: 2026-12-31

Idea from a character generator screenshot: a big live preview on the left, and a panel of categories on the right. Each category offers a few sample options as thumbnails. Picking one updates the preview instantly.

Categories in the screenshot: Shape (sun, blob, triangle, heart, cloud, star), Face (six expressions), Pose (six poses), Colors (six palettes, then per-part colors for body, sneakers, backdrop), export options (white border, include background), Copy SVG, download SVG, download PNG.

## Why it works

- A few samples per category, not a settings form. Every choice is visible before it is picked.
- The preview is the hero. Controls stay small and scannable.
- Mixing and matching makes the visitor a co-author. The result feels like theirs, which is why export buttons belong at the end.
- Constraint is the charm. Six shapes times six faces times six poses times six palettes is 1,296 combinations from 24 assets.

## Portfolio use later

A section on adelbeit.com where visitors assemble something from parts and download it. Candidates:

- A mascot or avatar builder in the fuzzy textile style from [fuzzy-ui.md](fuzzy-ui.md): shape, pile color, face, accessory. Fur texture as one of the mixable axes.
- A poster builder using the existing poster styles: layout, type treatment, colorway, texture. Export PNG.
- A badge or sticker maker: shape, icon, stitch or fur finish, palette.

Keep the category count small, thumbnails honest previews of the actual part, and export one click. SVG parts keep it fast and crisp, canvas only where fur strands need it.
