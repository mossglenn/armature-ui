## 2026-12-26 (the components, the repository made public, and Quiver as the first tool; PRs #5 to #14)

**Where things stood at the close.** **Steps 1 to 4 of the plan are built, 2026-12-26; `main` at `cc0bcfc`.** The design is `DESIGN.md`, draft 17. The package ships its source: the colors, type and theme (`css/`, `fonts/`) and eight components (`src/`): button, field, menu, checkbox, list, status, notice and dialog. Every story runs in CI in both themes, in Chromium, Firefox and WebKit, with an accessibility check. The repository is public, under MIT. Quiver is the first tool on it: the look is on every screen, and its item list and editor are built from the components (Quiver PRs #55 and #56).

### Done

- The button (PR #5), the field and the menu (PR #6), the list, status and checkbox (PR #7), and the notice and dialog (PR #8), each with a story for every state.
- The repository prepared to be public and licensed under MIT (PR #9). Amos then made it public.
- Every story in Firefox and WebKit as well as Chromium, WebKit on macOS (PRs #10 and #11).
- Three faults that using the package in Quiver showed: it could not be type-checked by a tool (PR #11), a menu could not offer a choice of none (PR #12), and a box for several lines hid text that did not fit (PR #13).
- In Quiver: the look on every screen (its PR #55), and the item list and editor rebuilt from the approved drawing (its PR #56).
- The README and the plan brought up to date (PR #14).

### Session notes

- Each piece was shown on a private page before its commits were proposed. Amos took every recommendation.
- Amos asked whether the stories could be tested in more than one browser. That became the Firefox and WebKit jobs. He looked at the components in Safari himself.
- Before the item editor merged, a copy of it was opened in Safari on Amos's Mac from a separate worktree, since removed. Amos confirmed the merge after that.
- Three choices the drawing did not cover were put to Amos with the working screens: what an item assesses as its own part, the uncommitted edit's box below the parts, and a narrower list.

### Facts from 2026-12-26 worth keeping

- Radix's menu throws on an option with an empty value, so values go to it with a mark in front (`src/select.tsx`).
- Chrome reports an outline's width even when no outline is drawn, so a test for the focus ring checks its style too (the stories).
- An environment variable named `BROWSER` clashes with Vite. Ours is `TEST_BROWSER`.
- `scrollTo` returns a promise in recent Chrome, so an effect that returns it crashes React when it cleans up. Quiver's sets `scrollTop`.
- A cloud session cannot download Playwright's browsers. It can use the Chrome that is installed: `BROWSER_CHANNEL=chrome`.

### Decisions taken

- All in `DESIGN.md`, Decisions, dated 12-26-2026, each with its reason. How the package ships, the license and what stays in a public repository: `docs/plan.md`.
- Quiver's own: its `docs/plan.md` §11, decisions 20 to 24.

### Moved from SESSION.md

- Making this repository public: done.
- The dashed square for something not filled in: Amos has approved it (`DESIGN.md`, Decisions).
- The repository is now cloned on the Mac, at `~/Dev/armature-ui`.
- The decision page Amos answered on 2026-12-25, https://claude.ai/artifact/2HVgnYmrD3HxyKFcvYqVYB, is private to him. Its answers are in `DESIGN.md`.
