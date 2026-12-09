<h1 align="center">Hit &amp; Clean</h1>

<p align="center">
  <b>A scene pack for <a href="https://github.com/marmottajr/habblaud">Habblaud</a>.</b><br>
  End an agent in your pixel-art office and watch a hitman shoot it and a cleaner mop up.
</p>

<p align="center"><b>English</b> · <a href="README.pt-BR.md">Português</a></p>

<p align="center">
  <a href="https://atomosdovini.github.io/office-hit-pack/"><b>Landing page (animated demo)</b></a> ·
  <a href="#install">Install</a> ·
  <a href="#faq">FAQ</a>
</p>

<p align="center">
  <img alt="Habblaud 1.0.7" src="https://img.shields.io/badge/Habblaud-1.0.7-4aa8e8">
  <img alt="Agentic Office 1.0.3" src="https://img.shields.io/badge/Agentic%20Office-1.0.3-f08a3c">
  <img alt="Node 22.12+" src="https://img.shields.io/badge/node-%E2%89%A522.12-5fa04e">
  <img alt="MIT" src="https://img.shields.io/badge/license-MIT-lightgrey">
</p>

---

## What it does

When you press **Encerrar** (end session) on an agent in your Habblaud office, the character no longer just rides the
elevator out:

1. The character waits where it is.
2. **A hitman** comes out of the elevator, runs next to it, aims and shoots. Muzzle flash, "BANG!", blood sprays.
3. The character falls and disappears. **A blood pool** stays on the floor.
4. The hitman blows on the barrel and leaves.
5. **A cleaning van** drives in from the street and parks. **The cleaner** walks in, takes the elevator up, mops every
   pool (they shrink as he works), goes back to the van and the van drives away.

The real session still ends **instantly**. The scene is only what you see in the browser.

### Good to know
- Works from **every kill button** (terminal window and tabs).
- Several kills in a row: one shot per target, one pool each, **one van** cleans them all.
- The room of the last agent **stays lit** until the floor is clean, then follows the normal flow.
- Hidden tab, fast-forward or a failed kill: the scene is dropped and nothing gets stuck.
- 100% browser-side: **no new network calls**, no extra tokens.
- 6 scenario tests included; typecheck clean.

## Install

### Option 1 · Let your agent do it (recommended)
Paste this into Claude Code (or any coding agent) opened in your Habblaud folder:

> Install the Hit & Clean pack on this Habblaud. Clone https://github.com/atomosdovini/office-hit-pack, read its README, and run its `install.mjs` on this folder with `--check` first. Ask me which names I want for the hitman and the cleaner (default Dwight and Creed), then install, run `npm run build`, restart the server and tell me to hard-reload the browser tab. Don't change anything else.

### Option 2 · Manually
You need **Node ≥ 22.12**, **git** and a git checkout of Habblaud.

```bash
git clone https://github.com/atomosdovini/office-hit-pack
cd office-hit-pack

node install.mjs ~/habblaud --check      # dry run: checks the patch, changes nothing
node install.mjs ~/habblaud              # install (actors: Dwight and Creed)

cd ~/habblaud && npm run build && npm start
```

Then **hard-reload the browser tab (Ctrl+Shift+R)**: a tab opened before the install keeps running the old code.
To use it: click a character → Open terminal → **Encerrar** → Confirm.

### Pick your own actors
```bash
node install.mjs ~/habblaud --matador Ana --limpador Beto
```
The landing page has a small form that builds this command for you.

### Roll back
```bash
node install.mjs ~/habblaud --uninstall
```

### Supported versions
| Project | Version | Commit |
|---|---|---|
| Habblaud | v1.0.7 | `3a3d32f` |
| Agentic Office (fork) | v1.0.3 | `0ebe5d6` |

The installer detects which patch fits. On another version `--check` says so and changes nothing; please open an issue with
your version.

## What the installer changes

It applies a plain `git apply` patch (read it in [`patches/`](patches/)) and writes a small `.hit-pack.json` so it can undo itself.
Nothing is downloaded and nothing else runs.

| File | Change |
|---|---|
| `client/src/world/sim/hit.ts` | **new**: the scene (marks, targets, hitman, pools, van, cleaner) |
| `client/src/world/render/hit-fx.ts` | **new**: pool, gun with muzzle flash, mop and bucket, van sprite |
| `client/src/world/sim/hit.test.ts` | **new**: 6 scenario tests |
| `sim.ts`, `renderer.ts`, `particles.ts`, `character.ts` | small hooks: blood particles, fallen body, hooks in the leave planner |
| `ui/pty.ts`, `ui/ptyapi.ts`, `ui/index.ts`, `world/api.ts`, `world/index.ts` | marks the agent right before **Encerrar** |
| `server/http/pty.ts`, `server/pty/manager.ts` | optional `resume` field on `POST /api/pty` |

## Tweak it
The constants are at the top of `client/src/world/sim/hit.ts` (how long the mark lasts, body time, cleaning time, van speed).
The pixel art is in `render/hit-fx.ts`. Rebuild after changing them.

## FAQ

**Does it cost tokens or touch my sessions?** No. It only animates what the browser shows; ending a session sends the same
request the office already sent.

**I changed Habblaud's code. Will it break?** If your edits touch the same lines, `--check` fails and nothing is changed.
You can apply the patch by hand with `git apply --3way` and fix the conflicts. `--uninstall` only works if those files are
still as the installer left them.

**The scene didn't play.** Rebuild and restart; hard-reload the tab; use the **Encerrar** of the terminal window or tab. For
test sessions use a folder Claude already trusts, otherwise it waits on the trust prompt and the character never reaches
the office.

**Windows?** The installer is a dependency-free Node script, so it should run anywhere Node and git do; I have only tested it on Linux.

## Credits and license

MIT. This pack is a derivative of **[Habblaud](https://github.com/marmottajr/habblaud)** by Márcio Junior (also MIT).
Fan-made; not affiliated with Habblaud or any TV show. Fictional violence in pixel art.
