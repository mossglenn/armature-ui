# armature-ui: where the work stands

The state file (`practice.md` § Sessions): what a session needs today. The log is `.claude/history/`, one file per session.

## Current Phase

**Steps 1 and 2 of the plan, 2026-12-25; `main` at `8b92c99`.** The design is settled for everything that shapes the tools (`DESIGN.md`, draft 12), and its values are code: `css/tokens.css`, generated from `DESIGN.md`, and `css/theme.css`, for a tool with Tailwind 4 and shadcn/ui. CI runs the drift check and the tests, and passed on PR #3. There are no components yet, and no tool uses this repository.

## What's Next

1. **The first components** (`docs/plan.md`, step 3): button, field, menu, list row, status, notice and dialog, on shadcn/ui with Radix, each shown in Storybook in both themes and reviewed by Amos before any tool uses it.
2. **Quiver's item editor,** rebuilt from them (step 4).
3. **The dozen small choices still marked [Proposed]** in `DESIGN.md`: heading sizes, the dialog's dimming, corner and line rules and others. Best settled as each comes up in a component.
4. **Work owed in other repositories:** `docs/plan.md`, last section. Not filed as issues yet.

## Active Decisions

- **Making this repository public:** decided in principle, once it holds components another repository needs. Doing it waits for Amos's word, after a read of the documents and the history for anything private, and a license (`docs/plan.md`).
- **The mark for something not filled in** is a dashed gray square. Amos asked for a mark; the square is Claude's choice, and he has not objected to it or approved it.

## Blockers

None.

## Notes for Next Session

**First:** start step 3 on a branch, `feat/components`, once Amos says to: Storybook and one component, the button, before the other six.

- **The drawings can be edited** on Amos's private design canvas, https://claude.ai/artifact/QUT8Nfgkdx2ZScjJzRYaEn. The decision page he answered is https://claude.ai/artifact/2HVgnYmrD3HxyKFcvYqVYB; its answers are in `DESIGN.md`, Decisions.
- **Merged branches still on GitHub:** `docs/settle-open-questions`, `docs/round-1-decisions`, `feat/tokens` and `docs/plan-components`. A cloud session's GitHub access can merge but not delete a branch. Expires when they are deleted.
- **A cloud session cannot create a repository.** This one was made with `gh` on Amos's Mac. Home if it recurs: `armature-practice`, `claude/tooling.md`.
- **This repository is not cloned on the Mac yet:** `gh repo clone mossglenn/armature-ui ~/Dev/armature-ui`. Expires when it is.
