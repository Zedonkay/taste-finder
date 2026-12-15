# taste-finder

An agent skill for finding out what someone actually wants a website to look like **before** building it.

Most people can't describe the design they want, but they react instantly to real examples. taste-finder makes the agent run a short loop instead of guessing:

1. **Read** the person's taste from what they've already made (git history, what they added, removed and toned down).
2. **Research** 20–30 high-quality references across very different styles. These come from places where design is the point, not from sites where it was an afterthought.
3. **Serve a gallery** where the person marks each reference ✓ / ✕, adds one-line notes and answers a few abstract questions, then copies all their feedback back in one paste.
4. **Ask** a few sharp questions, and read the answers at their actual force.
5. **Mock one direction** with the person's real content, credible enough to judge.
6. **Repeat** until a direction feels like them. Only then touch the real codebase.

The skill also lists the traps that produced this workflow. Each one happened during a real redesign: an "audit" passed off as design that made the site generic, anchoring on the least-bad references, mocks so rough they read as a joke, stale preview servers, and a hung tool call that silently blocked an agent for an hour.

## Install

```sh
npx skills add Zedonkay/taste-finder
```

Or copy `skills/taste-finder/` into your agent's skills folder (`~/.claude/skills/`, `~/.agents/skills/`, `~/.config/opencode/skills/`, …).

It works best alongside design skills such as [impeccable](https://github.com/pbakaus/impeccable), [taste-skill](https://github.com/Leonxlnx/taste-skill) and [Emil Kowalski's skills](https://github.com/emilkowalski/skills), plus a Playwright MCP or Playwright for screenshots.

## Try the gallery

`examples/starter-gallery/` is a ready-made round with 30 references:

```sh
cd examples/starter-gallery && python3 -m http.server 8000
# open http://localhost:8000/gallery.html
```

## What's inside

| Path | What it is |
| --- | --- |
| `skills/taste-finder/SKILL.md` | The workflow and the traps |
| `skills/taste-finder/templates/gallery.html` | Rating gallery (✓/✕, notes, questions, copy feedback). Dependency-free; data comes from `refs.js` |
| `skills/taste-finder/templates/refs.js` | Data for one round: title, intro, questions, groups of `[id, name, url, technique]` |
| `skills/taste-finder/templates/index.html` | Start page for a round (gallery + mock) |
| `skills/taste-finder/scripts/shoot.mjs` | Optional Playwright script that screenshots every reference into `thumbs/` |
| `examples/starter-gallery/` | A working round with 30 references and their screenshots |

Screenshots of third-party sites are included only as thumbnails for reference and belong to their owners.

## License

MIT
