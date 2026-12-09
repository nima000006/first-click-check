# First Click Check

A small Next.js lab that demonstrates why an actionability-checked click can succeed before React has hydrated and still produce no application result.

- **Brittle**: server-render the action button enabled, with its handler defined only in the client component. A native pre-hydration click can be dispatched and lost.
- **Guarded**: server-render the action disabled and enable it in an effect after the component mounts. A click attempted on the disabled control is blocked; the first enabled click works.
- **Observable outcome**: a local request count shown as a live status; no server side effect or actual email is sent.

## Open the demo

Double-click `preview/first-click-check.html` for the self-contained offline **simulation**. Click the action on the Brittle tab before and after selecting **Finish loading JS**. Then open Guarded to compare. The offline simulator explains the flow and does not execute the Next.js app.

For the real Next.js app use Node.js 20.9+:

```sh
npm ci
npm run dev
```

Visit http://localhost:3000. Normal navigation hydrates quickly, so use the Playwright regression to reliably observe both phases.

## Verify the real pre-hydration behavior

```sh
npx playwright install chromium
npm run build
npm run check
npm test
```

Alternatively specify the path to already installed Chromium via `CHROMIUM_PATH=/path/to/chromium npm test`. Set `PORT` if the default test port 4387 is occupied.

The regression holds only `/_next/static/**/*.js` script requests. HTML and CSS still load. It observes the actual click at the document and tests the visible request state, then releases the scripts and tests the post-hydration outcome. There are no fixed sleeps, no network throttling guesses, and no assumption that Playwright’s successful click implies successful submission. Browser positioning is verified at 320px separately.

This is an intentionally client-only action; for important form flows an actual progressively enhanced server submission can be a better solution than disabling controls. Neither variant sends real data.
