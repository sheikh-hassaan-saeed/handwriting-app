import type { Metadata } from "next";
import PlatformLayout from "@/components/platform/PlatformLayout";
import CursiveTattooPreview from "@/components/CursiveTattooPreview";
import { AUTHOR_INFO, type SEOPageConfig } from "@/lib/seo";
import { socialMeta } from "@/lib/social-meta";
import { SITE_URL } from "@/lib/constants";

const PATH = "/blog/cursive-tattoo-fonts";

const config: SEOPageConfig = {
  title: "Cursive Fonts for Tattoos: Preview Your Name in 8 Free Fonts | HandwritingMaker",
  description:
    "Type a name and see it in 8 free cursive fonts, large and small. Which scripts stay readable as tattoos, letter sizes artists suggest, and what each font's licence allows.",
  h1: "Cursive Fonts for Tattoos: Preview Your Name in 8 Free Fonts",
  intro:
    "Type a name or short phrase to see it in eight free cursive fonts, each shown large and small. The small version shows which scripts keep their loops open when the letters are tiny, which matters more for a tattoo than how a font looks on screen.",
  conclusion:
    "Pick two or three fonts that still read at the small size, print the name at the size you plan to get, and take the printout to your artist, who can adjust spacing and line weight for your skin.",
  lastUpdated: "2026-12-30",
  author: AUTHOR_INFO,
  faqs: [
    {
      q: "Which cursive font lasts best as a tattoo?",
      a: "Fonts with thicker, even strokes and open loops, such as Playball or Dancing Script in this preview, keep their shape longer than very thin, high-contrast scripts. Size and placement matter as much as the font.",
    },
    {
      q: "How big should cursive lettering be for a tattoo?",
      a: "One tattoo studio suggests script lettering about 7 to 10 mm tall as a starting point, and more for fine line work. Your artist will set the final size for your skin and placement.",
    },
    {
      q: "Can I use these fonts for a tattoo for free?",
      a: "Yes. Seven of the eight fonts are released under the SIL Open Font License and one, Homemade Apple, under the Apache License 2.0. Both are free licences that allow personal and commercial use.",
    },
    {
      q: "Should I use a font or real handwriting?",
      a: "A font gives even, predictable letters. Real handwriting is unique but uneven, so it usually needs to be larger. For a loved one's writing, see the guide to handwriting tattoos.",
    },
  ],
  relatedTools: [
    { name: "Signature Maker", href: "/signature-generator" },
    { name: "Calligraphy Guidelines Generator", href: "/calligraphy" },
    { name: "Handwriting Fonts Used on This Site", href: "/fonts" },
  ],
  relatedArticles: [
    { name: "Handwriting Tattoos: How to Turn a Loved One's Handwriting into a Tattoo", href: "/blog/handwriting-tattoo" },
  ],
  breadcrumbs: [
    { name: "Blog", href: "/blog" },
    { name: "Cursive Fonts for Tattoos", href: PATH },
  ],
};

export const metadata: Metadata = {
  title: config.title,
  description: config.description,
  ...socialMeta(config.title, config.description, PATH, "article"),
  alternates: { canonical: `${SITE_URL}${PATH}` },
};

const article = `
## What makes a cursive font work as a tattoo

A font that looks elegant on a screen can blur on skin, because tattoo ink spreads very slightly over the years and the small gaps inside letters fill in first. One tattoo studio suggests script lettering about 7 to 10 mm tall as a starting point, with fine line script needing the most room ([Tattoora](https://www.tattoora.com.au/blogs/how-small-can-tattoo-lettering-be)). Within that, four things decide whether a script holds up:

- **Stroke weight.** Thicker, even strokes keep their shape. Very thin hairlines next to thick swells (high contrast) look refined but the thin parts fade first.
- **Open loops.** The holes in e, l, a and o need to stay open. Fonts with small, tight loops close up sooner.
- **Height of the small letters.** Some scripts have tiny lowercase letters under tall capitals, so the lowercase has to be enlarged a lot to reach a safe size.
- **Plain capitals.** Ornate capitals can be misread. In several fonts below, a capital I looks like a J or an L.

## The 8 fonts compared

These notes come from setting the name "Isabella" (which has the loops that close up first: b, e, l and a) in each font, large and small, in the preview above.

| Font | Style | At the small size | Best for |
| :--- | :--- | :--- | :--- |
| Playball | Bold, heavy brush script | Stays the clearest; loops remain open | Small names, wrist and ankle placements |
| Dancing Script | Medium-weight, casual and bouncy | Readable; loops stay open | Names and short words at most sizes |
| Alex Brush | Brush script with swashes | Lowercase readable; the capital I reads like a J | Names that don't start with I or J |
| Allura | Light, narrow, flowing | Tight loops start to close | Medium sizes and up |
| Homemade Apple | Wide, irregular, handwritten | Readable, but the capital I reads like an L | A loose handwritten look, larger sizes |
| Great Vibes | Formal, high contrast, tall capitals | Lowercase becomes very small; capital I reads like a J | Larger pieces where the flourishes have room |
| Pinyon Script | Copperplate, strong slant, very thin hairlines | Hairlines go faint | Large pieces only |
| Sacramento | Thin, even, rounded monoline | Strokes go faint | Large pieces only |

Your own name may behave differently: a name with several loops (ll, ee, b, k) needs more room than one with mostly round letters. Type it into the preview and check the small row.

## Names: long or short, capitals and spacing

- **Short names can go smaller.** "Mia" fits a wrist at a readable size; "Elizabeth" in the same space has to shrink, so it may need the forearm.
- **Check the first capital.** If the capital looks like a different letter in your chosen font, ask your artist to use a simpler capital or the capital from another font.
- **Watch double letters.** A pair like "ll" or "tt" can merge into one shape when small. Slightly wider letter spacing helps.
- **Test at real size.** Print the name at the size you plan to get, hold it against the spot and look from arm's length. If you have to squint, go bigger.

## What the licences allow

Seven of the fonts are published under the SIL Open Font License and one, Homemade Apple, under the Apache License 2.0, as listed on Google Fonts. Both are free licences that allow personal and commercial use, so you can use any of these fonts as the basis for a tattoo design. Fonts from paid font shops have their own licences, so check them before buying one for a tattoo.

## Getting a clean file to your artist

1. Choose your font and the exact wording, and check the spelling letter by letter.
2. Make a clean image of the text. The [signature maker](/signature-generator) sets text in six of these fonts (Great Vibes, Playball, Sacramento, Pinyon Script, Allura and Alex Brush) and exports a transparent PNG.
3. Bring the image and your printed size test to the consultation. A good lettering artist will adjust spacing, line weight and any awkward capitals so the design works on skin.

A typed font gives even, predictable letters. If you would rather wear someone's real writing, the guide to [handwriting tattoos](/blog/handwriting-tattoo) covers scanning, cleaning and sizing a loved one's handwriting. To see these and the site's other handwriting fonts side by side, visit the [fonts page](/fonts).
`;

export default function CursiveTattooFontsPage() {
  return (
    <PlatformLayout path={PATH} config={config} contentMarkdown={article}>
      <CursiveTattooPreview />
    </PlatformLayout>
  );
}
