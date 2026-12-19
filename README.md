# FUTURE / ME

An animated personal website for Davit Ayvazyan (WaTY): a visual introduction, a look at what he is learning, and an imagined future built together with Suren Ayvazyan (RZY).

## Direction

An industrial red and graphite identity, strong typography, layered movement, responsive interactions, and a polished cinematic feel. Motion should support the content and remain comfortable: keyboard access, reduced-motion support, and usable mobile performance are part of the design.

- `/future-me/` — Home, About and Future. The motion switch remembers the visitor’s choice. A system preference for reduced motion takes priority.
- `/future-me/more/` — a deeper look at WaTY, his learning path and future goals. Shows an “In progress” page while the separate module is absent.

Present aspirations as aspirations; do not invent experience, achievements, or skills. Use only verified links and approved content.

## Homepage motion

The W uses three clipped metal layers, a stationary floor and an SVG reference dial. They all use the original composition in `public/waty.webp`. The opening runs once per tab session. Press Escape, use **Skip intro** or scroll to finish it immediately. Direct chapter links bypass it. The **Motion** switch persists across visits. Reduced motion takes precedence and skips the transition to More.

The desktop view responds to pointer movement and scroll speed. Narrow or coarse-pointer layouts omit the tilt and magnet effects. A short frame sample can reduce the effect count on slower desktops. See [the homepage review](docs/home/README.md) for screenshots, checks and integration notes.

## Run locally

Use Node.js 22.12 or newer and npm. From the repository root, run

```sh
npm ci
npm run dev
```

Open [the development site](http://localhost:5173/future-me/) or the address Vite prints if that port is occupied.

## Production build and checks

```sh
npm run build
npm run preview
```

Check [the introduction](http://localhost:4173/future-me/) and [More](http://localhost:4173/future-me/more/) in the local preview. Stop the server with Ctrl+C.

Playwright tests serve the latest `dist/` on port 4178 without SPA fallback. Rebuild after source changes. To run with Chromium, install the browser once and run the tests.

```sh
npx playwright install chromium
npm test
```

To use an existing Microsoft Edge installation in PowerShell, run

```powershell
$env:PW_CHANNEL = 'msedge'
npm test
```

For Firefox, install the Playwright browser with `npx playwright install firefox` and run `npm test -- --browser=firefox`. Unset `PW_CHANNEL` first if you used Edge.

Tests cover entrance skipping, static navigation and refresh, the mobile menu, keyboard navigation, motion preferences, responsive sizing and automated accessibility checks with axe.

## Paths and integration

Vite uses `/future-me/` as the base for this project. The build writes both `dist/index.html` and `dist/more/index.html` so that a static host can open either URL directly. No redirect script, custom 404 page or deployment workflow is required for local testing. Publishing is pending integration and team approval.

At build time, `src/main.jsx` discovers the default React export in `src/more/MorePage.jsx` and its sibling `more.css`. The route loads them on demand. Keep CSS scoped with the `more-` prefix. The shell handles the module’s `#/` links back home. In JSX use `import.meta.env.BASE_URL + 'more/filename.ext'` for files in `public/more/`. Reserve the generated `more/index.html` for the route. After integration, verify the real page’s return link, content, keyboard order and motion on both screen sizes.

## Working together

Read [TASK.md](TASK.md) before starting. Two independent workstreams own separate paths and are integrated after both are ready. The application stack and route integration are owned by the main-page workstream; the /more workstream delivers a self-contained page module with an explicit integration contract.

## License

[MIT](LICENSE).

Space Grotesk, Barlow Condensed and IBM Plex Mono are served locally through Fontsource. The build includes their license files alongside the static pages.
