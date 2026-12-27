---
version: alpha
name: Armature apps
description: The shared visual system for Armature's working software. Draft 17, 12-26-2026.
colors:
  primary: "#0A7798"
  light:
    ground: "#F7F6F3"
    surface: "#FFFFFF"
    ink: "#1F2125"
    ink-muted: "#5C5E63"
    rule: "#D8D6D0"
    rule-strong: "#BEBDB9"
    control: "#808184"
    accent: "#0A7798"
    accent-hover: "#085F7A"
    accent-ink: "#F7F6F3"
    selected: "#DBE7E8"
    danger: "#B91C1C"
    danger-hover: "#8A1414"
    ok: "#D0F4CC"
    ok-ink: "#224E1E"
    ok-text: "#2D7226"
    warn: "#FFE29A"
    warn-ink: "#6C4210"
    warn-text: "#955300"
    bad: "#9E2225"
    bad-ink: "#FFFFFF"
    bad-text: "#B91C1C"
    neutral: "#EAE8E3"
    neutral-ink: "#3E4046"
    neutral-text: "#5C5E63"
  dark:
    ground: "#1F2125"
    surface: "#27292E"
    ink: "#F7F6F3"
    ink-muted: "#A9A8A4"
    rule: "#3A3C42"
    rule-strong: "#6A6B6E"
    control: "#808185"
    accent: "#68C1E6"
    accent-hover: "#8ED2F0"
    accent-ink: "#1F2125"
    selected: "#293740"
    danger: "#F07F77"
    danger-hover: "#F5A09A"
    ok: "#243C22"
    ok-ink: "#B6E7B0"
    ok-text: "#81CE79"
    warn: "#4F3815"
    warn-ink: "#FADB90"
    warn-text: "#EEBC4A"
    bad: "#F28881"
    bad-ink: "#1F2125"
    bad-text: "#F07F77"
    neutral: "#3A3C42"
    neutral-ink: "#D4D4D8"
    neutral-text: "#A9A8A4"
  graph-light:
    graph-needs: "#851A00"
    graph-objectives: "#498DE5"
    graph-assessment: "#5A2A87"
    graph-learning: "#006C4B"
    graph-structure: "#D5607B"
    graph-outcomes: "#B28500"
    graph-notes: "#808184"
  graph-dark:
    graph-needs: "#DA7134"
    graph-objectives: "#53B1FF"
    graph-assessment: "#9E80BA"
    graph-learning: "#199D78"
    graph-structure: "#FF9CAF"
    graph-outcomes: "#DBBC33"
    graph-notes: "#8E8F92"
  section: "#3E4046"
  section-line: "#6A6B6E"
typography:
  record-title:
    fontFamily: Geist
    fontSize: 24px
    fontWeight: 500
    lineHeight: 30px
    letterSpacing: -0.01em
  heading:
    fontFamily: Geist
    fontSize: 16px
    fontWeight: 500
    lineHeight: 24px
  content:
    fontFamily: Geist
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
  body:
    fontFamily: Geist
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
  body-strong:
    fontFamily: Geist
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
  meta:
    fontFamily: Geist
    fontSize: 13px
    fontWeight: 400
    lineHeight: 18px
  mono:
    fontFamily: Geist Mono
    fontSize: 13px
    fontWeight: 400
    lineHeight: 18px
rounded:
  chip: 4px
  control: 6px
  panel: 8px
spacing:
  1: 4px
  2: 8px
  3: 12px
  4: 16px
  6: 24px
  8: 32px
  12: 48px
motion:
  answer:
    duration: 120ms
    timingFunction: ease-out
components:
  button-primary:
    backgroundColor: "{colors.light.accent}"
    textColor: "{colors.light.accent-ink}"
    typography: "{typography.body-strong}"
    rounded: "{rounded.control}"
    height: 32px
    padding: 12px
  button-primary-hover:
    backgroundColor: "{colors.light.accent-hover}"
    textColor: "{colors.light.accent-ink}"
  button-secondary:
    backgroundColor: "{colors.light.surface}"
    textColor: "{colors.light.ink}"
    typography: "{typography.body-strong}"
    rounded: "{rounded.control}"
    height: 32px
    padding: 12px
  button-secondary-hover:
    backgroundColor: "{colors.light.selected}"
    textColor: "{colors.light.ink}"
  button-quiet:
    textColor: "{colors.light.ink-muted}"
    typography: "{typography.body-strong}"
    rounded: "{rounded.control}"
    height: 32px
    padding: 12px
  button-quiet-hover:
    backgroundColor: "{colors.light.selected}"
    textColor: "{colors.light.ink}"
  button-danger-confirm:
    backgroundColor: "{colors.light.danger}"
    textColor: "{colors.light.accent-ink}"
    typography: "{typography.body-strong}"
    rounded: "{rounded.control}"
    height: 32px
    padding: 12px
  button-danger-confirm-hover:
    backgroundColor: "{colors.light.danger-hover}"
    textColor: "{colors.light.accent-ink}"
  button-danger:
    backgroundColor: "{colors.light.surface}"
    textColor: "{colors.light.danger}"
    typography: "{typography.body-strong}"
    rounded: "{rounded.control}"
    height: 32px
    padding: 12px
  input:
    backgroundColor: "{colors.light.surface}"
    textColor: "{colors.light.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.control}"
    height: 32px
    padding: 12px
  list-row-selected:
    backgroundColor: "{colors.light.selected}"
    textColor: "{colors.light.ink}"
    typography: "{typography.body-strong}"
    rounded: "{rounded.control}"
  chip-ok:
    backgroundColor: "{colors.light.ok}"
    textColor: "{colors.light.ok-ink}"
    rounded: "{rounded.chip}"
  chip-warn:
    backgroundColor: "{colors.light.warn}"
    textColor: "{colors.light.warn-ink}"
    rounded: "{rounded.chip}"
  chip-bad:
    backgroundColor: "{colors.light.bad}"
    textColor: "{colors.light.bad-ink}"
    rounded: "{rounded.chip}"
  chip-neutral:
    backgroundColor: "{colors.light.neutral}"
    textColor: "{colors.light.neutral-ink}"
    rounded: "{rounded.chip}"
---

# DESIGN.md: Armature's apps

## Overview

This file is the shared visual system for Armature's working software: Armature Desktop, the viewer, Quiver, CoQui, and every related tool Amos makes. The website has its own `DESIGN.md` in `armature-site-dev`. The two share colors, typefaces and rules. They differ in size and density, because the site is read once and an app is used for hours.

**How to read it.** Each choice carries one of three marks:

- **[Decided]** Amos approved it, or it is a rule already in force. The source follows.
- **[Proposed]** New here. It fills a gap the brand and the site leave, and it stands only if Amos agrees.
- **[Open n]** Amos's to decide, as the question of that number under Open questions. Some questions stand only there.

**Who it is for.** Instructional designers, learning engineers and reviewers doing careful work with a record open for an hour, not a glance.

**How it should feel.** Structural, candid, accountable: plain, exact and unhurried **[Decided: `BRAND.md`, Personality and Guardrails]**. The person's work is the loudest thing on the screen.

### Principles

1. **Neutral frame, meaningful color.** Graphite and Paper are the frame. Color marks an action, a selection, a status or a kind of information, and is never ornament. **[Proposed, after `BRAND.md`, Core Colors]**
2. **One thing leads.** Each screen has one largest element, and it is the person's content, never the app's name or a tool. **[Decided: Amos, 12-25-2026]**
3. **Structure is information.** A line, a column or a label says something about the design, or it goes. **[Decided: site `DESIGN.md`, principle 3]**
4. **What a person wrote, and what the record knows.** Geist for the first, Geist Mono for the second. **[Decided: `BRAND.md`, Typefaces]**
5. **Flat faces.** No gradients, shadows or glows. **[Decided: brand `README.md`, Look]**
6. **Say it once.** A repeated warning or label becomes one count, with a quiet mark at each place. **[Decided: Amos, 12-25-2026]**

## Colors

There are two palettes, and they are kept apart. The **interface palette** (grounds, ink, accent, status) is for every screen. The **graph palette** (every token named `graph-`) says what kind of record something is. No button, link, focus ring, selection or status uses a `graph-` token. **[Decided: Amos, 12-25-2026]**

### Interface palette

**Themes.** Armature Desktop, the viewer and Quiver have a light and a dark theme, and follow the computer's setting. CoQui is light until it moves to this system. The dark values are as drawn on Quiver's item editor. **[Decided: Amos, 12-25-2026]**

| Token | Use | Status |
|---|---|---|
| `ground` | The window, side panes, lists | Decided (Paper, Graphite) |
| `surface` | The pane where the person works; inputs | Decided on the site |
| `ink` | Text, icons, the mark | Decided (Graphite, Paper) |
| `ink-muted` | Secondary text | Decided on the site |
| `rule` | Hairlines between things | Decided on the site |
| `rule-strong` | Pane dividers, guides that must be seen | Decided on the site |
| `control` | The border of an input or a secondary button | Proposed |
| `accent` | Links, primary buttons, the focus ring | Decided (Amos, 12-25-2026) |
| `selected` | The fill of the selected row | Decided (Amos, 12-24-2026) |
| `danger` | The text of a destructive action; an error message; the fill of a confirming button, with `accent-ink` on it | Proposed |
| `danger-hover` | That button under the pointer, and nothing else | Decided (Amos, 12-26-2026) |
| `ok`, `warn`, `bad`, `neutral`, each with its `-ink` | A filled status, always with its shape and word | Decided (Amos, 12-25-2026) |
| `ok-text`, `warn-text`, `bad-text`, `neutral-text` | A status as text, always with its shape and word. `bad-text` is `danger`; `neutral-text` is `ink-muted` | Decided (Amos, 12-25-2026) |
| `section`, `section-line` | The section cut, in charcoal, and nothing else. The graph hatches in its own colors | Decided (the site; in apps, Amos, 12-24-2026) |

**Why two new tokens.** `rule-strong` is 1.7:1 on Paper and 1.9:1 on white, below the 3:1 that WCAG 2.2 asks of a border that identifies a control, so inputs need a darker one. The status red `#DC2626` is 4.47:1 as text on Paper, just under the 4.5:1 minimum, so error text uses one step darker.

**Contrast, measured** (WCAG 2.2 formula):

| Pair | Light | Dark |
|---|---|---|
| `ink` on `ground` | 14.92 | 14.92 |
| `ink-muted` on `ground` | 6.00 | 6.77 |
| `ink-muted` on `surface` | 6.49 | 6.12 |
| `accent` on `ground` | 4.73 | 7.95 |
| `accent` on `surface` | 5.12 | 7.18 |
| `accent-ink` on `accent` (a button) | 4.73 | 7.95 |
| `ink` on `selected` | 12.75 | 11.33 |
| `ink-muted` on `selected` | 5.13 | 5.15 |
| `accent-ink` on `danger` (a confirming button) | 5.99 | 6.15 |
| `accent-ink` on `danger-hover` | 8.87 | 7.97 |
| `control` on `ground` | 3.60 | 4.14 |
| `control` on `surface` | 3.90 | 3.74 |
| `danger` and `bad-text` on `ground` | 5.99 | 6.15 |
| `ok-text` on `ground` | 5.48 | 8.47 |
| `warn-text` on `ground` | 5.53 | 9.16 |
| `ok-text` on `selected` | 4.68 | 6.44 |
| `warn-text` on `selected` | 4.72 | 6.96 |
| `bad-text` on `selected` | 5.12 | 4.67 |

**`danger-hover`, measured.** It is 9.5 from `danger` in the light theme and 8.1 in the dark (CIEDE2000), about the step the accent takes (8.5 and 5.4). It is close to the red that fills Declined: 5.1 and 5.9, and 4.4 at the least with red-green color blindness. The two do not stand in for each other, since one is a button in a dialog and the other a label with its cross.

**Rules**

- **No accent-colored text on a selected row.** It is 4.05:1 there, below the 4.5:1 minimum. Links and buttons go in the record, not in its row. **[Decided: Amos, 12-25-2026]**
- **Interface colors come first; the graph's palette is built from them.** The order is: neutrals and the accent, then status colors, then an expanded palette for the graph. **[Decided: Amos, 12-24-2026]**
- **A color in the graph is not reserved.** It may appear elsewhere, where its place says what it means. The graph does not limit the choice of an interface color. **[Decided: Amos, 12-24-2026]**
- **Inside the graph,** the palette has its own job: telling many kinds of information apart, for every reader, on its own ground. Those tests apply within the graph only. **[Proposed]**
- **A status always has its shape and its word,** filled or as text: a check (`ok`), an open circle (`warn`), a cross (`bad`), a dash (`neutral`). With red-green color blindness the three text colors are nearly the same (a CIEDE2000 difference of 7 or less in the light theme), so color alone never carries a status. **[Decided: Amos, 12-25-2026]**
- **Never use a pale fill as text.** It is unreadable on Paper. Text uses the `-text` value. **[Proposed]**
- **A status color means the same thing everywhere,** in the graph and out of it. **[Decided: Amos, 12-25-2026]**
- **Until the viewer is changed,** it keeps the hues and grounds in `visual-language.md`. **[Proposed]**
- **Color never carries meaning alone.** A tone has its word; a hue has its glyph and name. **[Decided]**

### Graph palette

**[Decided: Amos, 12-25-2026]** Six colors, one per family of records, and gray for notes and findings. In each pair, the hatched record holds or supplies the solid one.

| Token | Hatched | Solid | Light | Dark |
|---|---|---|---|---|
| `graph-needs` | Evidence | Need | `#851A00` | `#DA7134` |
| `graph-objectives` | (none) | Objective | `#498DE5` | `#53B1FF` |
| `graph-assessment` | Assessment | Item | `#5A2A87` | `#9E80BA` |
| `graph-learning` | Lesson | Activity | `#006C4B` | `#199D78` |
| `graph-structure` | Course | Module | `#D5607B` | `#FF9CAF` |
| `graph-outcomes` | Dataset | Metric | `#B28500` | `#DBBC33` |
| `graph-notes` | (none) | Note, finding (dashed card border) | `#808184` | `#8E8F92` |

- **Where it goes.** The card's edge and its icon. The edge is 9 px, or 6 px when zoomed out; the hatch does not read on the 3 px edge the viewer has now.
- **The hatch.** The family color and the card's own color, 2.6 px each, at the section cut's angle. Its size is fixed on screen, whatever the zoom.
- **Never color alone.** The icon and the type's name are always on the card.
- **Measured, light theme.** The closest two colors differ by 31 (CIEDE2000), and by 18 with red-green color blindness. In the dark theme, 24 and 12.
- **Known near matches.** Dark `graph-outcomes` is close to dark `warn-text` (6), and light `graph-needs` to `bad-text` (11). A status has its own shape and word, and is never an edge.

## Typography

Geist for text and Geist Mono for the record's own values: commits, identifiers, versions. Both are bundled with the app, since Armature Desktop's security policy blocks remote fonts. Red Hat Display exists only as the drawn wordmark and is never typed. **[Decided: `BRAND.md`]**

The families are decided. So are `body`, `body-strong`, `meta` and `mono` below **[Decided: Amos, 12-25-2026]**. The three larger sizes are **[Proposed]**; `content` is the site's `body` step.

| Style | Size / line, weight | Use |
|---|---|---|
| `record-title` | 24 / 30, 500 | The open record's name. One per screen |
| `content` | 18 / 28, 400 | Text a learner will read, such as a stem |
| `heading` | 16 / 24, 500 | A pane's or section's heading |
| `body` | 14 / 20, 400 | Everything else |
| `body-strong` | 14 / 20, 500 | Buttons, the selected row, a label that leads |
| `meta` | 13 / 18, 400 | Secondary lines, usually in `ink-muted` |
| `mono` | 13 / 18, 400 | What the record knows |

- **The learner's words are larger than the app's.** That is what makes the content lead.
- **Three levels in a pane at most:** a title, body and meta. A fourth means the pane is doing too much.
- **Make rank with size and tone before weight.** 500 is the heaviest weight.
- **Sentence case everywhere; no all-capitals labels** outside a drawn node card. **[Decided: site]**
- **Nothing below 13 px** outside a drawing of the graph.
- **Tabular figures** wherever numbers stack. **[Decided: site]**

## Layout

**Spacing** is 4, 8, 12, 16, 24, 32 and 48 px: the site's scale, without its largest steps. 8 inside a group, 16 between groups, 24 between sections, and 24 to 40 around the working pane. **[Decided: Amos, 12-25-2026]**

**Panes.** The person sizes them by dragging the divider, and the app remembers. A pane never opens, closes or moves by itself: the app says why it would help and offers a button. **[Decided in CoQui (D-36, D-49) and Quiver; shared: Amos, 12-25-2026]**

**The app bar** is Graphite in both themes, 48 px tall: the tool's name, the workspace, the views, then actions in `ink-muted`. It is the app's version of the site's Graphite bench. **[Decided: Amos, 12-25-2026]**

### The three pages

Every screen starts from one of these. **[Decided: Amos, 12-25-2026]**

**1. List and record.** Quiver's bank, Desktop's workspaces.

- Left, on `ground`: search, one primary button, the list.
- Center, on `surface`: the open record, starting with its `record-title`.
- Right, on `ground`: what Armature keeps about it, meaning findings, sign-offs, statistics and where it is used.
- *Leads:* the record's title and content.
- *Recedes:* the list's second line, and anything that is as expected.

**2. Editor.** The center pane of a list and record, or a page of its own.

- Text the learner sees is in `content`; fields about it are in `body` below.
- Boxes go around things a person types into, not around groups. Groups are separated by space or a `rule`.
- **One part is open for editing at a time.** It shows its boxes, a 2 px `accent` line on its left, and a Done button. The other parts read as plain text, each with a quiet Edit button. **[Decided: Amos, 12-25-2026]**
- Moving, removing and marking a part correct are offered only while it is open. **[Decided: Amos, 12-25-2026]**
- A menu that is always live, such as an item's status, keeps its border and chevron at rest.
- Tools such as the drafter are buttons that open, never a panel above the content.
- *Leads:* the content being edited.

**3. Review.** CoQui, Quiver's merge review, a merge request.

- One question at a time, in a fixed place, with its answer controls beside it.
- The two sides being compared have equal weight. The app never styles one as the right choice.
- Controls that make or change a judgment are at least 44 px tall. **[Decided in CoQui (D-33); shared: Amos, 12-25-2026]**
- *Leads:* the question.

**The viewer's graph** is its own page type, governed by `visual-language.md`.

**Narrow windows.** Panes fold away in a set order, the reasoning pane first and the list second; the record always stays. Armature Desktop's window can be as small as 640 by 480 px. **[Decided: Amos, 12-25-2026]**

## Elevation & Depth

None. A menu or dialog sits on `surface` with a `rule-strong` border. A dialog also dims the page behind it with Graphite, at 40% in the light theme and 70% in the dark, where the page is Graphite already and 40% hardly shows. **[Decided; the dimming: Amos, 12-26-2026]**

shadcn's default components carry shadows. Remove them in the shared component, once, not per screen.

### The section cut

The one distinctive device, taken from the symbol: a hatched face in `section` with `section-line` strokes at 57.5 degrees. On the site it stands between what the course shows and what Armature keeps. **[Decided: site plan, decision 11]**

In apps, the same face marks the same boundary: a 12 px strip between the working pane and the pane that holds the reasoning. **[Decided: Amos, 12-24-2026, to be tried on one screen first; that screen is Quiver's item editor]**

- One per screen, always between those two things.
- Never a background, a border for something else, or a loading state. The one other hatch is a record type's edge in the graph, in a family color. **[Decided: Amos, 12-25-2026]**
- Never behind text.

## Shapes

- 6 px for controls, 8 px for panels and dialogs, 4 px for chips. **[6 and 8 are Decided on the site; 4 is Proposed]**
- Fully rounded shapes are only for filters a person can turn on and off. **[Decided in CoQui; Proposed as shared]**
- A 1 px line is structure. A 2 px line is state, such as focus. **[Decided in CoQui (D-32); Proposed as shared]**

## Motion

- Color and underline changes take 120 ms, ease-out. **[Decided: site]**
- Nothing moves by itself: no entrances, no pulsing, no animated counts. **[Decided: site, in stricter form here]**
- `prefers-reduced-motion` removes what is left. **[Decided]**

## Voice & Content Strategy

`BRAND.md` (Voice) and `@armature/vocabulary` rule the words. **[Decided]** Four habits from the apps are worth sharing **[Decided: Amos, 12-25-2026; each is already in force in the app named]**:

- **Say where the work is:** on this computer, on the instance, or in its parent. (Quiver)
- **Each action says in a plain sentence what happens and what leaves the computer.** (Quiver)
- **Removing anything says what stays, and why,** before it is confirmed. (Quiver)
- **Nothing changes on the person's behalf.** Offer the change as a button. (CoQui)

Write a type or status as words: "Multiple choice", "In review". Never the code's `MultipleChoice` or `InReview`.

## Components

Built on shadcn/ui with Radix, which CoQui already uses, in the Nova style. shadcn's names map to these tokens, so its components take the look without editing: **[Decided: Amos, 12-25-2026; the Nova style and the mapping are Proposed]**

| shadcn | Here |
|---|---|
| `background` / `foreground` | `ground` / `ink` |
| `card`, `popover` | `surface` |
| `primary` / `primary-foreground` | `accent` / `accent-ink` |
| `secondary`, `muted`, `accent` (hover fill) | `selected` |
| `muted-foreground` | `ink-muted` |
| `border` / `input` | `rule` / `control` |
| `ring` | `accent` |
| `destructive` | `danger` |
| `--radius` | 6 px |

shadcn's `accent` means a hover fill, not this file's accent. Do not map one to the other.

- **Buttons.** 32 px tall. One primary per pane at most, and none is fine. The rest are secondary (`surface`, `control` border) or quiet (text only). A destructive button is `danger` text with a border, never filled, until its confirming step.
  - **Quiet** is in `ink-muted`, as drawn on Quiver's item editor. **[Proposed]**
  - **Under the pointer,** the outlined and quiet kinds take the `selected` fill. **[Decided: Amos, 12-26-2026]** Primary takes `accent-hover`, quiet text goes to `ink`, and pressing adds nothing more. **[Proposed]**
  - **Disabled,** every kind is `rule-strong` text with no fill, and a `rule` border where it had a fill or a border. A disabled primary button does not stay blue. **[Decided: Amos, 12-26-2026]**
  - **A button is secondary unless the code says otherwise,** so that a primary one is always a choice. **[Decided: Amos, 12-26-2026]**
  - **An icon alone** is a 32 px square, quiet unless said otherwise, and its name shows when the pointer rests on it. **[Proposed]**
- **Fields.** Every field has a visible label in `meta` above it, unless the section's heading already names it. A control that can do nothing now, such as "move up" on the first option, is disabled in `rule-strong`. **[Decided: Amos, 12-25-2026]**
- **A box for several lines** grows until its text fits, as it is typed and when the box gets narrower. It never shrinks on its own, since a person may have made it taller. **[Decided: Amos, 12-26-2026]**
  - **Height.** 32 px for one line in `body`, and 40 px in `content`, for words a learner will read. **[Proposed]**
  - **Something wrong** is said in words under the field, in `danger` with the cross, and the border turns `danger`. **[Decided: Amos, 12-26-2026]**
  - **Read only** keeps its text in `ink` and quiets its border to `rule`, so it can still be read. Use it, not disabled, for a value a person needs to see. **[Decided: Amos, 12-26-2026]**
- **Menu.** A choice from a list, 32 px tall, in `body`, with the same border as a field. Its list is on `surface` with a `rule-strong` border and 8 px corners.
  - **A status menu** is filled when closed, since it is on the open record, and its list shows each status as text with its shape. **[Decided: Amos, 12-26-2026]**
  - **The option chosen** has a 2 px `accent` line on its left and `body-strong`. Not a check, because a check means Approved. **[Decided: Amos, 12-26-2026]**
  - **Under the pointer,** a filled menu's border goes to `ink`, and its fill stays the status's. **[Decided: Amos, 12-26-2026]**
- **Focus.** A 2 px `accent` ring, offset, on everything a keyboard reaches.
- **List row.** Two lines: the name in `body`, then `meta`, with the status as colored text, never filled. Selected: the `selected` fill, the name in `body-strong`, and `aria-current`.
  - **Under the pointer** a row turns `surface`, not the `selected` fill a button takes, so that two rows never look selected. **[Decided: Amos, 12-26-2026]**
  - **A long name wraps** and is never cut short. **[Decided: Amos, 12-26-2026]**
  - **Each row is a stop for the Tab key.** Arrow keys are left until a real item bank shows that they are needed. **[Decided: Amos, 12-26-2026]**
- **Checkbox.** Drawn by us over the browser's own, so its border matches a field's in both themes. **[Decided: Amos, 12-26-2026]** 16 px with 4 px corners and a `control` border; `accent` with a check when on. Its label is beside it in `body`, and pressing either one changes it. **[Proposed]**
- **Status chip.** The visual language's tones and words: Approved, Affirmed and Current are `ok`; Draft, In review, Open and Stale are `warn`; Declined is `bad`; the rest are `neutral`. It has two forms: as text in lists and tables, "Approved" included, and filled on the open record. **[Decided: Amos, 12-25-2026]**
- **Something not filled in,** such as a distractor's purpose: quiet words in `ink-muted` with a small dashed square before them, "No stated purpose", and one count with the same square at the section's heading. The empty field itself shows when the part is opened. The square means empty, not wrong: it is never amber, and a real problem says what is wrong in words. **[Decided: Amos, 12-25-2026, who asked for the glyph; the dashed square, 12-26-2026]**
- **Work not yet committed or sent.** Words and a shape in `ink`, never a color: a solid dot and "Not committed yet" for an edit on this computer, an up arrow and "Not sent yet" for a commit that has not left it. It shows on the record's row and in the line that says where the work is. **[Decided: Amos, 12-25-2026]**
- **Notice.** One sentence and at most one action, on `ground` with a `rule` border. Color only for a problem.
  - **A problem** has a `danger` border and the cross in `danger`. Its sentence stays in `ink`. **[Decided: Amos, 12-26-2026]**
- **Dialog.** Focus moves in, Escape closes it, and focus returns where it was. Use Radix's; do not hand-build.
  - **Only a button or Escape closes it.** Pressing the dimmed page does nothing, so typed text is not lost by a slip. **[Decided: Amos, 12-26-2026]**
  - **Up to 480 px wide,** with its buttons at the lower right, the action last. **[Proposed]**
  - **Removing something has its own dialog.** It says what goes and what stays, starts on Cancel, and has the one filled `danger` button. **[Decided: Amos, 12-26-2026]**
- **Icons.** Lucide, 16 px, in `ink` or `ink-muted`, beside a word unless the meaning is universal. An icon alone has an accessible name.
- **Record glyphs** come from the viewer's set, so a record looks the same everywhere.

### One system for every tool

**[Decided for now: Amos, 12-25-2026]** Armature and every related tool Amos makes use this design system: the same typefaces, grounds, accent, status colors, spacing and components. A tool keeps its name, its mark, and components only it needs. A component that a second tool needs moves into the shared set.

- **Quiver** uses the accent `#0A7798`, not a color of its own.
- **CoQui** is not there yet. Its paper grounds, IBM Plex and Source Serif, two accents and rule against success green (D-28) were settled on their own terms. They stand until CoQui is moved over, after its study, as its own piece of work. **[Decided: Amos, 12-25-2026]**
- **Tools made by other people** are not covered by this decision.

## Do's and Don'ts

**When it feels like too much**, take these out in order: boxes around groups, chips for expected states, repeated warnings, then secondary buttons that could be a menu.

**When it feels like too little**, do not decorate. Make the leading element larger, then make everything else quieter.

- **Do** cover the name and ask whether you could still tell it is Armature.
- **Do** check each screen with real records, long names, nothing in the list, and an error showing.
- **Don't** use color for decoration.
- **Don't** put a card inside a card.
- **Don't** add a color, size or radius on a screen. Add it here or use what is here.
- **Don't** use sparkles, gradients or a special color for what an AI drafted. It gets its author's name and the same review as anyone's. **[Decided: `BRAND.md`]**
- **Don't** recolor, fill, rotate or crop the mark. **[Decided: `BRAND.md`]**

## Open questions

None now. Questions 1 to 9 are settled and under Decisions. The next is number 10. Choices marked [Proposed] still wait for Amos.

## Decisions

| Date | Decision | Why |
|---|---|---|
| 12-24-2026 | Tools share structure, behavior and status meanings; a plugin keeps its own type, grounds and accent. **Replaced 12-25-2026** | Plugins keep their own marks, and CoQui's settled design is untouched |
| 12-24-2026 | A selected row is a pale tint of the accent | One interface color for action and selection |
| 12-24-2026 | Interface colors are chosen first, and the graph gets an expanded palette built from them. A graph color is not reserved | The graph needs many colors to tell kinds of information apart, so it is the wrong place to start. Replaces the "avoid blues" and reserved-hue rules in `BRAND.md` and the site's `DESIGN.md` |
| 12-24-2026 | The section cut marks the edge of the reasoning pane, tried on one screen first | It is the most recognizable thing Armature owns, and the easiest to overuse |
| 12-25-2026 | The accent is `#0A7798`, replacing `#2F5359` | Amos ruled out the earlier teals and a rust as too close to the status colors, and proposed `#148A96`. This is the nearest color found that is readable as small text (4.73:1) and stays clear of every status color (a CIEDE2000 difference of 27 or more; the earlier teals had 14 and 15) |
| 12-25-2026 | Status colors are retuned, Declined is a solid red, and every status has a small shape | The earlier green and red were the same color with red-green color blindness, and the amber and red text looked nearly alike to anyone |
| 12-25-2026 | A status is text in lists and tables, "Approved" included, and filled on the open record | A column of filled labels competes with the names; one beside a title is easy to spot. This narrows the chip rule in `visual-language.md` |
| 12-25-2026 | The graph has its own palette: six family colors, with one of each pair hatched | Eleven colors were too many to learn, four were too faint, and some were nearly the same. The hatch survives color blindness and a black-and-white print. Replaces the hue table in `visual-language.md` once the viewer is changed |
| 12-25-2026 | For now, Armature and every related tool use this one system, accent included | Replaces the 12-24 decision that a plugin keeps its own type, grounds and accent. One set of components serves every tool, and the tools look like a family |
| 12-25-2026 | CoQui moves to this system after its study, not before | Participants should all see the same interface |
| 12-25-2026 | This system lives in its own private repository, `armature-ui` | Armature's repository keeps interface patterns out, and one home stops each tool from drifting into its own copy |
| 12-25-2026 | Work not yet committed or sent is marked with words and a shape, not amber | Amber already means Draft or In review, and one color should not mean two things |
| 12-25-2026 | Desktop, the viewer and Quiver get a dark theme now; CoQui when it moves over | Desktop and the viewer already follow the computer's setting, and Quiver has dark values it never uses |
| 12-25-2026 | In an editor, one option is open at a time and the rest read as plain text | Quiver's item editor showed about a dozen boxes at once. This is calmer and reads like the item a learner sees, at the cost of one more click |
| 12-25-2026 | The dark theme is used as drawn, with `#68C1E6` as its accent | Seen on Quiver's whole item editor. The light accent is too dim to read on Graphite |
| 12-25-2026 | Every part of an item opens the way an option does, the stem included, and the move and remove buttons show only on the open part | One habit to learn, and the item reads as a learner sees it |
| 12-25-2026 | Unfinished work is marked with a dot or an arrow, and its words | Easier to spot in a list than words alone |
| 12-25-2026 | The app's ordinary text is 14 px, with 13 px for details | Close to most desktop software, and fits more on screen |
| 12-25-2026 | The app bar is Graphite in both themes | It ties the tools to the website |
| 12-25-2026 | Something not filled in is marked with quiet words and a glyph, not a dashed button on every gap | A button on each gap put several on one screen. Amos added the glyph so that the words are not missed |
| 12-25-2026 | In a narrow window the reasoning folds first, then the list | A person can still move between records |
| 12-25-2026 | The shared components are built on shadcn/ui with Radix | CoQui uses it now. Menus, dialogs and keyboard behavior come tested, and the code is ours to change. It replaces the handwritten components in Quiver and Desktop |
| 12-25-2026 | Tools install the shared code from this repository, which becomes public once it holds code | Armature is public, so nobody else could build it if its screens needed a private repository. The documents are checked for anything private first |
| 12-25-2026 | The smaller proposals are accepted together: one thing leads, three page types, one count for a repeated warning, the open part's line and Done button, the spacing steps, panes that never move by themselves, visible labels, no accent text on a selected row, one meaning for a status color, 44 px for judgment controls, and the four habits of wording | They describe what the drawings already show |
| 12-26-2026 | A disabled button loses its fill, a primary one included | A faded blue would still draw the eye. The cost is that a disabled primary button looks like any other |
| 12-26-2026 | Under the pointer, outlined and quiet buttons take the selected row's tint | It needs no new color. The cost is that hover and selection look alike |
| 12-26-2026 | A button is secondary unless the code says otherwise | A pane has one primary button at most, so it should be a deliberate choice |
| 12-26-2026 | The components use our names for the kinds of button, not shadcn's | shadcn's `secondary` is filled and ours is outlined. A shadcn component copied in later has its button names changed by hand |
| 12-26-2026 | The package ships its source, as Armature's client does | Nothing to build or keep in step. A Next.js tool adds one line to its configuration |
| 12-26-2026 | The option chosen in a menu has the accent line and heavier text, not a check | A check already means Approved, so a chosen "Draft" would look approved. The cost is that a line is less familiar |
| 12-26-2026 | A status menu is filled when closed and lists its statuses as text. Under the pointer only its border changes | It follows the rule for the open record and for lists, and the status's color never shifts |
| 12-26-2026 | An error is a `danger` border and a sentence with the cross | It does not depend on color. The cross is the one Declined has |
| 12-26-2026 | Read only is its own state, apart from disabled | Disabled text is too faint to read comfortably |
| 12-26-2026 | A list row under the pointer turns `surface`, not the selected tint | Two rows would look selected at once. The cost is a faint hover in the dark theme. Buttons keep the tint |
| 12-26-2026 | A long name in a list wraps and is never cut short | Item names often differ only at the end. The cost is rows of different heights |
| 12-26-2026 | Every list row is a stop for the Tab key, with no arrow keys for now | Simple and predictable, but slow in a long list. To be looked at again in step 4 of the plan, with a real item bank |
| 12-26-2026 | The checkbox is drawn by us over the browser's own | Its border matches a field's in both themes, and the keyboard and forms work as usual |
| 12-26-2026 | The mark for something not filled in is the dashed square | Amos asked for a mark on 12-25 and has now seen this one in place |
| 12-26-2026 | The confirming button's color under the pointer is `#8A1414`, and `#F5A09A` in the dark theme | About the step the accent takes, with easy contrast. It is close to Declined's red, but a button in a dialog is not mistaken for a label with a cross |
| 12-26-2026 | Pressing the page behind a dialog does not close it | A slip cannot lose typed text. The cost is that some people expect it to work |
| 12-26-2026 | Removing something has its own dialog, which has to say what goes and what stays, and starts on Cancel | The rule in Voice is kept by the code, and a stray Enter removes nothing |
| 12-26-2026 | The page behind a dialog dims by 40% in the light theme and 70% in the dark | The dimming color is the dark theme's own background, so 40% hardly shows there |
| 12-26-2026 | A problem notice has a red border and the cross, and its sentence stays in `ink` | A notice can be longer than a field's error, and is easier to read this way |
| 12-26-2026 | A box for several lines grows with its text, and does not shrink again by itself | In Quiver, a one-line option box hid the start of a longer option. The cost is some empty space after text is deleted |

## Sources

- `armature-site-dev`: `DESIGN.md`, `docs/plan.md`, `docs/decisions-log.md`, `brand/README.md` and `brand/1-guidelines/BRAND.md` (11-09-2026, which still calls the core colors "proposed"; the brand `README.md` and the branding conversation record them as chosen).
- `armature`: `docs/visual-language.md`, `app/app/globals.css`, `desktop/src/index.css`.
- `coqui`: `design/system/DECISIONS-TRIAGE.md`, `design/features/content-review/DECISIONS.md`, `app/coqui-theme.css`.
- `quiver`: `CLAUDE.md` (The interface), `src/index.css`, `src/app/`.
