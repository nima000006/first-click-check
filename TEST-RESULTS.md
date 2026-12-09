# Verification

Runtime: Node.js 24.22.3, Next.js 16.5.1 production mode, headless Chromium 158.0.8127.0, Linux.

- `npm run build`: passed; both demo routes are statically generated.
- `npm run check`: passed.
- `npm test`: 4 passed.
  1. Brittle: native click is recorded before hydration; no request appears after that click or after hydration. The next click produces one request.
  2. Guarded: disabled button does not dispatch a click while scripts are held. Its first enabled click produces one request.
  3. Both real pages fit a 320px viewport without horizontal overflow.
  4. Offline simulator works from a local HTML file with network disabled; first-click, both modes, focus, keyboard activation, reset and 320px layout verified.

Only Chromium was tested (not Firefox, Safari or a physical phone). The "request" is intentionally in-memory and is not transmitted.
