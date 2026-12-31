# Fuzzy textile UI

Date: 2026-12-31

Idea: long-pile faux fur texture on web UI components. Reference colors are pink, green, and orange long pile plus beige plush. Build the components ourselves with AI. Use generator tools and existing components as reference for how the effect is achieved, not as dependencies, unless a library directly does the fuzzy texture. None found does.

Keep in the back pocket: stitch design and [Mochi UI](https://mochi-ui-two.vercel.app/) claymorphism. Both are inspiration for the dense-UI tier and press physics, neither is the fuzzy solution.

Performance rule: minmax along a fastest-to-heaviest progression. Only climb a rung when the one below cannot do the job.

## What the research taught

1. The interior is easy, the silhouette is hard. A fur texture clipped by a rounded rectangle has a hard edge and fails. Every good approach spends its effort on the fringe where strands spill past the shape.
2. Static beats live until touch. Pre-render once, reuse the bitmap, animate only while strands settle, then sleep the loop.
3. Interaction sells softness more than strand count. Cursor parting and press flattening convince people it is plush. Petting is the interaction: part, brush, flatten, spring back.
4. Flat per-strand color reads as noise. Clumps read as fur.
5. Dyed-in lettering for display type, crisp text for anything small. No small text directly on long pile, bright tips and dark roots fail contrast in patches.
6. Solid core shape under the pile. Hit area is the core, at least 44px, not the fringe. Real border and focus ring so the component survives forced-colors mode.
7. Sway and parting off under prefers-reduced-motion. Still fur, not blank.

## Technique ladder, fastest to heaviest

| Rung | Tech | Can it do long pile? | Runtime cost | Verdict |
|---|---|---|---|---|
| 1 | Pure CSS gradients, shadows, blend modes | No. Cushion depth and sheen only | Near zero | Supporting layer. Stitch and felt tier, press physics |
| 2 | CSS plus SVG feTurbulence and feDisplacementMap | Short pile and felt. Anisotropic noise streaks, displacement frays the edge | Low static, CPU heavy animated or large | Workable, not long fur |
| 3 | Image pattern tile plus alpha fringe frame, border-image 9-slice | Yes, photographic inside, fuzzy edge, resizes with content | Near zero, cached images | Production default for many components |
| 4 | Canvas 2D strands pre-rendered to a bitmap | Stylized plush, directional pile, free palette swaps | Near zero per frame after first render | Generated fur, no image assets |
| 5 | Canvas 2D strands, live spring combing | Same look plus cursor parting and press flattening | Moderate while touched, zero at idle if loop sleeps | The tactile tier, hero components |
| 6 | CSS Houdini paint worklet | Same as rung 4 with a design-system API | Repaint on property change | Chromium only, needs fallback |
| 7 | WebGL fragment shader noise fur | Animated strand texture, weak silhouette | GPU per pixel | Background panels |
| 8 | WebGL shell texturing, raw or Three.js | True volume, fuzzy silhouette, wind, brushing | Moderate GPU, share one canvas | One hero element. Three.js adds convenience and bundle, not speed |

Skipped: PixiJS particle sprites (full-screen fields only), verlet hair chains (read as yarn on flat panels, good for pom-poms), fin fur and raymarched fur (3D object problems flat UI does not have), particle emitters (ambient layer over fur, never the coat).

Minmax architecture: rung 3 as the default component skin, rung 5 for the one or two hero components people actually pet, rung 1 stitch and press physics underneath both.

## Asset workflow

1. One square close-up, straight on, evenly lit, material only. Hue shift one neutral master for pink, green, and orange so pile structure stays consistent.
2. Make it seamless, check tiled 3 by 3.
3. Author the alpha fringe separately at 2x or 3x. Extend fur color into transparent pixels or scaling creates a halo. Most common defect.
4. Export AVIF and WebP through image-set at 1x and 2x. A 512 tile covers most card fills.
5. Plain CSS cannot light normal or roughness maps. Bake PBR lighting offline or use maps in WebGL only.

## Prior art

| Find | What it is |
|---|---|
| [FeralUI Fur](https://www.feralui.dev/fur) | Canvas strand-by-strand fur coat for any silhouette. Stroke it, strands bend and spring back. Sliders for fluff, mess, density. React, MIT. Closest to the reference photos |
| [Originkit Angora Badge](https://www.originkit.dev/components/angora-badge) | WebGL furry pill button, label dyed into the fur, cursor parts the coat, press flattens |
| [Originkit Plush Tile](https://www.originkit.dev/components/plush-tile) | Furry app-icon cushion, uploaded image dyed into hairs, domed pillow |
| [Originkit Fur Pelt](https://www.originkit.dev/components/fur-pelt) | WebGL pelt background, tufted clumps, side light, cowlick at pointer |
| [Originkit Mohair Fur Button](https://www.originkit.dev/components/mohair-capsule) | WebGL fur CTA with dyed-in label |
| [Framer Fluffy Button](https://www.framer.com/marketplace/components/fluffy-button/) | Free. Cursor brushes fibers, hover gust, press shrinks, fur lettering or crisp text |
| [Framer Pluffy Tactile Hero](https://www.framer.com/marketplace/components/pluffy-tactile-hero/) | Canvas fur hero, strands over letter edges, neon, leopard, cream wool presets |
| [Three.js Fur Shader](https://threejsdemos.com/demos/shaders/fur) | Canonical shell texturing recipe, brushable, root and tip colors |
| [Shell texturing guide](https://appliedmanifold.com/guides/shell-texturing-moss/) | 8 to 32 layers with live slider, shader contract |
| [Woolwork UI skill](https://skills.lc/LeeorNahum/woolwork-ui-skill/leeornahum-woolwork-ui-skill-skill-md) | Wool, felt, yarn sewn to burlap. Attachment grammar: sewn, buttoned, pinned, zipped |
| [CSS-Tricks Stitched Look](https://css-tricks.com/snippets/css/stitched-look/) | Dashed border plus shadow spread. Zero-cost felt tier |
| [1st-Pouf](https://1st-pouf.worksonmy.dev) | Claymorphism kit, 38 components, MIT. Cushion chassis for a fur fill |
| [Mochi UI](https://mochi-ui-two.vercel.app/) | Claymorphism system, spring press physics, shadow matrix. Back pocket |
| [DAUB](https://daub.dev/docs/llms.txt) | Neo-skeuomorphic CSS, 91 components, texture and noise as theme variables |
| [NBack](https://nback.ayazpoor.fr/) | CSS framework, textures via inline SVG turbulence, texture as an attribute |

## Generator tools with knobs and sliders

| Tool | Use |
|---|---|
| [FreeAlphas coarse matted long hair](https://freealphas.com/a/coarse-matted-long-hair/) | Best true fur structure. Seamless, CC0, full PBR maps, density, length, clumping, flow |
| [365Lab Fur](https://bg.365lab.top/en/generators/fur), [Plush](https://bg.365lab.top/en/generators/plush), [Felt](https://bg.365lab.top/en/generators/felt), [Fabric](https://bg.365lab.top/en/generators/fabric) | Fast colored tiles. Color, scale, shine, fuzz, seed. PNG, WebP, SVG |
| [NormalMap.ai Fur and Feathers](https://normalmap.ai/procedural-texture/animal-fur-feathers/) | Long shaggy coat preset, seamless PBR ZIP to 4K |
| [Made Good Velvet](https://madegooddesigns.com/tools/velvet-texture/) | Seamless velvet and plush with copyable CSS. Beige short pile |
| [fffuel nnnoise](https://fffuel.co/nnnoise/) | SVG noise with light elevation and specularity. Material grain |
| [fffuel ssstitch](https://fffuel.co/ssstitch/) | Embroidery generator. Pairs with stitch tier |
| [fffuel gggrain](https://fffuel.co/gggrain/) | Grainy gradients, dyed-pile color variation |
| [SVG Displacement Filter Lab](https://www.devtools.tools/svg-displacement-filter-lab) | Precise fuzzy-edge tuning. Scale 4 to 12 reads frayed |
| [Claymorphism Generator](https://webappdesk.com/css/claymorphism-css-generator/) | Puffy stuffed body under fur |
| [Skeuomorphism Generator](https://madegooddesigns.com/tools/skeuomorphism-generator/) | One light angle drives bevel, shadow, pressed rim. Material model |
| [Scenario PATINA](https://www.scenario.com/models/patina-material) | AI seamless tiling PBR from a prompt. Matching colorway sets |
| [Material Maker](https://rodzilla.itch.io/material-maker) | Open-source node-based procedural PBR. Reusable fur recipe |
| [Meshy Seamless Texture Generator](https://www.meshy.ai/3d-tools/seamless-texture-generator) | Photo to tileable texture plus maps |

## Collectors

No awesome list or design directory has a fur, plush, felt, or velvet UI category. Checked awesome-css, awesome-shadcn-ui, awesome-design-tools, creative coding and WebGL lists, TOOOLS, designresourc.es, resource.fyi. Nearest neighbors are neumorphism lists and noise generators.

- [gokayfem/glsl-studies](https://github.com/gokayfem/glsl-studies): the one real trove, Fur, Textiles, Fibres shader sections.
- [TOOOLS.design](https://www.toools.design/free-open-source-illustrations): best generator shelf.
- [fffuel](https://fffuel.co/): 74 tools, the inspiration trove.
- [Poly Haven Curly Teddy](https://polyhaven.com/a/curly_teddy_natural): CC0 beige plush match.

## Trend context

Tactile maximalism is a named 2026 trend: intense textures, pressable buttons, reactive surfaces, balanced by clean structure. Saturated long pile fits, keep the layout around it calm. Fur signals human craft against flawless AI visuals, and that value dies if it ships as a multi-megabyte hero image. Tile, compress, or generate procedurally.

## Samples

A comparison page with the same button, toggle, and card at all eight rungs, global pile, density, frizz, and comb sliders, and the four colorways was built 2026-12-31 as a Muse space, Fuzzy UI Samples. Desktop only.

Verdict after playing with it, 2026-12-31:

- Rung 4, pre-rendered canvas strands, and rung 5, live spring combing, are good and pretty much the wanted look.
- Chosen architecture: static pre-rendered fur on page load, a component wakes into live combing on hover, settles back to static and sleeps on leave. Only the hovered component animates. Performance to be tested on a real project later.
- WebGL rungs were fast but fell short on look, neither fur nor fabric. Removed from the samples.
- Rung 2, SVG frayed edge, was not the wanted fur but is interesting for other designs. Recorded separately in [svg-frayed-edge.md](svg-frayed-edge.md).
- Houdini rung removed, only showed its fallback.
- Full background fabric texture wanted, modeled on the [Made Good Designs velvet generator](https://madegooddesigns.com/tools/velvet-texture-generator/): sixteen velvets including plain, plush, brushed, crushed, panne, draped, curtain, tufted, quilted, corduroy, with folds, shine, wear, size, light direction, and color controls, seeded, seamless tile output, free commercial use. First generated background attempt fell short of that look.
