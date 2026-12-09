# Hit & Clean — a scene pack for Habblaud

Made for [Habblaud](https://github.com/marmottajr/habblaud). Also works on forks such as Agentic Office (the installer detects it).

When you hit **Encerrar** (end session) on an agent in your Habblaud office, the character doesn't just ride the elevator out.
A hitman walks in, shoots it, blood sprays and a pool stays on the floor. Then a cleaning van pulls up outside,
the cleaner walks in, mops every pool and drives away. Pure pixel-art fun; the real session still ends instantly.

* Runs entirely in the browser (the simulation), nothing is sent anywhere.
* Works from every kill button (terminal window and tabs).
* Several kills in a row → several shots, several pools, one van.
* The room of the last agent stays lit until it's clean.
* Hidden tab / fast-forward → the scene is dropped, nothing gets stuck.
* Rename the two actors with one flag. 6 tests included.

## Install

```bash
git clone https://github.com/<you>/office-hit-pack && cd office-hit-pack
node install.mjs ~/habblaud                       # default actors: Dwight and Creed
node install.mjs ~/habblaud --matador Ana --limpador Beto   # your own names
node install.mjs ~/habblaud --check               # dry run, changes nothing
node install.mjs ~/habblaud --uninstall           # clean rollback
```

Then `npm run build`, restart the server and hard-reload the tab (Ctrl+Shift+R, a stale tab keeps the old code).
To use it: click a character → Open terminal → **Encerrar** → Confirm.

Requires Node ≥ 22.12 and a git checkout of **Habblaud v1.0.7** (commit `3a3d32f`). Compatible fork: **Agentic Office v1.0.3** (commit `0ebe5d6`).
The installer picks the matching patch by itself. On other versions run `--check` first; if nothing applies, open an issue with your version.

## What the patch touches
`client/src/world/sim/hit.ts` (the scene), `render/hit-fx.ts` (pool, gun, mop, van), small hooks in `sim.ts`, `renderer.ts`,
`particles.ts`, `character.ts`, `ui/pty.ts`, `ui/ptyapi.ts`, `ui/index.ts`, `world/api.ts`, `world/index.ts`, and a `resume` option
on `POST /api/pty`. Everything is in `patches/*.patch` (one per supported version; the Habblaud one is single-floor); read it before you apply it.

## Landing page
`docs/index.html` is a single static file (GitHub Pages: source = `main` branch, `/docs` folder).

MIT. Not affiliated with Habblaud, Agentic Office or any TV show.
