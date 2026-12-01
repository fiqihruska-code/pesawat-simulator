# SKYFLIGHT — Professional Flight Simulator

A browser-based 3D flight simulator prototype built with Three.js, JavaScript and Vite.

## Requirements
- Node.js 18+ (20+ recommended)
- npm

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite.

## Production build
```bash
npm run build
npm run preview
```
The production output is generated in `dist/`.

## Deploy to GitHub
1. Create a new GitHub repository.
2. Extract this ZIP and upload the project contents (including `package.json`).
3. Commit and push to the repository.

## Deploy to Vercel
1. Import the GitHub repository in Vercel.
2. Framework preset: **Vite**.
3. Build command: `npm run build`.
4. Output directory: `dist`.
5. Deploy.

`vite.config.js` uses `base: './'` so built assets use relative paths.

## Controls
- W / S: pitch up / down
- A / D: roll left / right
- Q / E: rudder left / right
- On-screen THROTTLE LEVER: drag to set engine power (0–100%)
- Flight Control Yoke: hold ▲ / ▼ to pitch up/down and ◀ / ▶ to bank left/right
- Shift / Ctrl: throttle up / down
- G: landing gear
- F: cycle flaps
- Space: parking brake
- C: change camera
- P: pause
- B: brake (reserved in the control map; use Space for parking brake in this prototype)

Mobile devices have on-screen pitch/roll, throttle, flap, gear and brake controls.

## Current scope and simulation notes
This is a playable 3D prototype with procedural aircraft geometry, runway/airport scenery, clouds, flight HUD, camera modes, basic lift/thrust/drag-inspired flight dynamics, takeoff and touchdown flow. It does **not** yet implement certified aircraft performance, real navigation databases, authentic airport layouts, full cockpit avionics, ATC, or validated aerodynamic models. Airport names are selectable for route presentation; the generated scene is a generic training airfield rather than an exact geographic replica. Treat flight parameters as game simulation, not real-world operating guidance.
