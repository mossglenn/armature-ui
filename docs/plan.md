# Plan

What this repository will hold, in what order, and how each tool moves to it. The design itself is `DESIGN.md`. Its decisions are recorded there and not repeated here.

Everything below is **proposed** except where it says decided. Written 12-25-2026.

## Where each tool stands

Read from each repository in December 2026.

| Tool | Built with | To move over |
|---|---|---|
| Armature Desktop | Tauri 2, Vite 8, React 19, Tailwind 4, shadcn-style components | Take the shared colors and components |
| Quiver | The same, with its own copy of Desktop's components | Take the shared colors and components. Its item editor is the first screen to rebuild |
| The viewer | Next.js 16, React 19, Tailwind 4, React Flow | Take the colors, then the graph palette |
| CoQui | Next.js 16, React 19, Tailwind 4, shadcn/ui on Radix | After its study (decided 12-25-2026). A redesign, not a color change |

All four use React 19 and Tailwind 4, so one set of components can serve them.

## Steps

1. **Settle the design.** The open questions are answered (12-25-2026). The proposed choices in `DESIGN.md` remain.
2. **The values as code.** One CSS file with the light and dark values, written from `DESIGN.md` so the two cannot disagree, and a check that fails when they do.
3. **The first components.** Button, field, select, list row, status, notice and dialog, on shadcn/ui with Radix. Each is shown on its own page, in both themes, with an accessibility check.
4. **One real screen.** Quiver's item editor, built from those components. What it shows to be wrong is corrected here first.
5. **Armature Desktop and the rest of Quiver.**
6. **The viewer's graph,** with the six colors and the hatch. `docs/visual-language.md` in the Armature repository changes at the same time, since it still describes the eleven colors.
7. **CoQui,** after its study.

## Still to decide

- **How a tool takes these files.** (a) As a package installed from this repository at a fixed commit, as Quiver already installs Armature's client. (b) As copied source, the way shadcn/ui works. *Recommended: a,* since copies are how Desktop and Quiver came to hold two sets. It needs one check first: this repository is private, so a public repository's CI could not install from it without a key. Armature Desktop and the viewer are in a public one.
- **Whether this repository becomes public.** That would remove the key. Private for now (Amos, 12-25-2026).

## Work this makes in other repositories

Noted here so it is not lost. Each is that repository's own change.

- `armature`: the viewer's `app/app/globals.css` sets Arial on `body` outside any layer, which overrides Geist. A bug today, whatever this repository does.
- `armature`: `docs/visual-language.md`, with step 6.
- `armature-site-dev`: its `DESIGN.md`, `CLAUDE.md` and copy of `BRAND.md` still carry the old teal accent and the rules against blue and against using the graph's colors elsewhere.
- `armature-practice`: its lists of the Armature repositories do not name this one.
