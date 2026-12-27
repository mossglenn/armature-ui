# armature-ui: where the work stands

The state file (`practice.md` § Sessions): what a session needs today. The log is `.claude/history/`, one file per session.

## Current Phase

**Steps 1 to 4 of the plan are built, 2026-12-26; `main` at `cc0bcfc`.** The design is `DESIGN.md`, draft 17. The package ships its source: the colors, type and theme (`css/`, `fonts/`) and eight components (`src/`): button, field, menu, checkbox, list, status, notice and dialog. Every story runs in CI in both themes, in Chromium, Firefox and WebKit, with an accessibility check. The repository is public, under MIT. Quiver is the first tool on it: the look is on every screen, and its item list and editor are built from the components (Quiver PRs #55 and #56).

## What's Next

1. **The rest of Quiver** (`docs/plan.md`, step 5), in Quiver's own repository: the panes in a narrow window first (Quiver's GitHub issue #57), then the remaining screens (#58 there).
2. **Armature Desktop** (step 5), after Quiver.
3. **Arrow keys in the list:** Quiver's GitHub issue #59, waiting for Amos to work with a real item bank. If the answer is yes, the change is made here.
4. **The small choices still marked [Proposed]** in `DESIGN.md`. Best settled as each comes up. Those a component already uses and Amos has not been asked about: field heights of 32 and 40 px, the checkbox's 16 px and 4 px corners, the dialog's 480 px and where its buttons sit, the quiet button's color, and square icon buttons.
5. **Work owed in other repositories:** `docs/plan.md`, last section. `armature-practice`'s part is its GitHub issue #58. The rest is not filed.

## Active Decisions

None in flight.

## Blockers

None.

## Notes for Next Session

**First:** Quiver's GitHub issue #57, the panes in a narrow window, once Amos says to. The order they fold in is decided (`DESIGN.md`, Layout, Narrow windows).

**How Amos has worked through these steps:** each piece is built on a branch and shown working, on a private page or in Storybook, before any commit is proposed. Choices go to him with a recommendation and its cost.

- **Not checked:** a screen reader, on any component. The new look in the installed Quiver app's own window. Home: `docs/plan.md`, step 3, for the first; expires when each is tried.
- **A tool needs a correction here first,** then moves its installed commit. To try one before it merges, replace the file in the tool's `node_modules/@armature/ui/src/` and restart its dev server.
- **The drawings can be edited** on Amos's design canvas, https://claude.ai/artifact/QUT8Nfgkdx2ZScjJzRYaEn. It is private to him.
- **Merged branches still on GitHub:** every branch but `main` (14). A cloud session can merge but not delete a branch. Expires when Amos deletes them.
