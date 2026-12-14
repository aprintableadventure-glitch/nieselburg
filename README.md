# Nieselburg

A text idle RPG set in a run-down city block. Play it at https://aprintableadventure-glitch.github.io/nieselburg/ (test build: `/dev/`).

## Layout

- `src/shell.html`, `src/style.css`: page frame and styles
- `src/game/NN-*.ts`: the game, split by topic. The files share one scope and are joined in name order, so a file can use everything from the files before it.
- `tools/build.mjs`: builds single HTML files
- `test/`: bot (`sim2.js`, `runcls.py`) and a smoke test (`check.py`)
- `art/`: Python scripts that generate the pixel art
- `index.html`: the live game, `dev/index.html`: the test build (both built files)

## Commands

```
npm run build        # dist/index.html, dev/index.html, test/sim.html
npm run build:live   # also replaces index.html (the live game)
npm run check        # type check with tsc
python3 test/check.py   # pages load without errors
python3 test/ui.py      # clicks through every tab of the test build
node test/node/bot.mjs 0,0-5,3-4 10 400 out.jsonl 1 strong,medium,weak   # bot, 10 seeded runs per class and profile, no browser
```
