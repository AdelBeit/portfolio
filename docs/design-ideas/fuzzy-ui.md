# Fuzzy textile UI

Date: 2026-12-31, updated 2027-01-01 with Style 35 iteration learnings

Idea: long-pile faux fur texture on web UI components. Reference colors are pink, green, and orange long pile plus beige plush. Build the components ourselves with AI. Use generator tools and existing components as reference for how the effect is achieved, not as dependencies, unless a library directly does the fuzzy texture. None found does.

Keep in the back pocket: stitch design and [Mochi UI](https://mochi-ui-two.vercel.app/) claymorphism. Both are inspiration for the dense-UI tier and press physics, neither is the fuzzy solution. [fffuel](https://fffuel.co/) is loved as an idea trove, a site full of tools that inspire new ideas, not a design to copy.

Performance rule: minmax along a fastest-to-heaviest progression. Only climb a rung when the one below cannot do the job. The samples settled which rungs those are, see Samples verdict below. Disqualified rungs are not kept as a record in the samples page.

## What the research taught

1. The interior is easy, the silhouette is hard. A fur texture clipped by a rounded rectangle has a hard edge and fails. Every good approach spends its effort on the fringe where strands spill past the shape.
2. Static beats live until touch. Pre-render once, reuse the bitmap, animate only while strands settle, then sleep the loop.
3. Interaction sells softness more than strand count. Cursor parting and press flattening convince people it is plush. Petting is the interaction: part, brush, flatten, spring back.
4. Flat per-strand color reads as noise. Clumps read as fur.
5. Dyed-in lettering for display type, crisp text for anything small. No small text directly on long pile, bright tips and dark roots fail contrast in patches.
6. Solid core shape under the pile. Hit area is the core, at least 44px, not the fringe. Real border and focus ring so the component survives forced-colors mode.
7. Sway and parting off under prefers-reduced-motion. Still fur, not blank.

## Technique ladder, fastest to heaviest, with final verdicts

Eight rungs were sampled 2026-12-31. Two survived. The rest are disqualified and removed from the samples page, recorded here only so the decision is not relitigated.

| Rung | Tech | Runtime cost | Verdict |
|---|---|---|---|
| 1 | Pure CSS gradients, shadows, blend modes | Near zero | Disqualified. Cushion depth and sheen only, hard edge, not fur. Removed |
| 2 | CSS plus SVG feTurbulence and feDisplacementMap | Low static, CPU heavy animated | Disqualified as fur, kept as a recipe for felt and torn edges in [svg-frayed-edge.md](svg-frayed-edge.md). No sample kept |
| 3 | Image pattern tile plus alpha fringe frame, border-image 9-slice | Near zero, cached images | Disqualified. Removed |
| 4 | Canvas 2D strands pre-rendered to a bitmap | Near zero per frame after first render | Chosen. Stylized plush, directional pile, free palette swaps, no image assets |
| 5 | Canvas 2D strands, live spring combing | Moderate while touched, zero at idle if loop sleeps | Chosen. Same look plus cursor parting and press flattening |
| 6 | CSS Houdini paint worklet | Repaint on property change | Disqualified. Chromium only, sample only showed its fallback. Removed |
| 7 | WebGL fragment shader noise fur | GPU per pixel | Disqualified on look. Fast, but neither fur nor fabric. Removed |
| 8 | WebGL shell texturing, raw or Three.js | Moderate GPU | Disqualified on look. Fast, but fell short as fur and as fabric. Removed |

Skipped without sampling: PixiJS particle sprites (full-screen fields only), verlet hair chains (read as yarn on flat panels, good for pom-poms), fin fur and raymarched fur (3D object problems flat UI does not have), particle emitters (ambient layer over fur, never the coat).

Chosen architecture: static pre-rendered fur bitmap on page load, a component wakes into live spring combing on hover, settles back to static and sleeps on leave. Only the hovered component animates. Rung 5's first version was very slow; baking the undercoat and redrawing only top strands fixed it. Style 35 on the real portfolio was that performance test, see the Style 35 section below for what it taught.

## Asset workflow

Generated strands replaced photo tiles, so no fringe authoring or image-set exports. Palette swaps are free in the strand renderer: dark roots, bright tips, clumped strands, fringe spilling past the silhouette, solid core shape underneath. Photo textures remain reference only, for example Poly Haven plush.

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
| [Made Good Designs Velvet Texture Generator](https://madegooddesigns.com/tools/velvet-texture-generator/) | Quality bar for fabric backgrounds. Sixteen velvets, seeded, seamless and overlay output, height and normal maps, free commercial use. How it works is documented below |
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
- [xirtus/Mapsynth](https://github.com/xirtus/Mapsynth): open-source Rust, photoreal PBR materials grown from math, with a dedicated velvet pile module. Fibers point a direction, little light returns looking down between them, more from their sides, so velvet is dark face-on and pale at edges. Worth mining for technique.
- Made Good Designs has no public GitHub repo for the velvet tool. Owner Kelkotome publishes [mgd-inspiration-mcp](https://github.com/Kelkotome/mgd-inspiration-mcp) and a cursor plugin only. The tool itself is closed, own code, no libraries.

## Trend context

Tactile maximalism is a named 2026 trend: intense textures, pressable buttons, reactive surfaces, balanced by clean structure. Saturated long pile fits, keep the layout around it calm. Fur signals human craft against flawless AI visuals, and that value dies if it ships as a multi-megabyte hero image. Tile, compress, or generate procedurally.

## Samples verdict, final

A comparison page with the same button, toggle, and card at all eight rungs, global pile, density, frizz, and comb sliders, and the four colorways was built 2026-12-31 as a Muse space, Fuzzy UI Samples. Desktop only.

Verdict after playing with it, 2026-12-31:

- Rung 4, pre-rendered canvas strands, and rung 5, live spring combing, are good and pretty much the wanted look.
- Chosen architecture: static bitmap on load, dynamic on hover, sleep at idle. Performance test on a real project later.
- WebGL rungs disqualified on look, fast but neither fur nor fabric. Rungs 1 to 3 and Houdini disqualified and removed. Disqualified rungs are not kept in the samples as a record.
- Rung 2, SVG frayed edge, kept only as the [svg-frayed-edge.md](svg-frayed-edge.md) recipe, no sample.
- Current samples page contains only the hybrid static-to-hover demo, the fabric background tool below, pre-rendered strands, and live combing, with global colorway controls for pink, green, orange, and beige.

## Fabric backgrounds and the Made Good Designs velvet tool

First generated fabric backgrounds fell short of the [Made Good Designs velvet texture generator](https://madegooddesigns.com/tools/velvet-texture-generator/): too noisy, sparkly, stylized. Their plain velvet is subtle and photographic, fine fiber grain, large soft mottled light and dark patches with no hard boundaries, slight vertical pile streaking, deep saturated color, no speckle. The samples fabric panel was remade as a full remake of that tool with our own code: all sixteen velvets as generated thumbnails, preset bundles, seed history, Background, Seamless, and Overlay output, height and normal maps, Copy CSS. Awaiting judgment against the original. Known remaining gaps: plain velvet may still read too smooth with a pale wash and less fine grain, and damask is the most stylized, a pressed leaf motif rather than their detailed leaf in a curved frame.

Background preferences, 2026-12-31: Striped, Brushed, Plain velvet, and Quilted. Quilted needs more to look realistic: puffy diamond cells with soft shading falloff, recessed seams, stitching lines, button depressions at intersections, slight per-cell variation.

### How their tool works, investigated 2026-12-31

Verified from the page and its behavior:

- Client-side per-pixel procedural generation, own code, no libraries, nothing uploaded. Preview and all sixteen thumbnails are generated, zero img assets on the page.
- Sixteen velvets: plain, black, plush, brushed, crushed, panne, draped, curtain, tufted, channel tufted, quilted, damask, art deco, corduroy, stripes, old velvet.
- Presets are parameter bundles, not patterns. Picking one resets color and sliders, for example Crushed sets color #0f5a45 and Shine 60, Curtain sets #6d0f1c, Folds 50, Shine 55.
- Deterministic seed, the velvet number. New velvet jumps to a new seed, Back restores the previous from a history stack. Same number and settings, same velvet.
- Control semantics: Folds is shading amplitude, not frequency, it deepens contrast without changing geometry. Wear adds pale blotchy fade patches. Pattern direction swaps axes, curtain folds rotate from vertical to horizontal. Size is spatial scale. Light from Top left, Top, Top right, or Side. Seven color swatches plus a picker.
- Outputs from one computation: Background up to 3840 by 2160, Seamless square tile to 4096 with matching edges, Overlay carrying only light and shadow with transparency, height map, normal map, Copy CSS. Export size applies on download, preview stays fixed size. Every change repaints instantly, no spinner or progressive reveal.

Technique, inferred from behavior plus their own description:

- One height and pile field h(x,y) per preset. Analytic patterns for curtain, corduroy, and stripes as periodic waves. Diamond lattice with button depressions for tufted, quilted, and channel. Repeating motif functions for damask and art deco. Irregular blotchy patches for crushed. Multi-octave fbm noise layered in for fold warping, pile grain, and blotching.
- Shading from the height gradient dotted with the light direction, plus a shine term, mapped through a dark to base to highlight color ramp. That ramp is the velvet sheen. Folds scales amplitude, Shine scales highlight strength, Wear mixes a low-frequency fade mask, Size scales spatial frequency, Direction swaps axes.
- Seamless by math, not crossfading: noise sampled on a wrapping lattice, pattern periods dividing the tile, edges match exactly.
- Overlay, height map, and normal map are re-encodings of the same field. Height is the grayscale field, normal comes from its gradient, OpenGL style.
- Their own description: a repeating noise field sets which way the pile leans at each point, the sheen is brightest where the pile leans across the light, mixed between the velvet color and the sheen color, with fine noise for the pile itself.
- Rendering stack is almost certainly Canvas 2D ImageData loops in JavaScript. WebGL fragment shaders are the alternative that could not be ruled out from outside. Exact noise type, value versus Perlin or simplex, cannot be determined from behavior alone.

Lesson: model a height field and shade it with light. Sprinkling grain on flat color reads as noise. That is why their velvet looks real and the first generated backgrounds did not.

## Furry portfolio style, Style 35 iteration

Style 35 on the preview branch, PR #13, preview.adelbeit.com/style/35. Built and iterated 2026-12-31 to 2027-01-01 through ten versions. Current state: v10, commit 0cdea52. Live screenshot check passes: fringe parts outward on hover, labels stay clear, press flatten works, spring back on leave, scrolling smooth in screenshots. Lag on Adel's own machine is the deciding performance test and is unconfirmed. Awaiting his judgment and heart picks. Not merged.

Setup that held through every version: no naked text over fur, all text on glassmorphic or solid panels with real contrast. Backgrounds from the preferred set, Striped, Brushed, Plain velvet, Quilted, plain burgundy velvet as default. Side overlay config panel, that style only, to swap backgrounds, colors, and config.

### V1 rejection and the verification lesson

V1 was rejected outright: fur everywhere, quilted teal plus pink read garish, glass panels were opaque slabs with no blur, the config panel open by default crowded the hero and ran past the viewport, cards had empty lower halves. It shipped on code checks alone without a visual check. Lesson: screenshot-verify the live rendered page before reporting a design done. Correct code and a passing build say nothing about whether it looks right. Every later version was judged from live screenshots, and the builder's own mocks repeatedly hid defects that were obvious at real size on the real page.

### Velvet seams, two root causes

The burgundy velvet ground showed repeating horizontal seam lines. Two separate causes, found in sequence:

1. Anisotropic noise used one lattice period for both axes, so stretched fields wrapped horizontally but broke vertically. Fix: separate X and Y periods so every background wraps in both axes.
2. Even a mathematically seamless tile read as seamed when a high-frequency streak term plus gradient gain amplified repetition contrast on a small 512px tile. Fix: 1024px tile, streak term cut to near zero for plain velvet, gradient gain roughly halved, shade contrast compressed.

Mocks at small size hid both. Verify seamlessness by tiling 2 by 2 at full display size and looking, not only by measuring edge discontinuity.

### The bounding box defect

The core component-fur failure: fur clipped at an invisible square boundary. Panes were cream cards inside a thick flat tan frame band with fur peeking out in clipped strips, button fur was a clipped rectangle behind the pill, straight cut edges everywhere. The hero pelt was the quality bar the whole time: dense fur spilling past an irregular soft silhouette with no boundary anywhere.

Fix: delete the frame band entirely. The fur layer is larger than the component, negative inset on all sides, overflow visible, pointer-events none. Glass sits inset on top so fibers cross the pane boundary irregularly on all four sides including tops. Strand tips are clamped inside the sprite boundary and alpha-faded, so no strand can ever reach a straight edge. Fibers thin and fade at their tips, never cut.

### Performance: share sprites, never regenerate per instance

Lag came from many live canvases, per-instance fur regeneration for every pill, chip, and pane, and large backdrop-filter blur areas. The fix is sharing:

- Three shared baked fur sprites, pane, pill, and strip, cached by colorway, pile, and density, reused by every instance at different sizes. Load cost is 3 sprite bakes plus 1 background generation. Returning to a previous config is a cache hit.
- One live hover overlay total, zero per-frame cost at idle.
- No backdrop blur anywhere. Translucent solid glass with a gradient sheen reads the same and costs nothing.
- Capped devicePixelRatio, cached backgrounds, generation deferred past first paint and debounced.

Rule: never regenerate fur per pill, chip, or pane. Bake a small set of sprites once and reuse them everywhere.

### Components

Three reusable components plus the hero, shared generation and hover logic, size variants through props:

- FurPane: hero pane, product cards, about, contact, config panel.
- FurPill: nav pills, buttons, links, titles, in 7 sizes.
- FurChip: stack chips and config segments.
- HeroPelt: the big circle, its own component with its own live combing layer.

### Hover tuning and the starburst failure

Static baked sprites alone lost the interactivity, and hover reaction everywhere is wanted, not only on the hero ball. Solution: one reusable live canvas overlay that moves to whichever furry component is under the pointer and generates strands along that component's edge band.

First tuning failed as a starburst: live strands rooted inside the component pointed inward over the labels, small elements exploded into radial bursts hiding their text, and press widened the coverage instead of flattening. Fix:

- Perimeter fringe strands rooted outside the glass, direction always outward.
- Physics projected so strands can never move inward.
- Hard clip excluding the glass rectangle, so no live fiber ever draws over text.
- Press compresses the fringe and the face gets cleaner, the opposite of the starburst.
- Displacement caps scaled by component size: chips 5px, pills 8px, panes 20px. Small elements part gently, large panes comb stronger along the sweep.
