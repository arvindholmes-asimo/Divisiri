---
name: divisiri-deck-redesign
description: Redesign a Divisiri product deck (image-only .pptx in /Presentation) into the house style - quote, problem, solution, ingredients, USP, composition, FAQ, quality - with the product photo from assets/images/products-uniform. Use when asked to redesign, restyle or rebuild a product presentation, or to apply the "redesigned" Healogen format to another product.
---

# Divisiri deck redesign

Turns an original product deck (every slide is a picture) into the house-style deck defined by
`Presentation/redesigned/Healogen_redesigned.pptx`. Content is read off the original slides into one
`deck.json`; `build_deck.js` does all the layout, so every deck looks identical.

Setup once: `cd .claude/skills/divisiri-deck-redesign && npm install` (installs pptxgenjs, image-size).
Needs macOS (QuickLook renders previews), python3 with Pillow, node.

## Workflow

1. **Extract** (replace paths):
   `python3 -I scripts/extract_deck.py "Presentation/<Deck>.pptx" <work>/<Deck>`
   Creates `media/` (all images as PNG), `slides/slide-NN.png` (render of each original slide),
   `jar.png` (product photo, matched from `assets/images/products-uniform`), `manifest.json`.
2. **Read** every `slides/slide-NN.png` with the image viewer. Original decks follow one order:
   logo cover, quote (portrait + text), product intro (jar + title), problem infographic,
   solution infographic, mechanism / ingredient-roles infographic, USP graphic (3 claims),
   composition table, FAQ table, quality and safety. Some decks have extra or missing slides; follow the deck.
3. **Write `<work>/<Deck>/deck.json`** following `templates/deck.example.json` (Healogen) and the schema below.
4. **Build**: `node scripts/build_deck.js <work>/<Deck>/deck.json "Presentation/redesigned/<Deck>_redesigned.pptx"`
5. **QA**: `python3 -I scripts/render_slides.py <pptx> <work>/<Deck>/outprev`, then view every PNG.
   Fix overflow, clipped or wrapped text by editing deck.json (shorten, split a long table in two), rebuild.
   QuickLook swaps Calibri for a serif font, so judge layout and spacing, not the typeface.

## Slide order (the flow)

cover, quote, problem (image_points), solution (image_points), ingredients (cards), usp, composition (table),
faq (table, style faq), quality (rows). Quote leads, then problem, solution, product, USP; reference tables follow.
Keep that order unless the source deck lacks a slide. Skip a slide the source does not have; never invent one.

## deck.json schema

Top level: `product`, `tagline`, `brandColor` (hex of the product name colour, taken from the jar label, default C8383F),
`jar` ("jar.png"), `slides[]`. Image paths are relative to deck.json.

| type | fields | notes |
|---|---|---|
| `cover` | none | logo, product name in brandColor, tagline, orange rule |
| `quote` | `image` (portrait), `text`, `author` | Georgia italic quote, orange rule |
| `image_points` | `title`, `subtitle`, `image` (infographic), `points[]` (3-5), `panelTitle?` | infographic left, Key points card right |
| `cards` | `title`, `subtitle`, `cards[{title, value?, text}]` (1-8) | accent bars alternate orange / blue |
| `usp` | `title?` (default "Why <product>"), `points[]` (1-5) | jar photo left, navy panel, numbered circles |
| `table` | `title`, `subtitle`, `columns[]`, `rows[][]`, `colW?`, `note?`, `style?` | max ~16 rows per slide; `style:"faq"` = bold navy question column |
| `rows` | `title`, `subtitle?`, `rows[{heading, text}]` (1-4) | stacked cards, blue / orange / green bars |

## Content rules (health and regulatory content)

- Copy text and numbers from the source verbatim: doses, % RDA, CFU, certification names and numbers, FAQ answers.
  Do not paraphrase claims, add claims, or fill gaps. If a value is unreadable, write `[unclear]` and report it.
- Keep safety wording in full ("Consult a physician...", "Intended for use under the guidance of a qualified healthcare professional").
- Key-points bullets summarise what the infographic itself says; no outside medical facts.
- Certifications and approvals come only from the source deck; flag them in the report so the owner can verify them
  (PRODUCT.md: certifications are published only after verification).
- Keep DiviSiri brand: logo, tagline "Holistic Care. Healthier Life", blue / orange palette, Calibri + Georgia.

## House style tokens (what build_deck.js encodes)

Navy 0B2A5B, blue 0B52C4, orange E27F18, green 1B6B0A, page F4F7FB / white, card F4F7FB with D5DDEA border,
text 1F2A44, muted 5B6882, product-name colour = brandColor. 16:9 (13.33 x 7.5 in). Left bar blue with orange top segment
(0.25 wide). Title 30pt bold navy at y 0.35 (shrinks for long titles), subtitle 15pt muted at y 1.0, header logo top right
(11.26, 0.26), footer line at y 7.0 with "Divisiri | Holistic Care. Healthier Life" and page number.
Change styling in `scripts/build_deck.js`, never per deck.

## Lessons from the first 21-deck run

- Original slides crop their pictures (`a:srcRect`). `extract_deck.py` writes a `*_crop_sN.png` copy for each cropped picture:
  use those files. The quote portrait is cropped 2.4% top and bottom, which removes a thin black edge, and DailyVit's
  infographic hides another product's jar by cropping. Uncropped media can show the wrong product or stray edges.
- Never paint out or drop limitation, caution or safety panels inside an infographic (Charcoal Pro has a "Clinical limitations"
  panel). If it looks unsuitable for a customer deck, keep it and flag it to the owner.
- `[unclear]` in a table cell means the source was unreadable; it is a draft marker, so list each one in the hand-over report.
- Keep source typos verbatim but list them (e.g. "tablets" for a capsule product, "aboved above 30 years").
- Product-name colour is one colour; two-colour names (Herbo/some, Power/Fresh) take the dominant one.
- `usp` fits short claims; long copy goes in a `cards` or `rows` slide instead. `table` notes over about 170 characters wrap to two lines.

## Known limits

- Product photos are the supplied 720 px renders with a grey backdrop; they are placed in a white framed card.
- Decks whose slides carry real text (CordyVital, MenMaxx, MomVit, OMEGASEA, PowerFresh+, VitaDK7) expose it in manifest.json.
- Tables over about 16 rows must be split across two slides (title "(1/2)", "(2/2)").
