# SETAEI Cinematic Engine — Lab 01

Prototype created 2026-11-30. Independent static route `/labs/cinematic/`; does not replace the main site.

## Run
Serve this directory over HTTP. `index.html` contains the scene configuration, UI and scroll/camera engine. Three.js is pinned to r170 on jsDelivr; the browser needs CDN connectivity and WebGL. Reduced-motion and WebGL failure have a static content mode. The lab is noindex until launch review.

## Deploy
Target: setai.no, VPS 5.249.252.88, nginx document root `/var/www/setai`. An authorized deployer should copy only `labs/cinematic/index.html` from main into `/var/www/setai/labs/cinematic/index.html` (do not overwrite the rest of the site). Verify HTTP 200 and correct page title at https://setai.no/labs/cinematic/. No nginx change should be necessary under the existing static location. The remote account used for this task cannot write to the web root; do not work around that restriction. Deployment has not yet been completed.

## Acceptance tests
- Chrome desktop and Android/mobile: click Enter, scroll forward/back, navigate via chapter dots.
- Verify 70% movement / 30% hold, text appearance and no camera collisions.
- Check browser console, GPU performance, portrait viewport, reduced motion, WebGL unavailable and blocked CDN.
- Confirm main site unchanged and lab is noindex.

## Next iteration
1. Separate scene config, camera, UI, renderer, asset loader and transition engine into reusable modules.
2. Replace procedural geometry with original photorealistic architecture (Blender/glTF), or matched Higgsfield cinematic sequences; add environment lighting and accurate reflections.
3. Add a real two-layer hero and lantern hotspot zoom/crossfade, not just the current scroll-triggered entry.
4. Self-host pinned Three.js and asset compression; test on low-end phones.
5. Build Scene Builder, camera timeline, hotspot editor, media library and mobile preview.

## Validation
HTML and embedded JavaScript were downloaded from the commit and checked with `node --check` on the target VPS. Full browser rendering and UX remain unverified. The real-time model is procedural, not photorealistic.
