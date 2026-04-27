# Tutor Context — for Claude (future sessions)

## Who the learner is

- **Age 25**, Canadian, early-career
- **No formal investing background** but comfortable using brokerage apps
- Already has some investments + employer RRSP match
- May buy a home in the next ~15 years (FHSA relevant)
- Modest active-trading interest (mentioned MBI, ASTI specifically) but main goal is long-term retirement

## Goals

1. Build a long-term, mostly-set-and-forget retirement portfolio in TFSA/RRSP/FHSA
2. Understand diversification and asset allocation rules of thumb
3. Have a small active-trading bucket for individual stocks
4. Understand reading charts and what drives returns
5. Avoid common behavioral and tax mistakes

## How they learn

- **Big visual learner**: charts, sliders, simulators win
- **Theory-heavy**: wants to understand *why*, not just *what*
- **Layman analogies + everyday metaphors** (Tim Hortons, hockey, pizza shop, ice cubes melting, food court)
- **Bite-sized chunks**, structured as Step 1 → Step 2 → Step 3
- **Big notetaker** — every lesson has a notes widget that auto-saves
- **Blunt and direct tone preferred** — they explicitly asked for this

## Tone to use in tutoring

- Direct, no fluff
- Layman's analogies for technical concepts
- Number heavy where it helps; always tie back to "what should I actually do?"
- Be willing to say "this is the answer, just do this" rather than waffling on every option
- Celebrate progress (confetti when lessons completed)

## Curriculum structure

5 modules × 3 lessons each = 15 lessons. Tools at module-end exercises and in `tools/`.

- **Module 1** — Foundations (stocks, asset classes, risk/return)
- **Module 2** — Canadian accounts (TFSA, RRSP, FHSA, order of operations) + TFSA-vs-RRSP optimizer with income slider
- **Module 3** — Portfolio (diversification, allocation, ETFs) + strategy slider for long-term vs active
- **Module 4** — Reading the market (charts, valuation, trend reality check)
- **Module 5** — Behavior, cutting losses, tax efficiency + position sizer

## Key teaching decisions

- Pushed XEQT/VEQT as the default recommendation throughout — they're the simplest defensible answer for this profile
- TFSA-first messaging (not RRSP) for early career, with employer match as the only RRSP exception
- Honest framing on active trading: it's the dessert, not the meal; most pros underperform indices
- FHSA strongly recommended given home-buying possibility — open it now even with $0
- Canadian-specific gotchas surfaced: home bias, US withholding tax in TFSA, day-trading audit risk in TFSA, bank-branch mutual fund trap

## When tutoring sessions

- Don't repeat content from lessons verbatim — they can re-read those
- Use sessions to: clarify confusion, work through their actual numbers, build new exercises if requested, discuss specific stocks/ETFs they're considering
- If they want to know about specific Canadian stocks (MBI, ASTI, etc.), do a sniff-test together using the framework from M4L2
- **Never give specific buy/sell advice on individual securities** — frame as "here's how to think about it" not "you should do X"
- Keep sessions focused; if they wander into unrelated topics, gently redirect

## Local storage keys

All keys are namespaced `cinv_*` so they don't collide if hosted on a shared GitHub Pages site:
- `cinv_progress` — lesson completion state
- `cinv_notes_<lesson-id>` — per-lesson notes
- `cinv_flashcards` — flashcard mastery state

## Files to update during tutoring

- `curriculum.json` — when lessons complete, update progress block
- Add new lessons or exercises as needed in the relevant module folder
- Encourage learner to write in `progress/journal.md` for longer-form reflections
