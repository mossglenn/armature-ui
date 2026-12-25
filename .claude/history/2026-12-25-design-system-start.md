## 2026-12-25 (the shared design system, from the question to the first code; PRs #1 to #4)

**Where things stood at the close.** Steps 1 and 2 of the plan are done; `main` at `5877fc6`. The design is settled for everything that shapes the tools (`DESIGN.md`, draft 12), and its values are code. CI passed on PR #3. No components yet, and no tool uses this repository.

### Done

- `DESIGN.md`, written from the brand, the site's `DESIGN.md`, Armature's visual language, and Quiver's and CoQui's own rules, then taken through 12 drafts with Amos.
- Drawings of Quiver's item editor, three rounds of accent colors, the status colors and the graph's palette, on a private design canvas.
- A decision page of ten questions and one block of small ones. Amos took every recommendation and added one request.
- This repository, private, with its documents (PRs #1 and #2 record decisions).
- `css/tokens.css`, `css/theme.css`, the script and tests behind them, and CI (PR #3).
- The plan for the first components, and the approved drawings as pictures (PR #4, open at the close).

### Session notes

- It began as a question about adopting an existing system: Twilio Paste, SAP's UI5 or Flowbite. Amos wanted a professional look he could adjust to his brand, without starting from nothing or looking unstyled. The answer became shadcn/ui on Radix, which CoQui already uses, with our own values.
- The first accents, two teals and a rust, were too close to the status colors. Amos saw it and measurement confirmed it. He proposed `#148A96`, and `#0A7798` is that color darkened until small text can be read in it.
- A rule against blue outside the graph turned out to be Claude's own from November, hardened later by an unsupervised session and marked as decided. Amos replaced it: choose interface colors first, then build the graph's palette.
- The hatch in the graph is Amos's idea. It turned six colors into eleven distinct marks that survive color blindness and a black-and-white print.
- "One system for every tool" replaced, a day later, the rule that each plugin keeps its own look.

### Facts from 2026-12-25 worth keeping

- shadcn's `accent` is a hover fill, not Armature's accent, so our variables carry the prefix `--armature-` and our accent is `primary` in Tailwind (`css/theme.css`).
- Changing the hues alone cannot separate the statuses for a person with red-green color blindness. The shapes and words do it (`DESIGN.md`, Colors).
- A dark theme needs the variables set again on `.light` and `.dark`, since a variable that points at another is worked out where it is set (`css/theme.css`).
- In a trial copy of Quiver, `theme.css` changed panes, text, borders and links with no other edit. Status labels did not change: Quiver's code names their colors (`docs/plan.md`, step 2).
- The viewer's `app/app/globals.css` sets Arial on `body` outside any layer, which overrides Geist (`docs/plan.md`, Work this makes in other repositories).

### Decisions taken

- All in `DESIGN.md`, Decisions, dated 12-24 and 12-25-2026, each with its reason.
- How the tools get the shared code, and that this repository becomes public: `docs/plan.md`.

> **Note (12-25-2026):** PR #4 was merged later the same night, with Amos's decision to show the components in Storybook (`docs/plan.md`, step 3).
