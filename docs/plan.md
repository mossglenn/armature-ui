# Plan

What this repository will hold, in what order, and how each tool moves to it. The design itself is `DESIGN.md`. Its decisions are recorded there and not repeated here.

The order and the contents of the steps are **proposed**, except where they say decided or done. Written and last changed 12-26-2026. What happened in each session is in `.claude/history/`.

## Where each tool stands

Read from each repository in December 2026.

| Tool | Built with | To move over |
|---|---|---|
| Armature Desktop | Tauri 2, Vite 8, React 19, Tailwind 4, shadcn-style components | Take the shared colors and components |
| Quiver | The same, with its own copy of Desktop's components | Has the shared colors and type on every screen, and its item list and editor use the shared components (12-26-2026). Its other screens still use its own copy |
| The viewer | Next.js 16, React 19, Tailwind 4, React Flow | Take the colors, then the graph palette |
| CoQui | Next.js 16, React 19, Tailwind 4, shadcn/ui on Radix | After its study (decided 12-25-2026). A redesign, not a color change |

All four use React 19 and Tailwind 4, so one set of components can serve them.

## Steps

| Step | State |
|---|---|
| 1. Settle the design | Done 12-25-2026 |
| 2. The values as code | Done 12-25-2026 (PR #3) |
| 3. The first components | Done 12-26-2026. Amos tried them in Safari; a screen reader has not been tried |
| 4. One real screen: Quiver's item editor | Built 12-26-2026 (Quiver PRs #55 and #56). Arrow keys in the item list still to settle |
| 5. The rest of Quiver, and Armature Desktop | **Next** |
| 6. The viewer's graph | After 3; does not wait for 4 or 5 |
| 7. CoQui | After its study (decided) |

### 1. Settle the design

The questions that shape every tool are answered, in `DESIGN.md`, Decisions. About a dozen small choices there are still marked [Proposed]. None holds up step 3. The approved screens are pictured in `docs/drawings/`.

### 2. The values as code

`css/tokens.css` is written from `DESIGN.md`, and `css/theme.css` gives shadcn's names those values. The tests fail when the two disagree, when a contrast `DESIGN.md` states is untrue, or when text is hard to read in either theme.

Tried in a throwaway copy of Quiver, in both themes: panes, text, borders, links and selected rows took the look at once. Two things did not. Its status labels have their colors written into Quiver's own code, and Geist was not loaded.

### 3. The first components

On shadcn/ui with Radix (decided). Eight to begin with, chosen because the item editor needs them:

| Component | What it has to do |
|---|---|
| Button | Primary, secondary, quiet and destructive; an icon alone, with a name for screen readers |
| Field | A visible label, one line or several, a message when something is wrong |
| Menu | A choice from a list, and the item's status, which shows its color and shape |
| Checkbox | A box with its label, both of which can be pressed (added 12-26-2026) |
| List row | The name, then a quiet second line with the status as text; selected; not committed yet |
| Status | Filled and as text, always with its shape and word; the marks for not committed, not sent and not filled in |
| Notice | One sentence and at most one action |
| Dialog | Takes the focus, closes with Escape, and says what stays when something is removed |

Also in this step, and built with the button: Geist and Geist Mono shipped with the package (`css/fonts.css`), and a `cn` helper that knows our text sizes, since `tailwind-merge` otherwise drops one when a color follows it.

**The button comes first, alone,** because the rest copy its patterns. The first two are decided (Amos, 12-26-2026):

- **Our names for the kinds** (`primary`, `secondary`, `quiet`, `destructive`), not shadcn's (`default`, `outline`, `ghost`). shadcn's `secondary` is a filled button and ours is an outlined one. The cost: a shadcn component copied in later has its button names changed by hand, and TypeScript points to each one.
- **The package ships its source,** as Armature's client does for CoQui and Quiver. A Next.js tool lists it in `transpilePackages`.
- **The filled destructive button,** for a confirming step, came with the dialog, its only use.

**The checkbox was added to the first seven** (decided: Amos, 12-26-2026), because Quiver's editor has one, "This is the correct answer". It is built with the status and the list row.

**Done when** each has a page showing every state in both themes, passes an accessibility check in CI, works by keyboard, and Amos has looked at them. No tool uses them before that.

**Shown in Storybook** (decided: Amos, 12-25-2026), as CoQui does. Each component has a story for each state, with a switch between the light and dark themes. As built, to match CoQui: Storybook 10 (11 is out; both move together), here on Vite since this repository has no Next.js; its accessibility check; and its Vitest add-on, which runs every story in CI in Chromium, Firefox and WebKit, in both themes, and fails on an accessibility problem. CoQui's stories can then move over with it in step 7.

### 4. One real screen

Quiver's item editor, rebuilt from those components to match `docs/drawings/`. What it shows to be wrong is corrected here first, then in Quiver. It also settles whether the item list needs arrow keys, with a real bank (`DESIGN.md`, Decisions, 12-26-2026). This is the first change to a tool, so it goes through Quiver's own repository, branch and checks.

As built, in two parts: the look on every screen at once, then the item list and editor. Using the package in a real tool showed three things to be wrong, all corrected here:

- Quiver could not type-check the package (PR #11).
- A menu could not offer a choice of none, which an item with no Bloom's level needs (PR #12).
- A one-line box hid the start of a longer option, so a box now grows with its text (PR #13).

Left over: the drafter's form and the learner preview keep their old layout, and three panes are cramped in a narrow window, where `DESIGN.md` says they fold away. Both belong to step 5.

### 5. The rest of Quiver, and Armature Desktop

Their own copies of the basic components are deleted as each screen moves. Before Armature Desktop can use the package, this repository has to be public (below).

### 6. The viewer's graph

The six colors, and a card edge of 9 px in place of 3 so that the hatch can be read. `docs/visual-language.md` in the Armature repository changes at the same time, since it still describes the eleven colors.

### 7. CoQui

After its study. A redesign, since it has its own typefaces, backgrounds and two accents. Its blind review and its claims are behavior and do not change.

## How the tools get the shared code

Decided 12-25-2026:

- **As a package,** installed from this repository at a fixed commit, as Quiver already installs Armature's client. Copies are how Desktop and Quiver came to hold two sets.
- **This repository is public,** since 12-26-2026, because Armature is public and nobody else could build its screens otherwise. Before that:
  - every document, drawing and pull request was read, and the history searched, for anything private, and nothing had to be removed;
  - the license is MIT, the same as Armature's (decided: Amos);
  - the mentions of CoQui's study and the working notes for Claude stay as they are (decided: Amos). Armature's own public repository has both.

## Work this makes in other repositories

Noted here so it is not lost. Each is that repository's own change.

- `armature`: the viewer's `app/app/globals.css` sets Arial on `body` outside any layer, which overrides Geist. A bug today, whatever this repository does.
- `armature`: `docs/visual-language.md`, with step 6.
- `armature-site-dev`: its `DESIGN.md`, `CLAUDE.md` and copy of `BRAND.md` still carry the old teal accent and the rules against blue and against using the graph's colors elsewhere.
- `armature-practice`: its lists of the Armature repositories do not name this one.
