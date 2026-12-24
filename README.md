# Tailkits UI: free Tailwind CSS sections and elements

58 free website sections and 48 free elements from [Tailkits UI](https://tailkits.com/ui/) for
Tailwind CSS v4 and shadcn/ui. Each one comes as plain HTML and as a React component, in light and
dark, MIT licensed.

Tailkits UI has 400 sections in 36 categories: heroes, pricing, features, FAQ,
waitlists, footers and more. 58 of them are free, and they are all in this repository.
[See them live on tailkits.com](https://tailkits.com/ui/free/).

The elements are the small parts the sections are made of: buttons, fields, menus, dialogs,
tables. The 48 here come with 153 examples.
[See them live on tailkits.com](https://tailkits.com/elements/).

| Folder | What is in it |
|---|---|
| [`html/`](html) | the 58 sections as HTML, for any framework or template language |
| [`react/`](react) | the same 58 as React components: the files `npx shadcn add` installs |
| [`elements/`](elements) | the 48 elements: 153 examples as HTML and as React, and the 48 component files |
| [`css/`](css) | `tailkits-v2.css`, the theme every section and element reads |
| [`fonts/`](fonts) | Newsreader and Inter, the theme's fonts |
| [`v1/`](v1) | the 34 free sections of the first Tailkits UI |

## Use the HTML

You need Tailwind CSS v4.

1. Copy `css/tailkits-v2.css` next to your main CSS file and import it after Tailwind:

   ```css
   @import "tailwindcss";
   @import "./tailkits-v2.css";
   ```

2. Copy the files in `fonts/` to the folder your site serves as `/fonts/` (`public/fonts/` in
   most projects): the theme loads them from there. Without them the text falls back to system
   fonts.
3. Paste a section from `html/` into your page, and give `<body>` the class `bg-background`.

The HTML works in Next.js, Nuxt, SvelteKit, Astro, Laravel Blade, Rails, Django or a plain page.
Dark mode follows the `dark` class on `<html>`, as in shadcn/ui. A section with a menu, tabs,
a toggle or a form has a small script right after its markup: keep it with the section; it only
touches its own section. Pictures load from tailkits.com. They are samples: replace them with
your own.

## Use the React components

With shadcn/ui, a free section installs by its address, with no account:

```bash
npx shadcn@latest add https://tailkits.com/r/hero-2.json
```

That writes `components/tailkits/hero-2.tsx` and the theme variables the section reads. Your
project keeps its own colours and fonts. For the look of the previews (their colours, Newsreader
and Inter), add v2's theme once:

```bash
npx shadcn@latest add https://tailkits.com/r/theme-v2.json
```

The files in `react/` are the same components, to read or to copy by hand. Copied by hand, a
component needs `css/tailkits-v2.css` and the fonts, as the HTML does.

## Use an element

The set-up is the one above: the theme file and the fonts for HTML, nothing for shadcn/ui.

- **HTML.** Paste an example from `elements/html/`, such as
  [`button/variants.html`](elements/html/button/variants.html). Give `<body>` the classes
  `bg-background font-sans text-foreground`, so the elements stand in the theme's font and ink.
- **React.** Install one by its address, with no account:

  ```bash
  npx shadcn@latest add https://tailkits.com/r/button.json
  ```

  It writes `components/tailkits/ui/button.tsx`, in a folder of its own, so it does not replace a
  component you have in `components/ui/`.

[elements/README.md](elements/README.md) has a picture of each one, its code, and how to copy a
component by hand.

## Restyle

The sections and elements take their colours, corners and fonts from CSS variables: shadcn's names
(`--background`, `--foreground`, `--card`, `--primary`, `--muted`, `--accent`, `--border`,
`--ring`, `--radius` and their pairs) and a few of v2's own, such as `--tk-font-heading`,
`--tk-font-sans` and `--tk-faint`. The last part of `css/tailkits-v2.css` sets them all, for
light and under `.dark`. Paste a shadcn theme over the shadcn names, or change any value, and
every section and element follows. The free [DESIGN.md generator](https://tailkits.com/design-md/) turns a DESIGN.md into
a theme.

## Elements

<table>
<tr>
<td width="33%" valign="top">
<a href="https://tailkits.com/elements/button/"><img src=".github/previews/elements/button.webp" width="250" alt="Button"></a>
<br><b>Button</b>
</td>
<td width="33%" valign="top">
<a href="https://tailkits.com/elements/tabs/"><img src=".github/previews/elements/tabs.webp" width="250" alt="Tabs"></a>
<br><b>Tabs</b>
</td>
<td width="33%" valign="top">
<a href="https://tailkits.com/elements/calendar/"><img src=".github/previews/elements/calendar.webp" width="250" alt="Calendar"></a>
<br><b>Calendar</b>
</td>
</tr>
<tr>
<td width="33%" valign="top">
<a href="https://tailkits.com/elements/combobox/"><img src=".github/previews/elements/combobox.webp" width="250" alt="Combobox"></a>
<br><b>Combobox</b>
</td>
<td width="33%" valign="top">
<a href="https://tailkits.com/elements/menu/"><img src=".github/previews/elements/menu.webp" width="250" alt="Menu"></a>
<br><b>Menu</b>
</td>
<td width="33%" valign="top">
<a href="https://tailkits.com/elements/toast/"><img src=".github/previews/elements/toast.webp" width="250" alt="Toast"></a>
<br><b>Toast</b>
</td>
</tr>
</table>

- **[Actions](elements/README.md#actions)** (5): [Button](https://tailkits.com/elements/button/), [Chip](https://tailkits.com/elements/chip/), [Tabs](https://tailkits.com/elements/tabs/), [Toggle Group](https://tailkits.com/elements/toggle-group/), [Pagination](https://tailkits.com/elements/pagination/)
- **[Forms](elements/README.md#forms)** (15): [Field](https://tailkits.com/elements/field/), [Input](https://tailkits.com/elements/input/), [Textarea](https://tailkits.com/elements/textarea/), [Select](https://tailkits.com/elements/select/), [Checkbox](https://tailkits.com/elements/checkbox/), [Radio](https://tailkits.com/elements/radio/), [Switch](https://tailkits.com/elements/switch/), [Combobox](https://tailkits.com/elements/combobox/), [Input Group](https://tailkits.com/elements/input-group/), [Number Field](https://tailkits.com/elements/number-field/), [Code Field](https://tailkits.com/elements/code-field/), [Slider](https://tailkits.com/elements/slider/), [File Upload](https://tailkits.com/elements/file-upload/), [Fieldset](https://tailkits.com/elements/fieldset/), [Calendar](https://tailkits.com/elements/calendar/)
- **[Overlays](elements/README.md#overlays)** (6): [Dialog](https://tailkits.com/elements/dialog/), [Drawer](https://tailkits.com/elements/drawer/), [Menu](https://tailkits.com/elements/menu/), [Popover](https://tailkits.com/elements/popover/), [Tooltip](https://tailkits.com/elements/tooltip/), [Toast](https://tailkits.com/elements/toast/)
- **[Lists and data](elements/README.md#lists-and-data)** (11): [Badge](https://tailkits.com/elements/badge/), [Avatar](https://tailkits.com/elements/avatar/), [Card](https://tailkits.com/elements/card/), [Table](https://tailkits.com/elements/table/), [List Row](https://tailkits.com/elements/list-row/), [Data List](https://tailkits.com/elements/data-list/), [Stat](https://tailkits.com/elements/stat/), [Rating](https://tailkits.com/elements/rating/), [Timeline](https://tailkits.com/elements/timeline/), [Accordion](https://tailkits.com/elements/accordion/), [Alert](https://tailkits.com/elements/alert/)
- **[Feedback](elements/README.md#feedback)** (5): [Skeleton](https://tailkits.com/elements/skeleton/), [Spinner](https://tailkits.com/elements/spinner/), [Progress](https://tailkits.com/elements/progress/), [Meter](https://tailkits.com/elements/meter/), [Empty State](https://tailkits.com/elements/empty-state/)
- **[Text and small parts](elements/README.md#text-and-small-parts)** (6): [Typography](https://tailkits.com/elements/typography/), [Kbd](https://tailkits.com/elements/kbd/), [Code](https://tailkits.com/elements/code/), [Breadcrumb](https://tailkits.com/elements/breadcrumb/), [Steps](https://tailkits.com/elements/steps/), [Separator](https://tailkits.com/elements/separator/)

[All 48 with pictures and code](elements/README.md).

## Sections

After each category: how many of its sections are free here, of all it has in Tailkits UI.
A picture opens the section's live preview.

### Top of the page

[Announcement Bar](https://tailkits.com/components/categories/announcement-bar/) 2 of 15 · [Navbar](https://tailkits.com/components/categories/navbar/) 2 of 14 · [Hero](https://tailkits.com/components/categories/hero/) 4 of 31 · [Header](https://tailkits.com/components/categories/header/) 2 of 10

<table>
<tr>
<td width="50%" valign="top">
<a href="https://tailkits.com/ui/iframe/v2/announcement-bar/1/"><img src=".github/previews/announcement-bar-1.webp" width="380" alt="Announcement Bar 1: Badge and a line"></a>
<br><b>Announcement Bar 1</b> · Badge and a line
<br><a href="html/announcement-bar-1.html">HTML</a> · <a href="react/announcement-bar-1.tsx">React</a> · <a href="https://tailkits.com/ui/iframe/v2/announcement-bar/1/">Preview</a>
</td>
<td width="50%" valign="top">
<a href="https://tailkits.com/ui/iframe/v2/announcement-bar/6/"><img src=".github/previews/announcement-bar-6.webp" width="380" alt="Announcement Bar 6: Ink bar"></a>
<br><b>Announcement Bar 6</b> · Ink bar
<br><a href="html/announcement-bar-6.html">HTML</a> · <a href="react/announcement-bar-6.tsx">React</a> · <a href="https://tailkits.com/ui/iframe/v2/announcement-bar/6/">Preview</a>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<a href="https://tailkits.com/ui/iframe/v2/navbar/1/"><img src=".github/previews/navbar-1.webp" width="380" alt="Navbar 1: Three columns"></a>
<br><b>Navbar 1</b> · Three columns
<br><a href="html/navbar-1.html">HTML</a> · <a href="react/navbar-1.tsx">React</a> · <a href="https://tailkits.com/ui/iframe/v2/navbar/1/">Preview</a>
</td>
<td width="50%" valign="top">
<a href="https://tailkits.com/ui/iframe/v2/navbar/4/"><img src=".github/previews/navbar-4.webp" width="380" alt="Navbar 4: Floating card"></a>
<br><b>Navbar 4</b> · Floating card
<br><a href="html/navbar-4.html">HTML</a> · <a href="react/navbar-4.tsx">React</a> · <a href="https://tailkits.com/ui/iframe/v2/navbar/4/">Preview</a>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<a href="https://tailkits.com/ui/iframe/v2/hero/2/"><img src=".github/previews/hero-2.webp" width="380" alt="Hero 2: Inset panel"></a>
<br><b>Hero 2</b> · Inset panel
<br><a href="html/hero-2.html">HTML</a> · <a href="react/hero-2.tsx">React</a> · <a href="https://tailkits.com/ui/iframe/v2/hero/2/">Preview</a>
</td>
<td width="50%" valign="top">
<a href="https://tailkits.com/ui/iframe/v2/hero/8/"><img src=".github/previews/hero-8.webp" width="380" alt="Hero 8: Soft focus"></a>
<br><b>Hero 8</b> · Soft focus
<br><a href="html/hero-8.html">HTML</a> · <a href="react/hero-8.tsx">React</a> · <a href="https://tailkits.com/ui/iframe/v2/hero/8/">Preview</a>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<a href="https://tailkits.com/ui/iframe/v2/hero/18/"><img src=".github/previews/hero-18.webp" width="380" alt="Hero 18: Azure field"></a>
<br><b>Hero 18</b> · Azure field
<br><a href="html/hero-18.html">HTML</a> · <a href="react/hero-18.tsx">React</a> · <a href="https://tailkits.com/ui/iframe/v2/hero/18/">Preview</a>
</td>
<td width="50%" valign="top">
<a href="https://tailkits.com/ui/iframe/v2/hero/23/"><img src=".github/previews/hero-23.webp" width="380" alt="Hero 23: Grid"></a>
<br><b>Hero 23</b> · Grid
<br><a href="html/hero-23.html">HTML</a> · <a href="react/hero-23.tsx">React</a> · <a href="https://tailkits.com/ui/iframe/v2/hero/23/">Preview</a>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<a href="https://tailkits.com/ui/iframe/v2/header/1/"><img src=".github/previews/header-1.webp" width="380" alt="Header 1: Plain centre"></a>
<br><b>Header 1</b> · Plain centre
<br><a href="html/header-1.html">HTML</a> · <a href="react/header-1.tsx">React</a> · <a href="https://tailkits.com/ui/iframe/v2/header/1/">Preview</a>
</td>
<td width="50%" valign="top">
<a href="https://tailkits.com/ui/iframe/v2/header/2/"><img src=".github/previews/header-2.webp" width="380" alt="Header 2: Centred, with an email field"></a>
<br><b>Header 2</b> · Centred, with an email field
<br><a href="html/header-2.html">HTML</a> · <a href="react/header-2.tsx">React</a> · <a href="https://tailkits.com/ui/iframe/v2/header/2/">Preview</a>
</td>
</tr>
</table>

### Product

[Features](https://tailkits.com/components/categories/features/) 4 of 23 · [Bento Grid](https://tailkits.com/components/categories/bento-grid/) 2 of 20 · [How It Works](https://tailkits.com/components/categories/how-it-works/) 2 of 20 · [Integrations](https://tailkits.com/components/categories/integrations/) 1 of 7 · [Comparison](https://tailkits.com/components/categories/comparison/) 1 of 7 · [Stats](https://tailkits.com/components/categories/stats/) 2 of 16 · [Logo Cloud](https://tailkits.com/components/categories/logo-cloud/) 1 of 10 · [Gallery](https://tailkits.com/components/categories/gallery/) 2 of 14

<table>
<tr>
<td width="50%" valign="top">
<a href="https://tailkits.com/ui/iframe/v2/features/1/"><img src=".github/previews/features-1.webp" width="380" alt="Features 1: Two features in one panel"></a>
<br><b>Features 1</b> · Two features in one panel
<br><a href="html/features-1.html">HTML</a> · <a href="react/features-1.tsx">React</a> · <a href="https://tailkits.com/ui/iframe/v2/features/1/">Preview</a>
</td>
<td width="50%" valign="top">
<a href="https://tailkits.com/ui/iframe/v2/features/6/"><img src=".github/previews/features-6.webp" width="380" alt="Features 6: Header beside a ruled list"></a>
<br><b>Features 6</b> · Header beside a ruled list
<br><a href="html/features-6.html">HTML</a> · <a href="react/features-6.tsx">React</a> · <a href="https://tailkits.com/ui/iframe/v2/features/6/">Preview</a>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<a href="https://tailkits.com/ui/iframe/v2/features/16/"><img src=".github/previews/features-16.webp" width="380" alt="Features 16: Icon row over a wide panel"></a>
<br><b>Features 16</b> · Icon row over a wide panel
<br><a href="html/features-16.html">HTML</a> · <a href="react/features-16.tsx">React</a> · <a href="https://tailkits.com/ui/iframe/v2/features/16/">Preview</a>
</td>
<td width="50%" valign="top">
<a href="https://tailkits.com/ui/iframe/v2/features/19/"><img src=".github/previews/features-19.webp" width="380" alt="Features 19: Two wide rows"></a>
<br><b>Features 19</b> · Two wide rows
<br><a href="html/features-19.html">HTML</a> · <a href="react/features-19.tsx">React</a> · <a href="https://tailkits.com/ui/iframe/v2/features/19/">Preview</a>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<a href="https://tailkits.com/ui/iframe/v2/bento-grid/1/"><img src=".github/previews/bento-grid-1.webp" width="380" alt="Bento Grid 1: Eight tiles"></a>
<br><b>Bento Grid 1</b> · Eight tiles
<br><a href="html/bento-grid-1.html">HTML</a> · <a href="react/bento-grid-1.tsx">React</a> · <a href="https://tailkits.com/ui/iframe/v2/bento-grid/1/">Preview</a>
</td>
<td width="50%" valign="top">
<a href="https://tailkits.com/ui/iframe/v2/bento-grid/3/"><img src=".github/previews/bento-grid-3.webp" width="380" alt="Bento Grid 3: Lead tile and four"></a>
<br><b>Bento Grid 3</b> · Lead tile and four
<br><a href="html/bento-grid-3.html">HTML</a> · <a href="react/bento-grid-3.tsx">React</a> · <a href="https://tailkits.com/ui/iframe/v2/bento-grid/3/">Preview</a>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<a href="https://tailkits.com/ui/iframe/v2/how-it-works/3/"><img src=".github/previews/how-it-works-3.webp" width="380" alt="How It Works 3: Pills into a panel"></a>
<br><b>How It Works 3</b> · Pills into a panel
<br><a href="html/how-it-works-3.html">HTML</a> · <a href="react/how-it-works-3.tsx">React</a> · <a href="https://tailkits.com/ui/iframe/v2/how-it-works/3/">Preview</a>
</td>
<td width="50%" valign="top">
<a href="https://tailkits.com/ui/iframe/v2/how-it-works/11/"><img src=".github/previews/how-it-works-11.webp" width="380" alt="How It Works 11: Highlighted row beside a field"></a>
<br><b>How It Works 11</b> · Highlighted row beside a field
<br><a href="html/how-it-works-11.html">HTML</a> · <a href="react/how-it-works-11.tsx">React</a> · <a href="https://tailkits.com/ui/iframe/v2/how-it-works/11/">Preview</a>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<a href="https://tailkits.com/ui/iframe/v2/integrations/1/"><img src=".github/previews/integrations-1.webp" width="380" alt="Integrations 1: Searchable grid"></a>
<br><b>Integrations 1</b> · Searchable grid
<br><a href="html/integrations-1.html">HTML</a> · <a href="react/integrations-1.tsx">React</a> · <a href="https://tailkits.com/ui/iframe/v2/integrations/1/">Preview</a>
</td>
<td width="50%" valign="top">
<a href="https://tailkits.com/ui/iframe/v2/comparison/2/"><img src=".github/previews/comparison-2.webp" width="380" alt="Comparison 2: Feature table"></a>
<br><b>Comparison 2</b> · Feature table
<br><a href="html/comparison-2.html">HTML</a> · <a href="react/comparison-2.tsx">React</a> · <a href="https://tailkits.com/ui/iframe/v2/comparison/2/">Preview</a>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<a href="https://tailkits.com/ui/iframe/v2/stats/2/"><img src=".github/previews/stats-2.webp" width="380" alt="Stats 2: Three over a glow"></a>
<br><b>Stats 2</b> · Three over a glow
<br><a href="html/stats-2.html">HTML</a> · <a href="react/stats-2.tsx">React</a> · <a href="https://tailkits.com/ui/iframe/v2/stats/2/">Preview</a>
</td>
<td width="50%" valign="top">
<a href="https://tailkits.com/ui/iframe/v2/stats/3/"><img src=".github/previews/stats-3.webp" width="380" alt="Stats 3: Four in a ruled band"></a>
<br><b>Stats 3</b> · Four in a ruled band
<br><a href="html/stats-3.html">HTML</a> · <a href="react/stats-3.tsx">React</a> · <a href="https://tailkits.com/ui/iframe/v2/stats/3/">Preview</a>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<a href="https://tailkits.com/ui/iframe/v2/logo-cloud/1/"><img src=".github/previews/logo-cloud-1.webp" width="380" alt="Logo Cloud 1: Moving row"></a>
<br><b>Logo Cloud 1</b> · Moving row
<br><a href="html/logo-cloud-1.html">HTML</a> · <a href="react/logo-cloud-1.tsx">React</a> · <a href="https://tailkits.com/ui/iframe/v2/logo-cloud/1/">Preview</a>
</td>
<td width="50%" valign="top">
<a href="https://tailkits.com/ui/iframe/v2/gallery/1/"><img src=".github/previews/gallery-1.webp" width="380" alt="Gallery 1: Six with captions"></a>
<br><b>Gallery 1</b> · Six with captions
<br><a href="html/gallery-1.html">HTML</a> · <a href="react/gallery-1.tsx">React</a> · <a href="https://tailkits.com/ui/iframe/v2/gallery/1/">Preview</a>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<a href="https://tailkits.com/ui/iframe/v2/gallery/2/"><img src=".github/previews/gallery-2.webp" width="380" alt="Gallery 2: Masonry"></a>
<br><b>Gallery 2</b> · Masonry
<br><a href="html/gallery-2.html">HTML</a> · <a href="react/gallery-2.tsx">React</a> · <a href="https://tailkits.com/ui/iframe/v2/gallery/2/">Preview</a>
</td>
<td width="50%"></td>
</tr>
</table>

### Trust

[Testimonial](https://tailkits.com/components/categories/testimonial/) 2 of 13 · [Case Study](https://tailkits.com/components/categories/case-study/) 1 of 8 · [Team](https://tailkits.com/components/categories/team/) 1 of 10 · [About](https://tailkits.com/components/categories/about/) 1 of 8

<table>
<tr>
<td width="50%" valign="top">
<a href="https://tailkits.com/ui/iframe/v2/testimonial/4/"><img src=".github/previews/testimonial-4.webp" width="380" alt="Testimonial 4: Quote in a soft panel"></a>
<br><b>Testimonial 4</b> · Quote in a soft panel
<br><a href="html/testimonial-4.html">HTML</a> · <a href="react/testimonial-4.tsx">React</a> · <a href="https://tailkits.com/ui/iframe/v2/testimonial/4/">Preview</a>
</td>
<td width="50%" valign="top">
<a href="https://tailkits.com/ui/iframe/v2/testimonial/7/"><img src=".github/previews/testimonial-7.webp" width="380" alt="Testimonial 7: Quote under a rule"></a>
<br><b>Testimonial 7</b> · Quote under a rule
<br><a href="html/testimonial-7.html">HTML</a> · <a href="react/testimonial-7.tsx">React</a> · <a href="https://tailkits.com/ui/iframe/v2/testimonial/7/">Preview</a>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<a href="https://tailkits.com/ui/iframe/v2/case-study/1/"><img src=".github/previews/case-study-1.webp" width="380" alt="Case Study 1: Three stories, as cards"></a>
<br><b>Case Study 1</b> · Three stories, as cards
<br><a href="html/case-study-1.html">HTML</a> · <a href="react/case-study-1.tsx">React</a> · <a href="https://tailkits.com/ui/iframe/v2/case-study/1/">Preview</a>
</td>
<td width="50%" valign="top">
<a href="https://tailkits.com/ui/iframe/v2/team/3/"><img src=".github/previews/team-3.webp" width="380" alt="Team 3: Portrait with a caption"></a>
<br><b>Team 3</b> · Portrait with a caption
<br><a href="html/team-3.html">HTML</a> · <a href="react/team-3.tsx">React</a> · <a href="https://tailkits.com/ui/iframe/v2/team/3/">Preview</a>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<a href="https://tailkits.com/ui/iframe/v2/about/1/"><img src=".github/previews/about-1.webp" width="380" alt="About 1: Story beside a picture"></a>
<br><b>About 1</b> · Story beside a picture
<br><a href="html/about-1.html">HTML</a> · <a href="react/about-1.tsx">React</a> · <a href="https://tailkits.com/ui/iframe/v2/about/1/">Preview</a>
</td>
<td width="50%"></td>
</tr>
</table>

### Conversion

[Pricing](https://tailkits.com/components/categories/pricing/) 2 of 15 · [Call to Action](https://tailkits.com/components/categories/call-to-action/) 2 of 15 · [Newsletter](https://tailkits.com/components/categories/newsletter/) 2 of 13 · [Waitlist](https://tailkits.com/components/categories/waitlist/) 2 of 14 · [Contact](https://tailkits.com/components/categories/contact/) 2 of 11 · [FAQ](https://tailkits.com/components/categories/faq/) 2 of 12 · [Download](https://tailkits.com/components/categories/download/) 1 of 4

<table>
<tr>
<td width="50%" valign="top">
<a href="https://tailkits.com/ui/iframe/v2/pricing/1/"><img src=".github/previews/pricing-1.webp" width="380" alt="Pricing 1: One price card"></a>
<br><b>Pricing 1</b> · One price card
<br><a href="html/pricing-1.html">HTML</a> · <a href="react/pricing-1.tsx">React</a> · <a href="https://tailkits.com/ui/iframe/v2/pricing/1/">Preview</a>
</td>
<td width="50%" valign="top">
<a href="https://tailkits.com/ui/iframe/v2/pricing/6/"><img src=".github/previews/pricing-6.webp" width="380" alt="Pricing 6: Ink in the middle"></a>
<br><b>Pricing 6</b> · Ink in the middle
<br><a href="html/pricing-6.html">HTML</a> · <a href="react/pricing-6.tsx">React</a> · <a href="https://tailkits.com/ui/iframe/v2/pricing/6/">Preview</a>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<a href="https://tailkits.com/ui/iframe/v2/call-to-action/2/"><img src=".github/previews/call-to-action-2.webp" width="380" alt="Call to Action 2: Soft field"></a>
<br><b>Call to Action 2</b> · Soft field
<br><a href="html/call-to-action-2.html">HTML</a> · <a href="react/call-to-action-2.tsx">React</a> · <a href="https://tailkits.com/ui/iframe/v2/call-to-action/2/">Preview</a>
</td>
<td width="50%" valign="top">
<a href="https://tailkits.com/ui/iframe/v2/call-to-action/9/"><img src=".github/previews/call-to-action-9.webp" width="380" alt="Call to Action 9: Panel with a screenshot"></a>
<br><b>Call to Action 9</b> · Panel with a screenshot
<br><a href="html/call-to-action-9.html">HTML</a> · <a href="react/call-to-action-9.tsx">React</a> · <a href="https://tailkits.com/ui/iframe/v2/call-to-action/9/">Preview</a>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<a href="https://tailkits.com/ui/iframe/v2/newsletter/1/"><img src=".github/previews/newsletter-1.webp" width="380" alt="Newsletter 1: Glow under the field"></a>
<br><b>Newsletter 1</b> · Glow under the field
<br><a href="html/newsletter-1.html">HTML</a> · <a href="react/newsletter-1.tsx">React</a> · <a href="https://tailkits.com/ui/iframe/v2/newsletter/1/">Preview</a>
</td>
<td width="50%" valign="top">
<a href="https://tailkits.com/ui/iframe/v2/newsletter/5/"><img src=".github/previews/newsletter-5.webp" width="380" alt="Newsletter 5: Headline left, field right"></a>
<br><b>Newsletter 5</b> · Headline left, field right
<br><a href="html/newsletter-5.html">HTML</a> · <a href="react/newsletter-5.tsx">React</a> · <a href="https://tailkits.com/ui/iframe/v2/newsletter/5/">Preview</a>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<a href="https://tailkits.com/ui/iframe/v2/waitlist/1/"><img src=".github/previews/waitlist-1.webp" width="380" alt="Waitlist 1: Glow and proof"></a>
<br><b>Waitlist 1</b> · Glow and proof
<br><a href="html/waitlist-1.html">HTML</a> · <a href="react/waitlist-1.tsx">React</a> · <a href="https://tailkits.com/ui/iframe/v2/waitlist/1/">Preview</a>
</td>
<td width="50%" valign="top">
<a href="https://tailkits.com/ui/iframe/v2/waitlist/2/"><img src=".github/previews/waitlist-2.webp" width="380" alt="Waitlist 2: Perks and a form card"></a>
<br><b>Waitlist 2</b> · Perks and a form card
<br><a href="html/waitlist-2.html">HTML</a> · <a href="react/waitlist-2.tsx">React</a> · <a href="https://tailkits.com/ui/iframe/v2/waitlist/2/">Preview</a>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<a href="https://tailkits.com/ui/iframe/v2/contact/1/"><img src=".github/previews/contact-1.webp" width="380" alt="Contact 1: Form beside the copy"></a>
<br><b>Contact 1</b> · Form beside the copy
<br><a href="html/contact-1.html">HTML</a> · <a href="react/contact-1.tsx">React</a> · <a href="https://tailkits.com/ui/iframe/v2/contact/1/">Preview</a>
</td>
<td width="50%" valign="top">
<a href="https://tailkits.com/ui/iframe/v2/contact/3/"><img src=".github/previews/contact-3.webp" width="380" alt="Contact 3: Photo beside the call"></a>
<br><b>Contact 3</b> · Photo beside the call
<br><a href="html/contact-3.html">HTML</a> · <a href="react/contact-3.tsx">React</a> · <a href="https://tailkits.com/ui/iframe/v2/contact/3/">Preview</a>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<a href="https://tailkits.com/ui/iframe/v2/faq/1/"><img src=".github/previews/faq-1.webp" width="380" alt="FAQ 1: Boxed when open"></a>
<br><b>FAQ 1</b> · Boxed when open
<br><a href="html/faq-1.html">HTML</a> · <a href="react/faq-1.tsx">React</a> · <a href="https://tailkits.com/ui/iframe/v2/faq/1/">Preview</a>
</td>
<td width="50%" valign="top">
<a href="https://tailkits.com/ui/iframe/v2/faq/8/"><img src=".github/previews/faq-8.webp" width="380" alt="FAQ 8: All answers open"></a>
<br><b>FAQ 8</b> · All answers open
<br><a href="html/faq-8.html">HTML</a> · <a href="react/faq-8.tsx">React</a> · <a href="https://tailkits.com/ui/iframe/v2/faq/8/">Preview</a>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<a href="https://tailkits.com/ui/iframe/v2/download/1/"><img src=".github/previews/download-1.webp" width="380" alt="Download 1: The mobile app, with a phone"></a>
<br><b>Download 1</b> · The mobile app, with a phone
<br><a href="html/download-1.html">HTML</a> · <a href="react/download-1.tsx">React</a> · <a href="https://tailkits.com/ui/iframe/v2/download/1/">Preview</a>
</td>
<td width="50%"></td>
</tr>
</table>

### Launch

[Launch](https://tailkits.com/components/categories/launch/) 1 of 7 · [Launch Badges](https://tailkits.com/components/categories/launch-badges/) 1 of 4 · [Roadmap](https://tailkits.com/components/categories/roadmap/) 1 of 7 · [Changelog](https://tailkits.com/components/categories/changelog/) 1 of 8

<table>
<tr>
<td width="50%" valign="top">
<a href="https://tailkits.com/ui/iframe/v2/launch/1/"><img src=".github/previews/launch-1.webp" width="380" alt="Launch 1: Launch day"></a>
<br><b>Launch 1</b> · Launch day
<br><a href="html/launch-1.html">HTML</a> · <a href="react/launch-1.tsx">React</a> · <a href="https://tailkits.com/ui/iframe/v2/launch/1/">Preview</a>
</td>
<td width="50%" valign="top">
<a href="https://tailkits.com/ui/iframe/v2/launch-badges/1/"><img src=".github/previews/launch-badges-1.webp" width="380" alt="Launch Badges 1: Badge row"></a>
<br><b>Launch Badges 1</b> · Badge row
<br><a href="html/launch-badges-1.html">HTML</a> · <a href="react/launch-badges-1.tsx">React</a> · <a href="https://tailkits.com/ui/iframe/v2/launch-badges/1/">Preview</a>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<a href="https://tailkits.com/ui/iframe/v2/roadmap/1/"><img src=".github/previews/roadmap-1.webp" width="380" alt="Roadmap 1: Now, next, later"></a>
<br><b>Roadmap 1</b> · Now, next, later
<br><a href="html/roadmap-1.html">HTML</a> · <a href="react/roadmap-1.tsx">React</a> · <a href="https://tailkits.com/ui/iframe/v2/roadmap/1/">Preview</a>
</td>
<td width="50%" valign="top">
<a href="https://tailkits.com/ui/iframe/v2/changelog/1/"><img src=".github/previews/changelog-1.webp" width="380" alt="Changelog 1: Releases, newest first"></a>
<br><b>Changelog 1</b> · Releases, newest first
<br><a href="html/changelog-1.html">HTML</a> · <a href="react/changelog-1.tsx">React</a> · <a href="https://tailkits.com/ui/iframe/v2/changelog/1/">Preview</a>
</td>
</tr>
</table>

### Content

[Blog](https://tailkits.com/components/categories/blog/) 2 of 11 · [Blog Content](https://tailkits.com/components/categories/blog-content/) 1 of 5 · [Careers](https://tailkits.com/components/categories/careers/) 1 of 8

<table>
<tr>
<td width="50%" valign="top">
<a href="https://tailkits.com/ui/iframe/v2/blog/6/"><img src=".github/previews/blog-6.webp" width="380" alt="Blog 6: Four side by side"></a>
<br><b>Blog 6</b> · Four side by side
<br><a href="html/blog-6.html">HTML</a> · <a href="react/blog-6.tsx">React</a> · <a href="https://tailkits.com/ui/iframe/v2/blog/6/">Preview</a>
</td>
<td width="50%" valign="top">
<a href="https://tailkits.com/ui/iframe/v2/blog/7/"><img src=".github/previews/blog-7.webp" width="380" alt="Blog 7: Three with reading time"></a>
<br><b>Blog 7</b> · Three with reading time
<br><a href="html/blog-7.html">HTML</a> · <a href="react/blog-7.tsx">React</a> · <a href="https://tailkits.com/ui/iframe/v2/blog/7/">Preview</a>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<a href="https://tailkits.com/ui/iframe/v2/blog-content/1/"><img src=".github/previews/blog-content-1.webp" width="380" alt="Blog Content 1: Author beside the article"></a>
<br><b>Blog Content 1</b> · Author beside the article
<br><a href="html/blog-content-1.html">HTML</a> · <a href="react/blog-content-1.tsx">React</a> · <a href="https://tailkits.com/ui/iframe/v2/blog-content/1/">Preview</a>
</td>
<td width="50%" valign="top">
<a href="https://tailkits.com/ui/iframe/v2/careers/1/"><img src=".github/previews/careers-1.webp" width="380" alt="Careers 1: Open roles, by team"></a>
<br><b>Careers 1</b> · Open roles, by team
<br><a href="html/careers-1.html">HTML</a> · <a href="react/careers-1.tsx">React</a> · <a href="https://tailkits.com/ui/iframe/v2/careers/1/">Preview</a>
</td>
</tr>
</table>

### Account and system pages

[Sign In](https://tailkits.com/components/categories/sign-in/) 1 of 8 · [Sign Up](https://tailkits.com/components/categories/sign-up/) 1 of 8 · [Reset Password](https://tailkits.com/components/categories/reset-password/) 1 of 4 · [404 Page](https://tailkits.com/components/categories/not-found/) 1 of 4 · [Cookie Banner](https://tailkits.com/components/categories/cookie-banner/) 1 of 4

<table>
<tr>
<td width="50%" valign="top">
<a href="https://tailkits.com/ui/iframe/v2/sign-in/1/"><img src=".github/previews/sign-in-1.webp" width="380" alt="Sign In 1: Cover on the left"></a>
<br><b>Sign In 1</b> · Cover on the left
<br><a href="html/sign-in-1.html">HTML</a> · <a href="react/sign-in-1.tsx">React</a> · <a href="https://tailkits.com/ui/iframe/v2/sign-in/1/">Preview</a>
</td>
<td width="50%" valign="top">
<a href="https://tailkits.com/ui/iframe/v2/sign-up/1/"><img src=".github/previews/sign-up-1.webp" width="380" alt="Sign Up 1: Cover on the left"></a>
<br><b>Sign Up 1</b> · Cover on the left
<br><a href="html/sign-up-1.html">HTML</a> · <a href="react/sign-up-1.tsx">React</a> · <a href="https://tailkits.com/ui/iframe/v2/sign-up/1/">Preview</a>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<a href="https://tailkits.com/ui/iframe/v2/reset-password/1/"><img src=".github/previews/reset-password-1.webp" width="380" alt="Reset Password 1: Ask for the link"></a>
<br><b>Reset Password 1</b> · Ask for the link
<br><a href="html/reset-password-1.html">HTML</a> · <a href="react/reset-password-1.tsx">React</a> · <a href="https://tailkits.com/ui/iframe/v2/reset-password/1/">Preview</a>
</td>
<td width="50%" valign="top">
<a href="https://tailkits.com/ui/iframe/v2/not-found/1/"><img src=".github/previews/not-found-1.webp" width="380" alt="404 Page 1: Centred, with the figure"></a>
<br><b>404 Page 1</b> · Centred, with the figure
<br><a href="html/not-found-1.html">HTML</a> · <a href="react/not-found-1.tsx">React</a> · <a href="https://tailkits.com/ui/iframe/v2/not-found/1/">Preview</a>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<a href="https://tailkits.com/ui/iframe/v2/cookie-banner/1/"><img src=".github/previews/cookie-banner-1.webp" width="380" alt="Cookie Banner 1: A bar along the foot"></a>
<br><b>Cookie Banner 1</b> · A bar along the foot
<br><a href="html/cookie-banner-1.html">HTML</a> · <a href="react/cookie-banner-1.tsx">React</a> · <a href="https://tailkits.com/ui/iframe/v2/cookie-banner/1/">Preview</a>
</td>
<td width="50%"></td>
</tr>
</table>

### Footer

[Footer](https://tailkits.com/components/categories/footer/) 2 of 12

<table>
<tr>
<td width="50%" valign="top">
<a href="https://tailkits.com/ui/iframe/v2/footer/1/"><img src=".github/previews/footer-1.webp" width="380" alt="Footer 1: Corner blooms"></a>
<br><b>Footer 1</b> · Corner blooms
<br><a href="html/footer-1.html">HTML</a> · <a href="react/footer-1.tsx">React</a> · <a href="https://tailkits.com/ui/iframe/v2/footer/1/">Preview</a>
</td>
<td width="50%" valign="top">
<a href="https://tailkits.com/ui/iframe/v2/footer/2/"><img src=".github/previews/footer-2.webp" width="380" alt="Footer 2: Signup row"></a>
<br><b>Footer 2</b> · Signup row
<br><a href="html/footer-2.html">HTML</a> · <a href="react/footer-2.tsx">React</a> · <a href="https://tailkits.com/ui/iframe/v2/footer/2/">Preview</a>
</td>
</tr>
</table>

## For coding agents

- **MCP server.** `https://tailkits.com/mcp` is free and open, with no account. Claude Code, Cursor,
  VS Code, Windsurf and other MCP clients search every section and element with it and get
  the real code of the free ones. In Claude Code:

  ```bash
  claude mcp add --transport http tailkits https://tailkits.com/mcp
  ```

  Other clients: [tailkits.com/mcp](https://tailkits.com/mcp/).
- **Claude Code plugin.** [tailkits/claude-plugins](https://github.com/tailkits/claude-plugins)
  adds the MCP server and a skill that builds a landing page from the sections, applies your
  DESIGN.md or shadcn theme, and checks accessibility.

## v1

[`v1/`](v1) keeps the 34 free sections of the first Tailkits UI, as tailkits.com
serves them at [tailkits.com/ui/free/v1/](https://tailkits.com/ui/free/v1/). They read a theme of their own:
see [v1/README.md](v1/README.md). Build a page from one version only.

## Tailkits UI Pro

A Tailkits UI plan unlocks all 400 sections and the multi-page templates, as HTML and React,
in the MCP server, the Claude Code plugin and the `@tailkits` registry. Yearly, or paid once:
[tailkits.com/ui](https://tailkits.com/ui/).

## License

The code in this repository is MIT licensed ([LICENSE](LICENSE)). The fonts are under the SIL
Open Font License 1.1 (`fonts/OFL-Newsreader.txt`, `fonts/OFL-Inter.txt`). Icons in the
elements' examples come from Lucide, under the ISC License
([elements/LICENSE-lucide.txt](elements/LICENSE-lucide.txt)). The pictures the sections and
elements load from tailkits.com, also seen in the previews above, are samples that show the
layout: replace them with your own.

Made by [Tailkits](https://tailkits.com/).
