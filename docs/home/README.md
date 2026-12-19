# FUTURE / ME · Homepage V2

[Opening at 500 ms](1366-assembly.jpg) · [Desktop](1366-home.jpg) · [Mobile](390-home.jpg)

![WaTY and the assembled W in Chromium at 1366 × 768](1366-home.jpg)

## Interaction review

- Start a fresh tab on the home route. The dial registers, the text unmasks and three plates meet at a red seam. The controls remain usable. Escape, Skip intro or scrolling ends the 1.8 second sequence. The still above shows the settled state. The opening capture holds CSS timelines at 500 ms.
- Move a fine pointer across the plate and then the links. The casting tilts relative to the dial. The glint follows the pointer. Scroll to separate the casting, then try Exploded view on the drawing. The header strip tracks scroll position and briefly thickens with speed.
- Follow More in the header or More about me at the end. The red and graphite panels close for 260 ms. Modified clicks and reduced motion retain direct navigation. Browser Back clears the panels.
- Motion off and system reduced motion disable the entrance, parallax, ambient effects, smooth scroll and animated departure. The drawing remains usable. Limited storage can prevent preferences from surviving a reload.

## Implementation and integration

The source image is unchanged. Clip contours use its 1254 × 1254 coordinate system. If the image changes, realign the contours in Sculpture.jsx. Motion uses CSS, SVG and event-driven updates. A bounded sample of 32 frames can select lighter effects on a slow renderer. Compact mode also omits the pointer and scroll parallax. No new dependencies.

The branch keeps the two static HTML entries, the Vite base, the More module and the deployment workflow intact. The only shared component edit adds the progress strip to Header. Check the outgoing shutters against the future More opening when both workstreams are available. The current handoff is an ordinary page navigation and passes no state to More.

## Production checks

Clean npm install from the lockfile and Vite build on Windows with Node 26.13.1. Run the browser suites separately after building.

```sh
npm ci
npm run build
npx playwright install chromium firefox
npm test -- --browser=chromium
npm test -- --browser=firefox
```

All 12 tests passed in Chromium and all 12 passed in Firefox. Tests exercise keyboard navigation, motion settings, the mobile menu, chapters, return links, direct access and refresh at /future-me/more/, asset failures, axe and responsive layout. Desktop sizes were 1366 × 768 and 1920 × 1080. Mobile and tablet viewports were 320 × 640, 375 × 812, 390 × 844 and 768 × 1024. These are browser viewports. Physical devices and deployed Pages remain untested.

## Performance sample

One fresh headless Chromium 161 context per build at 1366 × 768, served from the local static production build. The roughly eight-second trace covers opening, pointer sweep, repeated scrolling through the three chapters and settling. The final run selected light effects during startup. Values are mean requestAnimationFrame callbacks per second.

| Build | Opening | Pointer | Scroll | Overall | 95th percentile gap |
| --- | ---: | ---: | ---: | ---: | ---: |
| Main 84bd58f | 57.80 | 60.00 | 60.00 | 59.39 | 16.8 ms |
| Homepage V2 | 47.48 | 60.00 | 60.00 | 56.44 | 33.3 ms |

Startup remains the costliest part. The V2 sample reported one 60 ms long task, a 66.6 ms maximum gap, CLS 0.00012 and zero console, network or HTTP errors. Callback cadence cannot establish presented FPS. Check the opening on representative hardware before publication.
