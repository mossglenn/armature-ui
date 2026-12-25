# armature-ui

The shared design system for Armature and the tools built with it: Armature Desktop, the viewer, Quiver, CoQui, and every related tool Amos makes. Private.

**State:** documentation only. The colors and type as code, and the shared components, come next (`docs/plan.md`). No tool uses this repository yet.

| Path | What it is |
|---|---|
| `DESIGN.md` | The system itself: colors, type, layout, components, the graph's palette, the decisions made and the questions still open. Its opening block holds the values in a form tools can read |
| `docs/plan.md` | What is built in what order, and what each tool needs to move over |
| `CLAUDE.md` | How Claude works in this repository |

## Reading `DESIGN.md`

Each choice is marked **[Decided]**, **[Proposed]** or **[Open n]**. Only what is decided is settled. A proposed choice stands only if Amos agrees.

## Checking it

```sh
npx -y @google/design.md@latest lint DESIGN.md
```

It should report no errors. Its warnings are about colors that no component in the opening block uses yet.

## What does not belong here

- **The website's design.** It has its own `DESIGN.md` in `armature-site-dev`, and shares this one's colors and typefaces.
- **The brand.** Strategy, voice and logo files are the brand guidelines'.
- **A component only one tool needs.** It stays in that tool until a second one needs it.
