# Tailkits UI: free elements

48 elements with 153 examples: the small parts the [sections](../README.md) are made of,
for Tailwind CSS v4 and shadcn/ui, in light and dark. See them live, and press them, at
[tailkits.com/elements](https://tailkits.com/elements/).

| Folder | What is in it |
|---|---|
| [`html/`](html) | every example as plain HTML: `html/<element>/<example>.html` |
| [`react/`](react) | the 48 components, one file each: the files `npx shadcn add` installs |
| [`examples/`](examples) | the same examples in React: how a component's parts are used |

## Use the HTML

1. Copy `css/tailkits-v2.css` and the fonts into your project, as the
   [main README](../README.md#use-the-html) shows, and import the file after Tailwind.
2. Give `<body>` the classes `bg-background font-sans text-foreground`. Dark mode follows the
   `dark` class on `<html>`.
3. Paste an example.

An element that does something when pressed (14 of the 48 have such an example) has one small
script at the end of its markup, with no library behind it: keep it with the element. An `id`
in an example is there for a label, a tab or a popover: give each copy on a page ids of its own.

## Use the React components

```bash
npx shadcn@latest add https://tailkits.com/r/button.json
```

The name in the address is the name of the file in [`react/`](react). The command writes
`components/tailkits/ui/button.tsx` and the theme variables it reads. No account.

To copy by hand, put the file from `react/` in `components/tailkits/ui/`. It imports React and
`cn` only. A shadcn/ui project has `cn` in `lib/utils.ts`; without one, install `clsx` and
`tailwind-merge` and write it:

```ts
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

It also needs `css/tailkits-v2.css` and the fonts, as the HTML does. An example may use other
elements and icons from `lucide-react`: its imports name them.

## Actions

What a person presses: buttons, chips, tabs and the controls that sit in a row.

<table>
<tr>
<td width="33%" valign="top">
<a href="https://tailkits.com/elements/button/"><img src="../.github/previews/elements/button.webp" width="250" alt="Button"></a>
<br><b>Button</b>
<br>Primary, secondary, quiet, link and danger, in two sizes, with an icon, as a square, loading or switched off, and joined under one outline.
<br><a href="html/button">HTML</a> · <a href="react/button.tsx">React</a> · <a href="examples/button">Examples</a> · <a href="https://tailkits.com/elements/button/">Live</a>
</td>
<td width="33%" valign="top">
<a href="https://tailkits.com/elements/chip/"><img src="../.github/previews/elements/chip.webp" width="250" alt="Chip"></a>
<br><b>Chip</b>
<br>A pill that can be pressed: filters with a count and tags, pressed in ink.
<br><a href="html/chip">HTML</a> · <a href="react/chip.tsx">React</a> · <a href="examples/chip">Examples</a> · <a href="https://tailkits.com/elements/chip/">Live</a>
</td>
<td width="33%" valign="top">
<a href="https://tailkits.com/elements/tabs/"><img src="../.github/previews/elements/tabs.webp" width="250" alt="Tabs"></a>
<br><b>Tabs</b>
<br>A tray with the chosen tab raised, with corners or round, moved with the arrow keys.
<br><a href="html/tabs">HTML</a> · <a href="react/tabs.tsx">React</a> · <a href="examples/tabs">Examples</a> · <a href="https://tailkits.com/elements/tabs/">Live</a>
</td>
</tr>
<tr>
<td width="33%" valign="top">
<a href="https://tailkits.com/elements/toggle-group/"><img src="../.github/previews/elements/toggle-group.webp" width="250" alt="Toggle Group"></a>
<br><b>Toggle Group</b>
<br>A toolbar of quiet buttons, one toggle, a pick-one row, and buttons that share one outline.
<br><a href="html/toggle-group">HTML</a> · <a href="react/toggle-group.tsx">React</a> · <a href="examples/toggle-group">Examples</a> · <a href="https://tailkits.com/elements/toggle-group/">Live</a>
</td>
<td width="33%" valign="top">
<a href="https://tailkits.com/elements/pagination/"><img src="../.github/previews/elements/pagination.webp" width="250" alt="Pagination"></a>
<br><b>Pagination</b>
<br>Numbered pages with the current one in ink, two round buttons around a count, and a row under a table.
<br><a href="html/pagination">HTML</a> · <a href="react/pagination.tsx">React</a> · <a href="examples/pagination">Examples</a> · <a href="https://tailkits.com/elements/pagination/">Live</a>
</td>
<td width="33%"></td>
</tr>
</table>

## Forms

The same 40px box for every field, with more inside it or under it.

<table>
<tr>
<td width="33%" valign="top">
<a href="https://tailkits.com/elements/field/"><img src="../.github/previews/elements/field.webp" width="250" alt="Field"></a>
<br><b>Field</b>
<br>A label, the control, a line of help and the error under it: what every field is built from.
<br><a href="html/field">HTML</a> · <a href="react/field.tsx">React</a> · <a href="examples/field">Examples</a> · <a href="https://tailkits.com/elements/field/">Live</a>
</td>
<td width="33%" valign="top">
<a href="https://tailkits.com/elements/input/"><img src="../.github/previews/elements/input.webp" width="250" alt="Input"></a>
<br><b>Input</b>
<br>The 40px text field: with a note, with an icon and a key, in focus, invalid and switched off.
<br><a href="html/input">HTML</a> · <a href="react/input.tsx">React</a> · <a href="examples/input">Examples</a> · <a href="https://tailkits.com/elements/input/">Live</a>
</td>
<td width="33%" valign="top">
<a href="https://tailkits.com/elements/textarea/"><img src="../.github/previews/elements/textarea.webp" width="250" alt="Textarea"></a>
<br><b>Textarea</b>
<br>A text field that starts at 80px and grows downward with what is typed.
<br><a href="html/textarea">HTML</a> · <a href="react/textarea.tsx">React</a> · <a href="examples/textarea">Examples</a> · <a href="https://tailkits.com/elements/textarea/">Live</a>
</td>
</tr>
<tr>
<td width="33%" valign="top">
<a href="https://tailkits.com/elements/select/"><img src="../.github/previews/elements/select.webp" width="250" alt="Select"></a>
<br><b>Select</b>
<br>The browser's own menu in the field's box, with the chevron on the right.
<br><a href="html/select">HTML</a> · <a href="react/select.tsx">React</a> · <a href="examples/select">Examples</a> · <a href="https://tailkits.com/elements/select/">Live</a>
</td>
<td width="33%" valign="top">
<a href="https://tailkits.com/elements/checkbox/"><img src="../.github/previews/elements/checkbox.webp" width="250" alt="Checkbox"></a>
<br><b>Checkbox</b>
<br>An 18px box with a tick, a label and a second line, also switched off and in a group.
<br><a href="html/checkbox">HTML</a> · <a href="react/checkbox.tsx">React</a> · <a href="examples/checkbox">Examples</a> · <a href="https://tailkits.com/elements/checkbox/">Live</a>
</td>
<td width="33%" valign="top">
<a href="https://tailkits.com/elements/radio/"><img src="../.github/previews/elements/radio.webp" width="250" alt="Radio"></a>
<br><b>Radio</b>
<br>A 16px ring in ink, in a row or as cards that take a title, a note and a price.
<br><a href="html/radio">HTML</a> · <a href="react/radio.tsx">React</a> · <a href="examples/radio">Examples</a> · <a href="https://tailkits.com/elements/radio/">Live</a>
</td>
</tr>
<tr>
<td width="33%" valign="top">
<a href="https://tailkits.com/elements/switch/"><img src="../.github/previews/elements/switch.webp" width="250" alt="Switch"></a>
<br><b>Switch</b>
<br>A 44 by 24px switch, alone, with a label, or at the end of a settings row.
<br><a href="html/switch">HTML</a> · <a href="react/switch.tsx">React</a> · <a href="examples/switch">Examples</a> · <a href="https://tailkits.com/elements/switch/">Live</a>
</td>
<td width="33%" valign="top">
<a href="https://tailkits.com/elements/combobox/"><img src="../.github/previews/elements/combobox.webp" width="250" alt="Combobox"></a>
<br><b>Combobox</b>
<br>A field that filters a list as you type, a closed picker, and a field that collects tags.
<br><a href="html/combobox">HTML</a> · <a href="react/combobox.tsx">React</a> · <a href="examples/combobox">Examples</a> · <a href="https://tailkits.com/elements/combobox/">Live</a>
</td>
<td width="33%" valign="top">
<a href="https://tailkits.com/elements/input-group/"><img src="../.github/previews/elements/input-group.webp" width="250" alt="Input Group"></a>
<br><b>Input Group</b>
<br>A word before or after the field, a joined part, a button inside, a line to copy, and a field with its button.
<br><a href="html/input-group">HTML</a> · <a href="react/input-group.tsx">React</a> · <a href="examples/input-group">Examples</a> · <a href="https://tailkits.com/elements/input-group/">Live</a>
</td>
</tr>
<tr>
<td width="33%" valign="top">
<a href="https://tailkits.com/elements/number-field/"><img src="../.github/previews/elements/number-field.webp" width="250" alt="Number Field"></a>
<br><b>Number Field</b>
<br>A number between two small buttons, with a least and a most.
<br><a href="html/number-field">HTML</a> · <a href="react/number-field.tsx">React</a> · <a href="examples/number-field">Examples</a> · <a href="https://tailkits.com/elements/number-field/">Live</a>
</td>
<td width="33%" valign="top">
<a href="https://tailkits.com/elements/code-field/"><img src="../.github/previews/elements/code-field.webp" width="250" alt="Code Field"></a>
<br><b>Code Field</b>
<br>Six boxes for a one-time code that move on as you type and take a pasted code whole.
<br><a href="html/code-field">HTML</a> · <a href="react/code-field.tsx">React</a> · <a href="examples/code-field">Examples</a> · <a href="https://tailkits.com/elements/code-field/">Live</a>
</td>
<td width="33%" valign="top">
<a href="https://tailkits.com/elements/slider/"><img src="../.github/previews/elements/slider.webp" width="250" alt="Slider"></a>
<br><b>Slider</b>
<br>A 6px track with a white knob: one value with marks, a range, and switched off.
<br><a href="html/slider">HTML</a> · <a href="react/slider.tsx">React</a> · <a href="examples/slider">Examples</a> · <a href="https://tailkits.com/elements/slider/">Live</a>
</td>
</tr>
<tr>
<td width="33%" valign="top">
<a href="https://tailkits.com/elements/file-upload/"><img src="../.github/previews/elements/file-upload.webp" width="250" alt="File Upload"></a>
<br><b>File Upload</b>
<br>A dashed place to drop files and a row for each file: sent, sending, or refused.
<br><a href="html/file-upload">HTML</a> · <a href="react/file-upload.tsx">React</a> · <a href="examples/file-upload">Examples</a> · <a href="https://tailkits.com/elements/file-upload/">Live</a>
</td>
<td width="33%" valign="top">
<a href="https://tailkits.com/elements/fieldset/"><img src="../.github/previews/elements/fieldset.webp" width="250" alt="Fieldset"></a>
<br><b>Fieldset</b>
<br>A group of fields under one legend, with a line of help and its buttons.
<br><a href="html/fieldset">HTML</a> · <a href="react/fieldset.tsx">React</a> · <a href="examples/fieldset">Examples</a> · <a href="https://tailkits.com/elements/fieldset/">Live</a>
</td>
<td width="33%" valign="top">
<a href="https://tailkits.com/elements/calendar/"><img src="../.github/previews/elements/calendar.webp" width="250" alt="Calendar"></a>
<br><b>Calendar</b>
<br>A month of 36px days with the chosen day in ink, a range, and a date field that opens it.
<br><a href="html/calendar">HTML</a> · <a href="react/calendar.tsx">React</a> · <a href="examples/calendar">Examples</a> · <a href="https://tailkits.com/elements/calendar/">Live</a>
</td>
</tr>
</table>

## Overlays

What floats above the page: one surface, the card with a soft shadow.

<table>
<tr>
<td width="33%" valign="top">
<a href="https://tailkits.com/elements/dialog/"><img src="../.github/previews/elements/dialog.webp" width="250" alt="Dialog"></a>
<br><b>Dialog</b>
<br>A card over a darkened page for a short form or a question that needs an answer.
<br><a href="html/dialog">HTML</a> · <a href="react/dialog.tsx">React</a> · <a href="examples/dialog">Examples</a> · <a href="https://tailkits.com/elements/dialog/">Live</a>
</td>
<td width="33%" valign="top">
<a href="https://tailkits.com/elements/drawer/"><img src="../.github/previews/elements/drawer.webp" width="250" alt="Drawer"></a>
<br><b>Drawer</b>
<br>The dialog as a tall panel at the window's edge, for filters and details.
<br><a href="html/drawer">HTML</a> · <a href="react/drawer.tsx">React</a> · <a href="examples/drawer">Examples</a> · <a href="https://tailkits.com/elements/drawer/">Live</a>
</td>
<td width="33%" valign="top">
<a href="https://tailkits.com/elements/menu/"><img src="../.github/previews/elements/menu.webp" width="250" alt="Menu"></a>
<br><b>Menu</b>
<br>A floating tray of 36px rows: actions with keys, checked rows, groups, and an account menu.
<br><a href="html/menu">HTML</a> · <a href="react/menu.tsx">React</a> · <a href="examples/menu">Examples</a> · <a href="https://tailkits.com/elements/menu/">Live</a>
</td>
</tr>
<tr>
<td width="33%" valign="top">
<a href="https://tailkits.com/elements/popover/"><img src="../.github/previews/elements/popover.webp" width="250" alt="Popover"></a>
<br><b>Popover</b>
<br>A floating card for a little more: a share panel, or a card that opens when you point at a name.
<br><a href="html/popover">HTML</a> · <a href="react/popover.tsx">React</a> · <a href="examples/popover">Examples</a> · <a href="https://tailkits.com/elements/popover/">Live</a>
</td>
<td width="33%" valign="top">
<a href="https://tailkits.com/elements/tooltip/"><img src="../.github/previews/elements/tooltip.webp" width="250" alt="Tooltip"></a>
<br><b>Tooltip</b>
<br>A small ink panel that names a control, shows its key, or says why it is off.
<br><a href="html/tooltip">HTML</a> · <a href="react/tooltip.tsx">React</a> · <a href="examples/tooltip">Examples</a> · <a href="https://tailkits.com/elements/tooltip/">Live</a>
</td>
<td width="33%" valign="top">
<a href="https://tailkits.com/elements/toast/"><img src="../.github/previews/elements/toast.webp" width="250" alt="Toast"></a>
<br><b>Toast</b>
<br>A floating card with a state mark and an action, and a one-line kind on the ink panel.
<br><a href="html/toast">HTML</a> · <a href="react/toast.tsx">React</a> · <a href="examples/toast">Examples</a> · <a href="https://tailkits.com/elements/toast/">Live</a>
</td>
</tr>
</table>

## Lists and data

Cards, rows and numbers. Rows keep one rhythm, with a hairline between.

<table>
<tr>
<td width="33%" valign="top">
<a href="https://tailkits.com/elements/badge/"><img src="../.github/previews/elements/badge.webp" width="250" alt="Badge"></a>
<br><b>Badge</b>
<br>A label pill in three sizes and four kinds: outlined, ink, muted and peach, with a dot or an icon.
<br><a href="html/badge">HTML</a> · <a href="react/badge.tsx">React</a> · <a href="examples/badge">Examples</a> · <a href="https://tailkits.com/elements/badge/">Live</a>
</td>
<td width="33%" valign="top">
<a href="https://tailkits.com/elements/avatar/"><img src="../.github/previews/elements/avatar.webp" width="250" alt="Avatar"></a>
<br><b>Avatar</b>
<br>Initials or a picture in a circle, in four sizes, overlapping in a group.
<br><a href="html/avatar">HTML</a> · <a href="react/avatar.tsx">React</a> · <a href="examples/avatar">Examples</a> · <a href="https://tailkits.com/elements/avatar/">Live</a>
</td>
<td width="33%" valign="top">
<a href="https://tailkits.com/elements/card/"><img src="../.github/previews/elements/card.webp" width="250" alt="Card"></a>
<br><b>Card</b>
<br>White on the page with one hairline, raised with a soft shadow, or small with a figure.
<br><a href="html/card">HTML</a> · <a href="react/card.tsx">React</a> · <a href="examples/card">Examples</a> · <a href="https://tailkits.com/elements/card/">Live</a>
</td>
</tr>
<tr>
<td width="33%" valign="top">
<a href="https://tailkits.com/elements/table/"><img src="../.github/previews/elements/table.webp" width="250" alt="Table"></a>
<br><b>Table</b>
<br>14px text, a line under each row, numbers on the right, and a frame that scrolls sideways.
<br><a href="html/table">HTML</a> · <a href="react/table.tsx">React</a> · <a href="examples/table">Examples</a> · <a href="https://tailkits.com/elements/table/">Live</a>
</td>
<td width="33%" valign="top">
<a href="https://tailkits.com/elements/list-row/"><img src="../.github/previews/elements/list-row.webp" width="250" alt="List Row"></a>
<br><b>List Row</b>
<br>A picture, two lines and an end, for people, files and settings, and a row that is a link.
<br><a href="html/list-row">HTML</a> · <a href="react/list-row.tsx">React</a> · <a href="examples/list-row">Examples</a> · <a href="https://tailkits.com/elements/list-row/">Live</a>
</td>
<td width="33%" valign="top">
<a href="https://tailkits.com/elements/data-list/"><img src="../.github/previews/elements/data-list.webp" width="250" alt="Data List"></a>
<br><b>Data List</b>
<br>Names on the left and values on the right, one fact to a row.
<br><a href="html/data-list">HTML</a> · <a href="react/data-list.tsx">React</a> · <a href="examples/data-list">Examples</a> · <a href="https://tailkits.com/elements/data-list/">Live</a>
</td>
</tr>
<tr>
<td width="33%" valign="top">
<a href="https://tailkits.com/elements/stat/"><img src="../.github/previews/elements/stat.webp" width="250" alt="Stat"></a>
<br><b>Stat</b>
<br>A figure in serif with its label and how it changed, up or down.
<br><a href="html/stat">HTML</a> · <a href="react/stat.tsx">React</a> · <a href="examples/stat">Examples</a> · <a href="https://tailkits.com/elements/stat/">Live</a>
</td>
<td width="33%" valign="top">
<a href="https://tailkits.com/elements/rating/"><img src="../.github/previews/elements/rating.webp" width="250" alt="Rating"></a>
<br><b>Rating</b>
<br>Stars in ink with the score and the count, and stars to pick from.
<br><a href="html/rating">HTML</a> · <a href="react/rating.tsx">React</a> · <a href="examples/rating">Examples</a> · <a href="https://tailkits.com/elements/rating/">Live</a>
</td>
<td width="33%" valign="top">
<a href="https://tailkits.com/elements/timeline/"><img src="../.github/previews/elements/timeline.webp" width="250" alt="Timeline"></a>
<br><b>Timeline</b>
<br>Dots on a line with a date, a title and a sentence each: done in ink, next outlined.
<br><a href="html/timeline">HTML</a> · <a href="react/timeline.tsx">React</a> · <a href="examples/timeline">Examples</a> · <a href="https://tailkits.com/elements/timeline/">Live</a>
</td>
</tr>
<tr>
<td width="33%" valign="top">
<a href="https://tailkits.com/elements/accordion/"><img src="../.github/previews/elements/accordion.webp" width="250" alt="Accordion"></a>
<br><b>Accordion</b>
<br>Questions with a line between them and a plus that turns, one open at a time if you like.
<br><a href="html/accordion">HTML</a> · <a href="react/accordion.tsx">React</a> · <a href="examples/accordion">Examples</a> · <a href="https://tailkits.com/elements/accordion/">Live</a>
</td>
<td width="33%" valign="top">
<a href="https://tailkits.com/elements/alert/"><img src="../.github/previews/elements/alert.webp" width="250" alt="Alert"></a>
<br><b>Alert</b>
<br>A note in the page: plain, success or error, with a title and a sentence.
<br><a href="html/alert">HTML</a> · <a href="react/alert.tsx">React</a> · <a href="examples/alert">Examples</a> · <a href="https://tailkits.com/elements/alert/">Live</a>
</td>
<td width="33%"></td>
</tr>
</table>

## Feedback

What a screen shows before the data comes, while it works, and when there is nothing to show.

<table>
<tr>
<td width="33%" valign="top">
<a href="https://tailkits.com/elements/skeleton/"><img src="../.github/previews/elements/skeleton.webp" width="250" alt="Skeleton"></a>
<br><b>Skeleton</b>
<br>The muted fill, breathing slowly, in the shape of what is on its way.
<br><a href="html/skeleton">HTML</a> · <a href="react/skeleton.tsx">React</a> · <a href="examples/skeleton">Examples</a> · <a href="https://tailkits.com/elements/skeleton/">Live</a>
</td>
<td width="33%" valign="top">
<a href="https://tailkits.com/elements/spinner/"><img src="../.github/previews/elements/spinner.webp" width="250" alt="Spinner"></a>
<br><b>Spinner</b>
<br>A turning ring in four sizes, in a button or beside a line of text.
<br><a href="html/spinner">HTML</a> · <a href="react/spinner.tsx">React</a> · <a href="examples/spinner">Examples</a> · <a href="https://tailkits.com/elements/spinner/">Live</a>
</td>
<td width="33%" valign="top">
<a href="https://tailkits.com/elements/progress/"><img src="../.github/previews/elements/progress.webp" width="250" alt="Progress"></a>
<br><b>Progress</b>
<br>An 8px bar with what it counts and how far it is.
<br><a href="html/progress">HTML</a> · <a href="react/progress.tsx">React</a> · <a href="examples/progress">Examples</a> · <a href="https://tailkits.com/elements/progress/">Live</a>
</td>
</tr>
<tr>
<td width="33%" valign="top">
<a href="https://tailkits.com/elements/meter/"><img src="../.github/previews/elements/meter.webp" width="250" alt="Meter"></a>
<br><b>Meter</b>
<br>A bar for an amount against its limit, steps for a strength, and a ring for a share.
<br><a href="html/meter">HTML</a> · <a href="react/meter.tsx">React</a> · <a href="examples/meter">Examples</a> · <a href="https://tailkits.com/elements/meter/">Live</a>
</td>
<td width="33%" valign="top">
<a href="https://tailkits.com/elements/empty-state/"><img src="../.github/previews/elements/empty-state.webp" width="250" alt="Empty State"></a>
<br><b>Empty State</b>
<br>A tile, a title, one sentence and what to do next, for a list with nothing in it.
<br><a href="html/empty-state">HTML</a> · <a href="react/empty-state.tsx">React</a> · <a href="examples/empty-state">Examples</a> · <a href="https://tailkits.com/elements/empty-state/">Live</a>
</td>
<td width="33%"></td>
</tr>
</table>

## Text and small parts

The type scale, and the small marks that sit inside a line.

<table>
<tr>
<td width="33%" valign="top">
<a href="https://tailkits.com/elements/typography/"><img src="../.github/previews/elements/typography.webp" width="250" alt="Typography"></a>
<br><b>Typography</b>
<br>Newsreader for headlines and Inter for the rest, in the sizes the sections use.
<br><a href="html/typography">HTML</a> · <a href="react/typography.tsx">React</a> · <a href="examples/typography">Examples</a> · <a href="https://tailkits.com/elements/typography/">Live</a>
</td>
<td width="33%" valign="top">
<a href="https://tailkits.com/elements/kbd/"><img src="../.github/previews/elements/kbd.webp" width="250" alt="Kbd"></a>
<br><b>Kbd</b>
<br>A key, for a shortcut in a line or at the end of a field.
<br><a href="html/kbd">HTML</a> · <a href="react/kbd.tsx">React</a> · <a href="examples/kbd">Examples</a> · <a href="https://tailkits.com/elements/kbd/">Live</a>
</td>
<td width="33%" valign="top">
<a href="https://tailkits.com/elements/code/"><img src="../.github/previews/elements/code.webp" width="250" alt="Code"></a>
<br><b>Code</b>
<br>A command or a name in the monospace chip, inside a sentence or alone.
<br><a href="html/code">HTML</a> · <a href="react/code.tsx">React</a> · <a href="examples/code">Examples</a> · <a href="https://tailkits.com/elements/code/">Live</a>
</td>
</tr>
<tr>
<td width="33%" valign="top">
<a href="https://tailkits.com/elements/breadcrumb/"><img src="../.github/previews/elements/breadcrumb.webp" width="250" alt="Breadcrumb"></a>
<br><b>Breadcrumb</b>
<br>The path to this page, with the page itself last and in ink.
<br><a href="html/breadcrumb">HTML</a> · <a href="react/breadcrumb.tsx">React</a> · <a href="examples/breadcrumb">Examples</a> · <a href="https://tailkits.com/elements/breadcrumb/">Live</a>
</td>
<td width="33%" valign="top">
<a href="https://tailkits.com/elements/steps/"><img src="../.github/previews/elements/steps.webp" width="250" alt="Steps"></a>
<br><b>Steps</b>
<br>Numbered circles on a line: done in ink, the rest outlined.
<br><a href="html/steps">HTML</a> · <a href="react/steps.tsx">React</a> · <a href="examples/steps">Examples</a> · <a href="https://tailkits.com/elements/steps/">Live</a>
</td>
<td width="33%" valign="top">
<a href="https://tailkits.com/elements/separator/"><img src="../.github/previews/elements/separator.webp" width="250" alt="Separator"></a>
<br><b>Separator</b>
<br>A hairline across or down, also with a word in the middle.
<br><a href="html/separator">HTML</a> · <a href="react/separator.tsx">React</a> · <a href="examples/separator">Examples</a> · <a href="https://tailkits.com/elements/separator/">Live</a>
</td>
</tr>
</table>

## License

MIT, as the rest of the repository ([LICENSE](../LICENSE)). Icons in the examples come from
Lucide, under the ISC License ([LICENSE-lucide.txt](LICENSE-lucide.txt)). The portraits some
examples load from tailkits.com are samples: replace them with your own.
