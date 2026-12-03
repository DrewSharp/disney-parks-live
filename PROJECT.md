# Disney Parks Live

An unofficial, static Walt Disney World display for four parks. The site runs from GitHub Pages at https://drewsharp.github.io/disney-parks-live/. Pages serves the repository root on `main`.

## Current features

- `index.html` is the main board. It shows live standby waits and operating status, park hours and events, an Eastern clock, vacation and next-opening countdowns, and attraction details. It has list, park map, and split resort views, plus rotation, paging, wake-lock controls, and a configurable resort welcome display.
- `tv.html` is the dedicated TV board with manual and automatic park navigation, an illustrated map with attraction pins, settings, welcome and overnight displays, and a vacation countdown. Its main board uses older-browser-compatible requests and an Eastern time conversion.
- `disney-parks.html` is an older alternate board with waits, maps, split resort and TV display options, welcome settings, and countdowns. Check this entry point when changing shared board behavior.
- The main and dedicated TV boards support per-park music and Magic Window. Magic Window has simulated day and night scenery, a manual night show, fireworks, twinkling lights, and Animal Kingdom butterflies. Music credits are stored in `music-credits.txt`.
- Waits and schedules come from the ThemeParks.wiki API. The main and alternate boards use Leaflet for map interactions. Guide art and much of the display artwork are embedded in the HTML, and audio tracks are local MP3 files.

## Daytime Magic

- All three regular boards load `daytime-magic.css` and `daytime-magic.js`. Magic Kingdom shows drifting Mickey-shaped balloons and Animal Kingdom shows fluttering yellow butterflies from 07:00 to 19:00 Eastern. The regular overnight countdown also suppresses the effects.
- Three decorative CSS sprites use transform and opacity animations inside a dedicated strip above the regular board content or in the center of the TV board label. The sprites ignore pointer input, are hidden from assistive technology, and honor reduced motion. No animation loop, new runtime dependency, or external art request is required.
- The standard boards use their existing park and overnight state. The TV board exposes its equivalent state from its existing render function and reuses its Eastern timezone conversion. A shared script updates the daylight flag at startup, every 15 seconds, and when tab visibility changes.
- The existing Magic Window animation and its effects control are scoped to Magic Window. Daytime Magic Window shows balloons at Magic Kingdom, a cool light sweep across Spaceship Earth at EPCOT, a warm glow across the Hollywood Tower Hotel sign, and yellow butterflies at Animal Kingdom. Its Effects control, night scene, and manual night show suppress the daytime sky sprites as appropriate. Both displays honor reduced motion.

## Develop and verify

Serve the repository root with `python -m http.server 3000` and open `/`, `/disney-parks.html`, and `/tv.html`. Source files are large because they contain embedded artwork. When inspecting diffs or searching within HTML, truncate long matches to avoid dumping base64 assets.

Before publishing, verify park changes, all applicable board modes, wait and schedule rendering, overnight countdowns, controls, and reduced motion. Use a controlled clock and API fixtures for repeatable daytime and overnight checks, then smoke-test the published site against the real API. Verify the Pages deployment after pushing to `main`.

## Pending improvements

- Test animation smoothness and browser-specific rendering on physical older iPads and TV browsers.
- Add repeatable browser regression checks to the repository when a test harness is introduced.
- Review the duplicated board code and inlined artwork before future refactors. Preserve the existing routes, saved settings, and TV compatibility when sharing more code.
