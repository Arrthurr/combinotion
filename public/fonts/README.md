# Timeless Grotesk font assets

Downloaded from the official Timeless website on 29 November 2026 for this
application. No application layout or stylesheet is changed by these assets.

## Installed files and official sources

- `TimelessSansVF.woff2` — unchanged official variable webfont, 211,828 bytes.
  Source: <https://www.timeless.co/_next/static/immutable/media/TimelessSansVF-s.p.02a91p5yxldkb.woff2>.
  This URL is preloaded by <https://www.timeless.co/type> and referenced by its
  public stylesheet, <https://www.timeless.co/_next/static/immutable/chunks/3b6r_jc06ny2a.css>.
  SHA-256: `353b3fbb75b8e9b927db12d520ff8d446d89c36897b47a90d70dbe36e9eeb23a`.
- `LICENSE-1.3.txt` — complete current license text from the main content of
  <https://www.timeless.co/type/license>, retaining its wording, copyright and
  section numbering. HTML presentation has been converted to plain text.
- `timeless-free-font-license-1.2.pdf` — original official PDF of the older license
  named inside the font, retained without modification.
  Source: <https://www.timeless.co/type/timeless-free-font-license-1.2.pdf>.

The official public TTF also exists at
<https://www.timeless.co/fonts/v2/TimelessSansVF.ttf> and has the same version,
axes and licensing notice; it is not duplicated here because WOFF2 is sufficient
for browser delivery. No separate Grotesk-only download was obtained. The
official font contains Grotesk as its `STYL=0` endpoint, not a substitute font.

## License and attribution

This application follows **Timeless Free Font License v1.3**, dated 24 October
2026, as offered publicly by the licensor. Section 8.4 expressly allows choosing
a later license version. Section 5.3 expressly permits embedding and distributing
the fonts with a work, including its public or private code repository; section
5.5 requires a copy of the contract when passing on the files. Section 5.6 says
no attribution is required. This is a free proprietary license, **not OFL or an
open-source license**. Do not redistribute these fonts as a standalone font
collection, modify or rename the font, or use it for AI training. See the complete
license for all terms.

**Version discrepancy:** the unchanged font's name record 13 still specifies
v1.2, and record 14 points at the current official license page. The retained
v1.2 PDF prohibits putting fonts in a public repository, whereas the licensor's
later v1.3 expressly permits distribution with an application and allows opting
into a later version. This installation relies on that later public v1.3 grant;
do not describe v1.2 alone as permitting repository distribution. Both notices
are retained, and the binary's embedded notice has not been edited.

Embedded copyright (name record 0):

> Copyright 2026 Timeless Ventures Private Limited, Chennai (timeless.co). All rights reserved.

Embedded manufacturer: **Timeless.co**. Embedded designers:
**Sandeep Prabhakaran & Samuel Oakes**. Official source: <https://timeless.co/type>.

The site's ordinary **Download** control opens an email-address form, but the
public font, public stylesheet and license URLs above return without a session,
personal details or a consent step. That email form was not submitted; no gated
terms were accepted. The emailed archive/custom-cut workflow was not used.

## Verified font metadata

- Format: WOFF2 containing TrueType outlines; font version
  `Version 1.094;Glyphs 4.1.1 (4108)`.
- Typographic family (name ID 16): `Timeless Sans`.
- Default full name: `Timeless Sans Grotesk Light`; default PostScript name:
  `TimelessSans-GroteskLight`. Do not interpret that default instance name as a
  single-weight static font.
- Units per em: 966. Glyph count: 663. Unicode cmap entries: 417.
- Axes from the font's `fvar` table:

  | Tag | Minimum | Default | Maximum | Meaning |
  | --- | ---: | ---: | ---: | --- |
  | `wght` | 300 | 300 | 800 | Weight |
  | `ital` | 0 | 0 | 100 | Upright at 0, italic endpoint at 100 |
  | `STYL` | 0 | 0 | 100 | Grotesk at 0, Sans endpoint at 100 |

- The theme's **400, 500 and 600 upright** weights are inside the actual variable
  range. The named Grotesk Regular instance is **420**, not 400; preserve the
  theme's authored 400 through interpolation rather than substituting 420.
  Grotesk Medium and Semibold are named instances at 500 and 600 respectively.
- Coverage includes Latin/Latin Extended, digits, common punctuation, and
  `₹ € £ ¥`. It is not a general multilingual font. The source has no Unicode
  cmap entry for ASCII caret `^` (U+005E); retain the authored `sans-serif`
  fallback for unsupported characters. No fallback font has been installed.

## UI integration to perform separately

Register the authored CSS alias and the **real** 300–800 weight range. The
vendor's own generated stylesheet advertises 100–900; do not copy that inaccurate
range. For example, add this to the application's existing font/style setup:

```css
@font-face {
  font-family: "Timeless Grotesk";
  src: url("/fonts/TimelessSansVF.woff2") format("woff2");
  font-style: normal;
  font-weight: 300 800;
  font-display: swap;
}
```

On the theme's actual typography consumers (including form controls where
applicable), retain `font-family: "Timeless Grotesk", sans-serif` and set:

```css
font-variation-settings: "STYL" 0, "ital" 0;
font-synthesis: none;
```

Continue using normal `font-weight: 400`, `500` and `600` in their existing role
tokens. Do **not** pin `"wght"` in `font-variation-settings`, which would override
those role weights. The nonstandard 0–100 `ital` axis must be pinned explicitly;
`font-style: normal` alone is not the Grotesk cut selection. `Timeless Grotesk` is
only the requested CSS family alias: the original font names and binary are
unchanged. No static instances, subsets or custom cuts have been generated.
