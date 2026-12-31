# SVG frayed edge texture

Date: 2026-12-31

Origin: rung 2 of the Fuzzy UI Samples page. It did not read as the long-pile fur it was aiming for and was disqualified as fur, but the effect itself is interesting for other designs, so it is recorded here as a recipe. The sample was removed from the samples page. No sample code is stored, this description is enough to rebuild it.

## What it looks like

A solid colored shape, pill, card, badge, or panel, whose silhouette edge is rough and wobbly instead of a clean rounded rectangle, with a fine directional grain across the surface. It reads as felt, torn paper, rough-cut fabric, or short pile. The edge wobble is the main effect. The grain supports it.

Good uses beyond fur: felt patches, stitched labels, torn-paper cards, rough-cut stickers, handmade or craft aesthetics, grunge posters, chalk or crayon fills, any surface that should look cut by hand instead of rendered.

## How to make it

Two layers. A background layer carries the color and grain and gets the SVG filter. A foreground layer carries text and interaction and gets no filter, so type stays crisp.

1. Define an SVG filter with feTurbulence feeding feDisplacementMap:
   - feTurbulence type fractalNoise, baseFrequency anisotropic, for example 0.055 horizontal and 0.16 vertical. The unequal values stretch the noise into directional streaks instead of round blobs. Swap the values to change grain direction.
   - numOctaves 2 to 3. More octaves add finer detail and cost.
   - seed any integer. Change the seed per colorway or component so edges do not repeat identically.
   - feDisplacementMap in SourceGraphic, in2 the turbulence result, scale 8 to 14 for a frayed edge. Scale 4 to 6 is subtle hand-cut. Above 16 it melts instead of fraying.
   - Give the filter region headroom, x and y at -8 percent, width and height 116 percent, so displaced pixels are not clipped.
2. Apply the filter to the background layer only: filter url(#fray).
3. Fill the background layer with a radial gradient, light at top, deep at bottom, plus repeating-linear-gradient streaks at a slight angle, near 94 degrees, 2 to 3px lines at low alpha in white and black. This is the directional fiber grain.
4. Put text, borders, and focus outlines on the unfiltered layer above. Focus ring must never be displaced.
5. Add a soft drop shadow on the outer wrapper for lift. Inset shadows belong on the filtered layer if they should wobble with the edge.

## Tuning knobs

| Knob | Effect |
|---|---|
| baseFrequency ratio | Grain direction and stretch. Higher vertical value means finer horizontal streaks |
| baseFrequency magnitude | Grain scale. Lower is larger clumps, higher is finer felt |
| displacement scale | Edge roughness. The headline knob |
| seed | Edge and grain pattern identity |
| gradient stops | Cushion depth and light direction |
| streak angle and alpha | Fiber direction and strength |

## Performance rules

- Static only. Never animate the turbulence seed, it re-rasterizes the whole filtered area every frame and can melt mobile.
- Keep filtered areas component-sized. Cost scales with area and octaves.
- The filter re-rasterizes on resize. Fine for buttons and cards, avoid full-screen filtered backgrounds.
- For a static hero piece, bake the result to a PNG once and ship the image.

## Limits

It cannot produce individual long strands or a strand fringe. That is canvas strands, the chosen technique in [fuzzy-ui.md](fuzzy-ui.md). It also weakens the component boundary, so keep a solid core shape and clear focus ring for accessibility.
