# AURUM theme system

**Status: Half-baked**

AURUM translates the reference report into a reusable web theme. The cover uses ivory paper, a stepped shoulder, an angled foot, two fine foil edges and gold wire ornaments. The briefing carries the same typography, paper, rules and icon strokes into a denser reading layout.

## Start

Open **AURUM_Theme.html** in a browser. Switch between **Report cover**, **Briefing** and **Theme guide**. The guide exports the same stylesheet and token map included here. All three views work offline. Print uses the currently selected view.

For your own page, copy **aurum.css**, load it once and place your content inside **sn-theme**. The font, seal, grain and three cover frames are embedded in the stylesheet. A component can live inside an existing app.

For a repository or Codex handoff, use **aurum.project.css** with the **artwork** and **fonts** folders alongside it. It contains the same CSS with short, editable asset paths. Load one stylesheet per project. **AURUM_Material_Plate.png** gives designers a visual reference.

```html
<link rel="stylesheet" href="aurum.css">
<main class="sn-theme">
  <article class="sn-paper sn-panel">
    <div class="sn-label">Executive briefing</div>
    <h1 class="sn-heading">Supplier review</h1>
    <p>Two decisions are due before the next purchasing meeting.</p>
    <details class="sn-detail">
      <summary>Decision notes</summary>
      <p>Confirm the delivery window before approving the order.</p>
    </details>
  </article>
</main>
```

## Components

| Use | Classes or source |
| --- | --- |
| Full report cover | Copy the section named `cover` from the HTML source and its icon sprite. The outer `sn-folio sn-cover` supplies the responsive frame. Place it on a `sn-night` surround. |
| Brand | `sn-brand`, `sn-seal`, `sn-brand__name`, `sn-brand__descriptor` |
| Type | `sn-display`, `sn-heading`, `sn-subhead`, `sn-label` |
| Metals | `sn-foil` for large lettering, `sn-ornament` for the short rule and diamond |
| Paper and cards | `sn-paper`, `sn-panel`, `sn-inset` |
| Metadata | A `dl.sn-meta` containing `div.sn-meta__row` groups. Each `dt` holds an optional icon and a `span.sn-label`. The `dd` holds its value. |
| Quotation | `blockquote.sn-quote.sn-inset` containing a decorative `sn-quote__mark` and a paragraph |
| Inputs and actions | `sn-field` wrapping a label and input or select. `sn-button` for primary actions, `sn-button sn-button--secondary` for secondary actions, `sn-text-action` for inline navigation. |
| Reading and data | `sn-table` on a semantic table. `sn-detail` on a native details/summary pair. |
| Line icons | Copy the inline SVG symbol definitions from the preview once. Use `<svg class="sn-icon" aria-hidden="true"><use href="#sn-i-calendar"/></svg>` next to a text label. |

## Visual decisions

- Use ordinary ink for facts, bronze for icons and short labels, and champagne highlights for the foil. This preserves legibility on ivory.
- Set large uppercase report titles in the embedded Latin Modern Roman 17. The CSS family alias is **Aurum Roman**. Use the sans-serif stack for dates, facts, tables and actions.
- Use the 4–64 px spacing scale, a 3 px radius on panels and controls, and shallow top-left lighting. Keep ornament in the margins.
- The cover responds to its container. At 900 px it uses a narrower frame. At 670 px the metadata stacks below the title and the footer simplifies.
- Use the report cover for a major opening page. Use quiet paper, bronze section headings and thin dividers for content-heavy views. Keep long body paragraphs and table values in flat ink.

## Customize

**aurum.tokens.json** lists the CSS custom properties and their exact values. For a local variation, override properties on the same element that carries the theme class.

```css
.sn-theme.project-brief {
  --sn-bronze: #694c21;
  --sn-radius: 2px;
}
```

The illustrated cover frames have their own material gradients. For a recolored cover, edit the three SVGs in **artwork** and point the corresponding CSS properties to your versions. The same properties accept artwork hosted with your project.

```css
.sn-theme.project-brief {
  --sn-frame-wide: url("artwork/frame-wide.svg");
  --sn-frame-medium: url("artwork/frame-medium.svg");
  --sn-frame-narrow: url("artwork/frame-narrow.svg");
  --sn-seal-image: url("artwork/seal.png");
}
```

The **artwork** folder includes separate editable vector frames, the line-icon sprite, the seal extracted from the supplied image, and a seamless grain tile. **licenses** contains the embedded font's license and attribution. The ACME negotiation text is illustrative.
