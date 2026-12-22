# MERAPI RIDGE KART — a volcano kart racer

[![make.fun](https://make.fun/badge/best-kart-racer-game-20261222-1600.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600)
[![rank](https://make.fun/badge/best-kart-racer-game-20261222-1600/Aritoys89/merapi-ridge-kart/rank.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600)
[![reward](https://make.fun/badge/best-kart-racer-game-20261222-1600/Aritoys89/merapi-ridge-kart/reward.svg)](https://make.fun/bounty/best-kart-racer-game-20261222-1600)

A pseudo-3D kart racer built for the make.fun
[best kart racer game bounty](https://make.fun/bounty/best-kart-racer-game-20261222-1600).
Eight karts race a ridge circuit under the Merapi volcano across a three-heat
grand prix, and the mountain changes the racing every heat:

1. **Heat 1 · Fajar** — dawn on the ridge, clean grip, learn the line.
2. **Heat 2 · Hujan Abu** — ash rain: slippery surface, kart headlights on,
   shorter view down the track.
3. **Heat 3 · Erupsi** — the volcano erupts and lava vents burst beside the
   track. Dodge an erupting vent or spin out; edge a cooling vent for a heat
   boost.

Every heat is 3 laps from a starting grid with a 3-2-1-GO countdown, a lap
counter, race timer and best lap, live 1/8–8/8 positions from real track
progress, and a finish line you can cross first. Points run 10·8·6·5·4·3·2·1
per heat, with grand-prix standings between heats and a trophy podium at the
end.

## Race craft

- **Drift boost** — hold Shift through a corner to charge the drift meter,
  release for a blue-flame boost.
- **Item boxes** — grab a `?` box for **Turbo Sambal** (chilli boost),
  **Perisai Batu** (stone shield that blocks one hit) or **Kulit Pisang**
  (banana peel dropped behind you). Rivals pick up and use items too, and
  racers further back draw stronger items.
- **The shortcut** — a rough lava-rock cut across the hairpin (gold dashed
  line on the minimap): shorter, but slower under the wheels and vent-crossed
  in Heat 3.
- Seven named rivals with their own colours, rubber-banding that keeps the
  pack honest, kart-to-kart bumps, spin-outs, and synthesised WebAudio
  (engine, drift, items, countdown, fanfare). Every sprite is drawn in code
  on one canvas. No libraries, no network requests, no build step.

## Play

Open `game/index.html` in a desktop browser, or serve the folder:

```sh
node serve.ts
# then open http://localhost:8080
```

## Controls

- ← → / A D — steer · ↑ / W — gas · ↓ / S — brake
- Shift — drift (release to boost) · Space / E — use item
- Mouse — hold to accelerate and lean to steer; click buttons
- P — pause · M — mute · touch buttons appear on mobile

Deterministic screenshot staging lives at `?shot=cover|ash|eruption|podium`;
`?auto=1` drives the whole grand prix hands-free as a soak test.

## License

MIT — see `LICENSE`.
