# armature-ui

The shared design system for Armature and every related tool Amos makes: how they look, the colors and type as code, and the components.

## Where this repo's instructions live

- **Shared rules** for every Armature repo: imported at the end of this section, from `armature-practice` (private).
- **Issues:** the `github-issues` skill, one personal link in `~/.claude/skills/` made by `armature-practice/scripts/link-skill.sh`.
- **State and log:** `.claude/SESSION.md` and `.claude/history/`, a file per session, made at the first session's close and kept as the shared rules' Sessions section says; the close is `armature-practice/claude/update-session.md`.
- **Tooling facts** about this Mac, `git`, `gh`, auto mode and Claude Code: `armature-practice/claude/tooling.md`, read before scripting `git`, `gh` or shell work.
- **If `~/Dev/armature-practice` is missing** on this machine, the imports and the close load nothing and say nothing: say so before any work.
- **This repo's own facts:** the rest of this file. Where it disagrees with the shared rules, this file wins here and the disagreement goes to Amos.

@~/Dev/armature-practice/claude/practice.md

## The repo

`mossglenn/armature-ui` on GitHub, under the MIT license. It is public, so nothing private goes into a file, a commit message or a pull request. It calls no hub. The design and its decisions are `DESIGN.md`; the order of work is `docs/plan.md`. Read `DESIGN.md` at the start of any session that changes how something looks.

## Repository map

- `DESIGN.md`: the system. The opening block is the values, in the format of `google-labs-code/design.md`; the prose says how to use them, what is decided and what is open.
- `css/tokens.css`: the values as CSS variables, `--armature-*`. Generated and committed: never edited by hand.
- `css/theme.css`: written by hand. shadcn's names on our values, Tailwind's utilities, the `dark:` rule and the base styles. Its opening comment has the reasons.
- `css/fonts.css`, `fonts/`: Geist and Geist Mono, bundled, with their license.
- `src/`: the components, exported from `index.ts` and shipped as source. Each has its `.stories.tsx` beside it, which is its documentation and its test. `cn.ts` joins class names and knows our sizes.
- `.storybook/`: Storybook, with a light and dark switch. `storybook.lock` is Storybook's own: never edited.
- `vitest.config.ts`: runs every story as a test, in each theme.
- `scripts/build-tokens.mjs`: writes `tokens.css` from `DESIGN.md`'s opening block; `--check` for CI.
- `test/tokens.test.mjs`: the two agree, the contrast `DESIGN.md` states is true, text is readable in both themes, every token is in the theme, Tailwind compiles it.
- `test/cn.test.mjs`: `cn` knows every size and corner in `theme.css`.
- `.github/workflows/ci.yml`: CI.
- `docs/plan.md`: the steps, where each tool stands, and the work this makes elsewhere.
- `docs/drawings/`: the approved screens as pictures; its `README.md` says what each shows.
- `README.md`: what the repository is, for a person arriving.
- `LICENSE`: MIT, the same as Armature's. The fonts have their own.

## Build and test

- pnpm 10.28.0, Node 22 or later (24 in CI). No formatter is configured: never run one.
- `pnpm build` writes `css/tokens.css`; run it after any change to `DESIGN.md`'s opening block and commit the result with the change. `pnpm check:build` fails when it is stale. `pnpm test` runs the tests.
- `pnpm storybook` shows the components at `localhost:6006`. `pnpm typecheck` checks the types, as strictly as the strictest tool does: a tool type-checks our source with its own settings, so a looser setting here would let a fault through to it. For the same reason, one file in `src/` imports another without `.ts` or `.tsx`.
- `pnpm test:stories` runs every story in a browser, in both themes, and fails on an accessibility problem. It needs `pnpm exec playwright install chromium` once, or `BROWSER_CHANNEL=chrome` to use the computer's own Chrome. `TEST_BROWSER=webkit` or `TEST_BROWSER=firefox` runs it in that one, once installed the same way.
- `npx -y @google/design.md@latest lint DESIGN.md` reports no errors. Warnings about unused colors are expected.

## CI

`.github/workflows/ci.yml`, on pull requests and pushes to `main`: `check` runs the drift check, the types and the tests; `stories` runs every story in both themes, once each in Chromium, Firefox and WebKit, the last on macOS. WebKit is Safari's engine, but not Safari. Its runs on `main`: `gh run list --workflow ci.yml --branch main`.

## Branches and commits

- Branches: `docs/<topic>`, `feat/<topic>`, `fix/<topic>`, `chore/<topic>`.
- Commit scopes: `design` for `DESIGN.md`, `tokens` for `css/` and its script, `components` for `src/` and Storybook. `docs`, `ci` and `chore` otherwise take none, except the session close's `docs(.claude)`.

## Documents that follow a change

- A value or a rule: `DESIGN.md`, in its opening block and its prose alike, with the draft number raised, and `css/tokens.css` by `pnpm build`. A new token also goes into `css/theme.css`; a test fails until it does.
- A decision by Amos: a dated row in `DESIGN.md`, Decisions. The question it settles leaves Open questions, and its number is not used again.
- A component added or changed: its story, for every state it has, and `DESIGN.md`, Components, when it settles something that file leaves open.
- A step finished, or a tool moved over: `docs/plan.md`, and `README.md`'s State.

## Sessions

Nothing added.

## What not to do

- **Never mark a choice [Decided] without Amos's word.** A choice Claude makes is [Proposed].
- **Never use a `graph-` color** for a button, link, focus ring, selection or status. The two palettes are kept apart (Amos, 12-25-2026).
- **Never change a color without measuring it again:** contrast against each background it sits on, and its difference from the status colors, with red-green color blindness simulated too.
- **Nothing here changes CoQui** until its study is over.
