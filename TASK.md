# FUTURE / ME — parallel build

## Shared brief

Create a memorable animated personal website for Davit Ayvazyan (WaTY), reflecting his learning journey and future ambitions. Made together with Suren Ayvazyan (RZY). Visual language: industrial, graphite/steel gray and red accents; expressive typography and considered motion. Aspirational statements must be clearly framed as future goals. Do not invent biography, skills or achievements.

## Coordination contract

Start both branches from the same planning commit. Do not both edit shared files. No direct work on main. Use separate branches and PRs; no force push. Do not merge the workstreams until integration is checked. Preserve the existing MIT license.

- **WaTY / main:** branch `feature/main-experience`. Owns all app scaffolding, dependency and lock files, global styles, navigation, routing, root page, and integration. Reserve `src/more/` for the other workstream. Provide route `/more` only when the module exists; until then use a safe placeholder or conditional integration.
- **RZY / more:** branch `feature/more-experience`. Owns only `src/more/` and any assets under `public/more/`. Deliver `src/more/MorePage.jsx` as a default-export React component with a sibling `more.css`; use scoped class names beginning `more-`. No dependency on a routing library, global CSS, or new packages. Use plain React and CSS; no changes to package files, global shell, or root page.
- **Integration:** land main scaffolding first, then integrate the second branch with a minimal route change by the main owner. Integrator handles conflicts and reports exact changed shared files. If the main stack does not support this contract, stop and coordinate before modifying shared files.

Both workstreams: use a clear dark graphite background, restrained red highlights, light gray text, responsive layouts, generous motion that respects `prefers-reduced-motion`, keyboard usability and readable contrast. Design for desktop and mobile; avoid motion that blocks reading or navigation. Verify builds, navigation, desktop/mobile layout, reduced motion and keyboard behavior; report what was actually checked.

## Tasks

### WaTY: main experience
- [ ] Set up React/Vite and app shell; own routing and dependencies.
- [ ] Create a distinctive animated landing experience and navigation.
- [ ] Reserve the /more route and module boundary described above.
- [ ] Document local setup and run meaningful checks.

### RZY: /more
- [ ] Build the self-contained /more component and scoped styles.
- [ ] Create a coherent deeper narrative around learning and ambitions; flag content that needs WaTY's confirmation.
- [ ] Make motion adaptive and support mobile and keyboard.
- [ ] Provide integration instructions and checks performed.

### Integration
- [ ] Review and combine both branches.
- [ ] Verify routes, visuals, performance and reduced-motion behavior together.
- [ ] Update README with actual setup and deployment details.

## Credit and commits

The team requests shared co-author credit on new commits. Use accurate names and GitHub-associated emails and include both trailers in the final commit message, separated from the subject by a blank line:

```
Co-authored-by: Suren Ayvazyan <suren13.128@gmail.com>
Co-authored-by: Davit Ayvazyan <davit091882701@gmail.com>
```

GitHub attribution depends on each account having the matching email associated with it. Do not rewrite existing history. For merge or squash commits ensure the final message retains the agreed trailers. Credit should reflect the team's agreed collaboration.
