---
name: taste-finder
description: Find out what a person actually wants a website (or any visual design) to look like before building it. Read their existing taste from what they've made, research a broad set of high-quality references, serve them as a gallery they can rate with ✓/✕ and notes, ask a few sharp questions, and only then mock one credible direction. Use when someone wants to redesign, restyle or "make cooler" a site or UI but can't say what they want, has rejected earlier attempts as generic, or says they've never seen a site they love.
---

# Taste finder

Most people can't describe the design they want, but they react instantly and reliably to real examples. This skill turns that into a loop: **read → show → ask → listen → mock one direction → repeat.** You don't guess the taste and then build. You discover it with the person, cheaply, before anything gets built.

The workflow came out of a real redesign. Every failure listed under "Traps" below actually happened. Read them before you start.

## Requirements

This skill handles the *process*. Design quality comes from these companion skills, so check that they're available and load them when you design the mock:

| Skill ID | From | Used for |
| --- | --- | --- |
| `impeccable` | `pbakaus/impeccable` | Design-quality floor and critique for the mock |
| `design-taste-frontend` | `Leonxlnx/taste-skill` | Avoiding generic, AI-looking output |
| `emil-design-eng` (+ `animate`, `review-animations`, …) | `emilkowalski/skills` | Interaction and motion polish |

You also need a way to take screenshots: a Playwright MCP (`npx -y @playwright/mcp@latest --headless`) or Playwright itself (see `scripts/shoot.mjs`). Figma MCP is optional.

If any of these are missing, tell the user and offer to install them all:
`curl -fsSL https://raw.githubusercontent.com/Zedonkay/taste-finder/main/install.sh | bash -s -- -g`
(or run `npx skills add <repo>` for each one). Don't block on them. The loop still works without them; the mock is just weaker.

## The loop

### 1. Read their taste from what already exists (before proposing anything)

- If there's an existing site or repo, study what the person has *changed* and kept: git history, commit messages, styles they added or deleted, features they parked behind flags, things they made fainter or bolder. Write a short `taste.md`: what they removed, added and restyled, and what that says about them.
- Note what they value functionally (filters, search, a one-screen page, a daily quote, and so on). Treat it as a **taste signal, not a constraint**. People who like useful things want the fun parts to earn their place too. It does *not* mean "keep everything functionally identical".
- Don't turn this reading into conclusions too early. It tells you *where to look*, not what to build.

### 2. Research references with a high bar and a wide spread

- People who say "I've never seen a site I love" usually haven't seen many sites where design was the point. Their references come from people for whom design was an afterthought. Your job is to widen what they've seen.
- Source from places where design is the point: Godly, Awwwards/FWA, siteinspire, Hoverstat.es, Minimal Gallery, One Page Love, Typewolf, Are.na channels, Readymag/Cargo showcases, design-engineer portfolios, studios, type foundries, publishers, museums, games, hardware companies, and interactive research (Ciechanowski, Distill-style).
- Aim for **20–30 references, deliberately spread across styles**: restrained typography, warm editorial, playful worlds, interactive research, loud studios as a calibration point. If they're all one aesthetic, the reactions teach you nothing.
- Include any site the person has named themselves, and analyse what specifically makes it work for them.
- Curate hard. Keep only what you'd show a demanding designer. For each one, write **one line on the specific technique** that makes it good ("every figure is a draggable simulation set in calm prose"), never adjectives ("clean, modern").
- Screenshot each at 1440×900 (and mobile where it matters) with Playwright. Give every load a timeout and skip sites that hang or block headless browsers.

### 3. Serve a gallery they can rate

- Use `templates/gallery.html` and `templates/refs.js` (see below). Fill in `refs.js` with groups, items, technique notes and questions. Put thumbnails in `thumbs/<id>.jpg`.
- Each card gets ✓ / ✕ and an optional one-line note. The page also asks **3–5 abstract questions** (see step 4). "Copy my feedback" puts everything on the clipboard as plain text for the person to paste back.
- Serve it: `python3 -m http.server <port> --bind 127.0.0.1` in the folder. If the person is on another machine, give them the exact tunnel command (`ssh -N -L <port>:127.0.0.1:<port> <host>`) and the URL. Check that the URL actually serves the *new* files, not a stale folder from an earlier round.

### 4. Ask a few sharp questions

Ask in the gallery and in your message. Keep it short. Good questions are abstract and comparative:
- "Three words for how a visitor should feel in the first five seconds."
- "Which of these is closest, and what would you change about it?"
- "Serious ↔ playful: where should it sit, and does that differ by page?"
- "What should someone be able to *do* on the home page?"
- "Anything you already know you hate?"

Read the answers at their actual force. A list of favourites is a **ranking of the least bad from what you showed**, not a brief, unless they say otherwise. A passing "I kind of like X's idea" is a minor flavour note. If a word is ambiguous or looks like a typo, restate it in one line before acting on it.

### 5. Mock one direction, credibly

- Design **one** original direction informed by what they liked (two at most, and only if both are genuinely strong). It's not a remix of one reference.
- Build it as a static HTML page with **their real content and assets**, then take desktop and mobile screenshots.
- It doesn't need to be complete, fully responsive or engineered. It **must** look like serious design: real type, real composition, considered details. Rough, cute sketches read as a joke and burn the person's trust.
- Say plainly where the direction trades something off against what they asked for (for example, "this is more serious than the 'more fun' you asked for"). Also flag any copy or facts you wrote or guessed.

### 6. Repeat

Collect the ✓/✕ and notes, update `taste.md`, prune or replace references, and run the next round. Each round should be visibly better targeted than the last. Only start implementing on the real codebase once the person says a direction feels like them.

## Traps (all of these happened)

- **Audit dressed up as design.** Running design-quality skills as an audit (contrast, focus rings, darker ink, one accent colour, link underlines, editorial hierarchy) sands the personality off and makes the site *more generic*. Quality guardrails are a floor, not a direction.
- **Over-constraining.** "Keep everything functionally identical" boxed the work into polishing. Ask what's actually fixed.
- **Designing from first principles with no references.** It produced something the person called ugly. Research first.
- **A low reference bar.** Small academic and personal sites made a weak pool, and the person liked nothing.
- **Anchoring on the least bad.** Building straight from the person's six favourites of a weak pool was wrong. Raise the bar instead.
- **Joke-quality mocks.** Three rough sketched directions all "looked like a joke". One credible mock beats three toys.
- **Stale servers.** The person opened the port and saw last round's rejected mocks. Kill old servers and confirm what's being served.
- **Stuck tools.** One hung capture call silently blocked an agent for an hour, and it never saw the person's feedback. Put timeouts on every network or browser call, and if you see no progress, check what's actually running.
- **Figma quotas.** Figma MCP read calls are capped hard on Starter/View seats (about 20 a month). Writing to Figma (`create_new_file`, `generate_figma_design`) is exempt. Don't make Figma the critical path.

## Files

- `templates/gallery.html`: the rating gallery. Data-driven and dependency-free, and it works from `file://` or any static server. You shouldn't need to edit it.
- `templates/refs.js`: the data for one round (title, intro, questions, groups of `[id, name, url, technique]`). Copy it and fill it in.
- `templates/index.html`: a simple start page linking the gallery and the mock(s) for a round.
- `scripts/shoot.mjs`: optional Node + Playwright script that screenshots every URL in a `refs.js` into `thumbs/`. You can also take the screenshots with a Playwright MCP.

## Round folder layout

```
round-N/
  index.html        # from templates/index.html
  gallery.html      # copy of templates/gallery.html
  refs.js           # this round's data
  thumbs/<id>.jpg   # 1440×900 screenshots
  mock.html         # the one direction
  mock-desktop.png, mock-mobile.png
  taste.md          # running notes on what the person likes
```

Keep round folders outside the person's product repo, or in a clearly separate docs folder, unless they ask otherwise.
