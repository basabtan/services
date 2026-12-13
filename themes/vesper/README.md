# Facet Vesper

[Open the standalone preview](Vesper.html) locally. Select a stone, move over the glass, then open **Inspect stone**. The preview also exports the same CSS, JavaScript and tokens provided here. It runs offline.

Vesper takes Facet Jewel into evening light. Josefin Sans, small mono labels, a two-corner chamfer, thin spectral edges and a short hover lift carry over. The canvas is indigo, panels are smoked crystal, and controls catch a strip of platinum. Each stone has a specific job.

| Stone | Token | Use |
| --- | --- | --- |
| Amethyst | `--fv-violet` | Current selection |
| Sapphire | `--fv-blue` | Navigation |
| Citrine | `--fv-gold` | Attention |
| Ruby | `--fv-rose` | Exception |
| Diamond | `--fv-ice` | Reference |

## Use the theme

Load [vesper.css](vesper.css) and optionally [vesper.js](vesper.js). The stylesheet is scoped to `data-look="vesper"`. Choose an accent on a container with `data-stone`. The root defaults to amethyst. See [the token file](vesper.tokens.json) for exact values and [the stone artwork](stones/) for transparent, original renders.

```html
<link rel="stylesheet" href="vesper.css">
<section id="study" class="fv-canvas" data-look="vesper" data-stone="blue">
  <button type="button" id="origin" class="fv-panel" data-refract
          aria-controls="detail" aria-haspopup="dialog">Inspect sapphire</button>
  <dialog id="detail" class="fv-panel" aria-labelledby="name">
    <h2 id="name">Sapphire</h2>
    <p>The blue edge follows the current destination.</p>
    <button type="button" id="close-stone" class="fv-button" autofocus>Close</button>
  </dialog>
</section>
<script src="vesper.js"></script>
<script>
  const study = document.querySelector('#study')
  const stopLighting = FacetVesper.mount(study)
  const stopDossier = FacetVesper.bindDossier(
    study.querySelector('#origin'),
    study.querySelector('#detail'),
    study.querySelector('#close-stone')
  )
</script>
```

Keep the trigger in its original layout. The native dialog grows from the trigger in 360 ms and returns in 270 ms. Escape, the close button and a click on the backdrop dismiss it. Focus returns to the trigger. The fourth argument to `bindDossier` is an optional callback to populate the panel before opening. Call the returned cleanup functions when removing a view.

## Lighting and movement

- Use `fv-panel` for glass and `fv-button` for a solid platinum action. Add `data-refract` to interactive surfaces. The CSS reserves the panel's after pseudo-element for the moving highlight.
- The pointer sets a local reflection and exposes `--fv-dx` and `--fv-dy` for small, decorative shifts. Updates run at most once per animation frame. Touch uses the press response without pointer tracking. Use `data-static` on decorative surfaces to skip the flash.
- A panel lifts 3 px in 220 ms, settles in 85 ms under pressure and catches a short reflection on activation. Reduced motion and `data-motion="off"` keep the state change without travel.
- Limit each panel to one accent. Use a visible text label and a semantic selected state alongside color. Keep body text on the dark base. Retain the native button and dialog interactions.
- The standalone page includes local subsets of Josefin Sans, IBM Plex Sans and IBM Plex Mono with their SIL Open Font License notices. The reusable stylesheet uses the host's fonts with system fallbacks and makes no network requests.

## Files

The preview is a single file. Only the stylesheet is needed for the materials. The script adds the pointer response and dialog motion. For a packaged installation the import path is `@basabtan/repair-report/themes/vesper/vesper.css`.
