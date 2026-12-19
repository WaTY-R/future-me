# More / In the making

The second half of Future / Me follows Davit and Suren from a shared project to possible future work. The same turbine becomes a connector between their names, an exploded drawing for the learning sequence, a set of wireframe studies and a closing frame.

## Integration

`src/main.jsx` already loads the default export from `src/more/MorePage.jsx` and supplies the main landmark. The component takes no props. Vite builds a directory index at `dist/more/index.html`. Open `/future-me/more/` directly. The two home links use the shell’s existing `#/` handler. The chapter links use ordinary fragments, including `#more-evolution`. Initial fragment resolution accounts for the lazy module.

The module reuses the existing `useMotion` hook, font files, grain and W mark. It loads two new local textures through `import.meta.env.BASE_URL`, `public/more/engine.webp` (1254 × 1254, 406,336 bytes) and public/more/registration.webp (1440 × 1440, 50,888 bytes). The scale is rasterized to avoid repainting hundreds of tiny SVG dashes per frame in Firefox. The original AI-generated turbine render was encoded as WebP with its alpha channel. No additional runtime dependencies or external requests are required.

## Choreography and cost

- `Engine.jsx` separates the casing, rotor and hub into independently pivoted planes with calibrated markings. The opening uses word masks, staggered seating and a scan line. A fine pointer tilts the assembly. **Exploded view** and **Reassemble** work with a keyboard or touch.
- `useSequence.js` coalesces scroll, resize and pointer input into animation frames. It reads chapter bounds before writing progress, without updating React on every frame. The idle page has no continuous JavaScript render loop. Scroll stays native. Effect cleanup releases listeners, the observer, frame callbacks and the short performance probe.
- `Drawings.jsx` draws the learning sequence and batches projected cross sections into two paths per study. Only the selected study mounts. Arrow keys wrap between tabs, Home and End select the extremes, and Tab enters the active panel.
- `more.css` controls the relative timing. Continuous scene effects pause off screen. The mobile layout reduces particles and mesh motion. Two short samples during the opening check for repeated slow frames. The lighter mode preserves the rotor, direct interaction and chapter transformations while reserving the full depth stack for explicit inspection. The static poses and manual controls remain usable with motion disabled.
- **Motion** shares its setting with the homepage. A system request for reduced motion overrides that preference. No audio plays.

## Editorial review

Davit Ayvazyan / WaTY and Suren Ayvazyan / RZY are making this site together. The copy uses Davit’s first-person voice from Home. Confirm the proposed wording with Davit, especially the mobile layout experiment (Ask, Explore, Refine), studying movement frame by frame, making a timing tool, swapping unfinished designs with Suren, and the hope of another joint project. These are hypothetical examples and aspirations. The rail represents reading position.

## Reproduce the checks

Use the repository root with Node 22.12+ and installed Playwright browsers.

```sh
npm ci
npm run build
npm test
```

For a static check without SPA fallback, start `node tests/static.mjs` after the build. Open `http://127.0.0.1:4178/future-me/`, follow More and refresh. Test a direct visit to `/future-me/more/`, both return links, chapter fragments, skip focus, engine assembly and all three tabs. Switch Motion off, refresh, return home and check the same preference there. Repeat with system reduced motion. Check the opening, diagram, panels and finale at 320, 375, 390, 768, 1366 and 1920 CSS pixels.
