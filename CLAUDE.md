# armature-ui

The shared design system for Armature and every related tool Amos makes: how they look, and later the colors and components as code. Documentation only so far.

## Where this repo's instructions live

- **Shared rules** for every Armature repo: imported at the end of this section, from `armature-practice` (private).
- **Issues:** the `github-issues` skill, one personal link in `~/.claude/skills/` made by `armature-practice/scripts/link-skill.sh`.
- **State and log:** `.claude/SESSION.md` and `.claude/history/`, a file per session, made at the first session's close and kept as the shared rules' Sessions section says; the close is `armature-practice/claude/update-session.md`.
- **Tooling facts** about this Mac, `git`, `gh`, auto mode and Claude Code: `armature-practice/claude/tooling.md`, read before scripting `git`, `gh` or shell work.
- **If `~/Dev/armature-practice` is missing** on this machine, the imports and the close load nothing and say nothing: say so before any work.
- **This repo's own facts:** the rest of this file. Where it disagrees with the shared rules, this file wins here and the disagreement goes to Amos.

@~/Dev/armature-practice/claude/practice.md

## The repo

`mossglenn/armature-ui` on GitHub, private. It calls no hub. The design and its decisions are `DESIGN.md`; the order of work is `docs/plan.md`. Read `DESIGN.md` at the start of any session that changes how something looks.

## Repository map

- `DESIGN.md`: the system. The opening block is the values, in the format of `google-labs-code/design.md`; the prose says how to use them, what is decided and what is open.
- `docs/plan.md`: the steps, where each tool stands, and the work this makes elsewhere.
- `README.md`: what the repository is, for a person arriving.

## Build and test

- No code yet, so no package manager and no build. No formatter is configured: never run one.
- `npx -y @google/design.md@latest lint DESIGN.md` reports no errors. Warnings about unused colors are expected.

## CI

None yet. It comes with the first code (`docs/plan.md`, step 2).

## Branches and commits

- Branches: `docs/<topic>`, `feat/<topic>`, `fix/<topic>`, `chore/<topic>`.
- Commit scopes: `design` for `DESIGN.md`. `docs`, `ci` and `chore` otherwise take none, except the session close's `docs(.claude)`.

## Documents that follow a change

- A value or a rule: `DESIGN.md`, in its opening block and its prose alike, with the draft number raised.
- A decision by Amos: a dated row in `DESIGN.md`, Decisions. The question it settles leaves Open questions, and its number is not used again.
- A step finished, or a tool moved over: `docs/plan.md`, and `README.md`'s State.

## Sessions

Nothing added.

## What not to do

- **Never mark a choice [Decided] without Amos's word.** A choice Claude makes is [Proposed].
- **Never use a `graph-` color** for a button, link, focus ring, selection or status. The two palettes are kept apart (Amos, 12-25-2026).
- **Never change a color without measuring it again:** contrast against each background it sits on, and its difference from the status colors, with red-green color blindness simulated too.
- **Nothing here changes CoQui** until its study is over.
