# Translations

`dictionaries/en.ts` is the source language. `de.ts` and `fr.ts` must mirror its
shape exactly — the `Dictionary` type in `dictionaries.ts` widens every leaf of
`en.ts` to `string`, so a missing or misspelled key is a build error, not a
silent English fallback at runtime.

To add copy: add the key to `en.ts` first, then to `de.ts` and `fr.ts`. Never
inline user-visible text in a component.

Placeholders use `{braces}` and are filled by `interpolate()` in `config.ts`
(`"STEP {n}"`, `"CASE FILE {code}"`, `"DECLASSIFIED {eta}"`). They must survive
translation intact.

## Provenance

The German and French strings were ported from `i18n.js` in the design bundle
(`Cipher Division Escape Room/`), which keyed translations by their English
source string. Re-keying them semantically means copy edits no longer silently
drop a translation.

Not everything had an existing translation. The original map had no entries for
the `imageAlt` keys, the section `label` / aria strings, `missions.tag*`,
`missions.office*`, the testimonial attributions, or the footer opening hours;
French additionally lacked all ten FAQ answers and the testimonial quotes. Those
were written fresh and are the strings most worth a native-speaker pass.

## Deliberate decisions

Three cases where the port did not copy `i18n.js` verbatim. All three are
intentional — don't "fix" them without reading this first.

- **`nav.codeFiles`** — `SiteHeader.dc.html` hardcoded `code: 'FILES'` in all
  three language branches. It is a visible label rather than a fixed stencil
  like `LOC-A` or `BK-01`, so it is translated: `AKTEN` / `DOSSIERS`. This
  matches the original map's own `"CASE FILES" → "FALLAKTEN" / "DOSSIERS"`.

- **Quotation marks in `testimonials.*.quote`** — each locale uses its own
  convention: `“…”` (en), `„…“` (de, carried verbatim from `i18n.js`), `«…»`
  (fr). The German form came from the source data, so per-locale typography is
  the established pattern, not an inconsistency.

- **`cookies.details`** — `i18n.js` contained two different `"Details"` entries,
  and at runtime the later one shadowed the earlier. The cookie-banner sense is
  used here (`Details` / `Détails`); the booking-stepper sense — `Angaben` /
  `Coordonnées` — belongs to a step label and should be reintroduced under its
  own key when the Booking page is built.
