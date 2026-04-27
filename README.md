# 📚 Teach Me — Curriculum Library

A growing collection of self-paced, browser-based learning environments built with the [`teach-me`](https://github.com/anthropics/claude-code) Claude skill.

🌐 **Live site:** https://bjamba.github.io/teach-me-requests/

## How it works

Each subfolder is a complete, self-contained curriculum:
- **Open `index.html`** at the root for the library landing page
- Or navigate directly into a course folder and open its `dashboard.html`
- Everything works offline (local `file://`) and identically on GitHub Pages
- Progress, notes, and flashcard mastery save to your browser's localStorage (namespaced per course)

No accounts, no API keys, no build steps. Pure HTML + CSS + JS, with libraries (Chart.js, canvas-confetti) loaded via CDN.

## Available Courses

| Course | Description |
|---|---|
| [`canadian-investing/`](canadian-investing/) | Self-paced investing curriculum focused on Canadian accounts (TFSA, RRSP, FHSA), portfolio construction, charts, and behavior. 5 modules, 15 lessons, 7 interactive tools. |

## Adding a new course

Each course follows the same convention:

```
new-course-name/
├── dashboard.html        ← entry point
├── curriculum.json
├── README.md
├── TUTOR_CONTEXT.md
├── credits.html
├── assets/
├── module-XX-name/
│   ├── lesson-NN-name.html
│   └── exercises/
└── tools/
```

Then add a card to the root `index.html`.

## Notes

- This is educational content, not professional advice (financial, medical, legal, etc.).
- Generated using the Claude `teach-me` skill — see each course's `credits.html` for source attributions.
