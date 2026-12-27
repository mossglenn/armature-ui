# armature-ui

The shared design system for Armature and the tools built with it: Armature Desktop, the viewer, Quiver, CoQui, and every related tool Amos makes.

**State:** the design, and its colors, type and corners as code. The first eight components are built. Quiver is the first tool to use them: its colors and type on every screen, and the components in its item list and editor. The rest of Quiver and Armature Desktop come next (`docs/plan.md`).

| Path | What it is |
|---|---|
| `DESIGN.md` | The system itself: colors, type, layout, components, the graph's palette, the decisions made and the questions still open. Its opening block holds the values in a form tools can read |
| `css/theme.css` | What a tool with Tailwind 4 and shadcn/ui imports |
| `css/tokens.css` | The values alone, as CSS variables. Written from `DESIGN.md` by a script |
| `css/fonts.css` | Geist and Geist Mono, bundled |
| `src/` | The components. `pnpm storybook` shows each one in every state |
| `docs/plan.md` | What is built in what order, and what each tool needs to move over |
| `docs/drawings/` | The approved screens, as pictures |
| `CLAUDE.md` | How Claude works in this repository |

## Reading `DESIGN.md`

Each choice is marked **[Decided]**, **[Proposed]** or **[Open n]**. Only what is decided is settled. A proposed choice stands only if Amos agrees.

## Using it in a tool

```css
@import 'tailwindcss';
@import '@armature/ui/theme.css';
@import '@armature/ui/fonts.css';
```

```tsx
import { Button } from '@armature/ui';
```

Its opening comment says what it adds. The theme follows the computer's setting; a `light` or `dark` class on any element settles it for what is inside. A tool that loads Geist another way leaves out `fonts.css`. The components are shipped as source, so a Next.js tool lists `@armature/ui` in `transpilePackages`.

## Changing a value

1. Change it in `DESIGN.md`'s opening block, and in the text wherever it is stated.
2. `pnpm build` rewrites `css/tokens.css`.
3. `pnpm test` checks that the two agree, that the contrast `DESIGN.md` states is true, and that text stays readable in both themes.

`npx -y @google/design.md@latest lint DESIGN.md` checks the format. It should report no errors. Its warnings are about colors that no component in the opening block uses yet.

## What does not belong here

- **The website's design.** It has its own `DESIGN.md` in `armature-site-dev`, and shares this one's colors and typefaces.
- **The brand.** Strategy, voice and logo files are the brand guidelines'.
- **A component only one tool needs.** It stays in that tool until a second one needs it.

## License

MIT, in `LICENSE`, the same as Armature. It covers the code, the documents and the drawings. The Geist fonts in `fonts/` are not ours: they are under the SIL Open Font License, in `fonts/LICENSE.txt`.
