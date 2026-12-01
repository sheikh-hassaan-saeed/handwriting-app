import { AUTHOR_INFO, type SEOPageConfig } from "@/lib/seo";
import { BABY_NAMES } from "@/lib/names";

/**
 * Per-name tracing pages. Each page is built from the actual letters in the
 * name: how each lowercase letter is formed, which letters are tall, which drop
 * below the line, which are easily reversed, and a suggested practice order.
 */

export const NAME_PAGE_LAST_UPDATED = "2026-12-01";

export function nameSlug(name: string): string {
  return `${name.toLowerCase()}-tracing-worksheet`;
}
export function namePath(name: string): string {
  return `/letter-tracing/name/${nameSlug(name)}`;
}
export function nameFromSlug(slug: string): string | undefined {
  if (!slug.endsWith("-tracing-worksheet")) return undefined;
  const raw = slug.slice(0, -"-tracing-worksheet".length);
  return BABY_NAMES.find((n) => n.toLowerCase() === raw);
}

type Family = "straight" | "curve" | "hump" | "slant" | "below";

/** Lowercase print formation (top-down, as most handwriting programs teach). */
const LETTERS: Record<string, { family: Family; how: string }> = {
  a: { family: "curve", how: "Start just below the middle line, curve up and round to the left like a c, close it, then pull a short straight line down on the right." },
  b: { family: "straight", how: "Pull a tall line from the top line down to the baseline, then go back up the same line and round out to the right to make the bump." },
  c: { family: "curve", how: "Start just below the middle line, curve up, round to the left and down, and finish open on the right." },
  d: { family: "curve", how: "Make a c-curve first, then go up to the top line and pull a straight line down to the baseline. Starting with the c keeps it from turning into a b." },
  e: { family: "curve", how: "Start halfway between the middle line and the baseline with a short line across, then curve up, round to the left and finish like a c." },
  f: { family: "straight", how: "Start just below the top line with a small hook to the left, pull straight down to the baseline, then cross it at the middle line." },
  g: { family: "below", how: "Make a c-curve, close it, then pull a line down below the baseline and hook it to the left." },
  h: { family: "hump", how: "Pull a tall line from the top line to the baseline, go back up to the middle line and make one hump down to the baseline." },
  i: { family: "straight", how: "Pull a short line from the middle line down to the baseline, then add the dot above it." },
  j: { family: "below", how: "Pull a line from the middle line down below the baseline, hook it to the left, then add the dot." },
  k: { family: "slant", how: "Pull a tall line down, then from the middle line slant in to the centre of the tall line and slant back out to the baseline." },
  l: { family: "straight", how: "Pull one straight line from the top line down to the baseline." },
  m: { family: "hump", how: "Pull a short line down, go back up and make two humps down to the baseline." },
  n: { family: "hump", how: "Pull a short line down, go back up and make one hump down to the baseline." },
  o: { family: "curve", how: "Start just below the middle line, curve round to the left all the way and close the circle where you started." },
  p: { family: "below", how: "Pull a line from the middle line down below the baseline, go back up and round out to the right, closing the bump at the baseline." },
  q: { family: "below", how: "Make a c-curve, close it, then pull a straight line down below the baseline." },
  r: { family: "hump", how: "Pull a short line down, go back up and make a small arch to the right, stopping just after the top of the arch." },
  s: { family: "curve", how: "Start just below the middle line, curve to the left, slide across to the right and curve back to the left at the baseline." },
  t: { family: "straight", how: "Pull a line from just below the top line down to the baseline, then cross it at the middle line." },
  u: { family: "curve", how: "Pull down from the middle line, curve along the baseline and back up to the middle line, then pull straight down." },
  v: { family: "slant", how: "Slant down from the middle line to the baseline, then slant back up." },
  w: { family: "slant", how: "Slant down, up, down and up again, like two v shapes joined together." },
  x: { family: "slant", how: "Slant from the top left down to the bottom right, then from the top right down to the bottom left." },
  y: { family: "below", how: "Slant down from the middle line to the centre, then from the other side make one long slant down below the baseline." },
  z: { family: "slant", how: "Go across along the middle line, slant down to the left, then go across along the baseline." },
};

const FAMILY_LABEL: Record<Family, string> = {
  straight: "straight-line letters",
  hump: "hump letters",
  curve: "curve (c-start) letters",
  slant: "slanted letters",
  below: "letters that drop below the line",
};
const FAMILY_SHORT: Record<Family, string> = {
  straight: "Straight line",
  hump: "Hump",
  curve: "Curve",
  slant: "Slant",
  below: "Below the line",
};
const FAMILY_ORDER: Family[] = ["straight", "hump", "curve", "slant", "below"];

const CAPITAL_GROUP: Record<string, string> = {
  E: "made only of straight lines", F: "made only of straight lines", H: "made only of straight lines",
  I: "made only of straight lines", L: "made only of straight lines", T: "made only of straight lines",
  C: "a single curve", G: "a curve with a short line", O: "a single closed curve", Q: "a closed curve with a short tail", S: "a double curve",
  A: "made of slanted lines", K: "a straight line with two slants", M: "straight lines and slants", N: "straight lines and a slant",
  V: "made of slanted lines", W: "made of slanted lines", X: "made of slanted lines", Y: "slants and a straight line", Z: "straight lines and a slant",
  B: "a straight line with two bumps", D: "a straight line with one big curve", J: "a line with a hook", P: "a straight line with one bump",
  R: "a straight line, a bump and a slant", U: "two lines joined by a curve",
};

const TALL = new Set("bdfhklt".split(""));
const BELOW = new Set("gjpqy".split(""));
const MIRROR: Record<string, string> = { b: "d", d: "b", p: "q", q: "p" };

export interface NameFacts {
  name: string;
  first: string;
  letterCount: number;
  lower: string[];
  unique: string[];
  tall: string[];
  below: string[];
  mirror: string[];
  doubles: string[];
  byFamily: { family: Family; letters: string[] }[];
}

export function nameFacts(name: string): NameFacts {
  const lower = name.toLowerCase().split("");
  const rest = lower.slice(1);
  const unique = Array.from(new Set(rest));
  const doubles: string[] = [];
  for (let i = 1; i < lower.length; i++) if (lower[i] === lower[i - 1] && !doubles.includes(lower[i])) doubles.push(lower[i]);
  return {
    name,
    first: name[0].toUpperCase(),
    letterCount: name.length,
    lower,
    unique,
    tall: unique.filter((c) => TALL.has(c)),
    below: unique.filter((c) => BELOW.has(c)),
    mirror: unique.filter((c) => MIRROR[c]),
    doubles,
    byFamily: FAMILY_ORDER.map((f) => ({ family: f, letters: unique.filter((c) => LETTERS[c]?.family === f) })).filter((g) => g.letters.length > 0),
  };
}

const list = (xs: string[]) =>
  xs.length <= 1 ? xs.join("") : `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}`;
const q = (c: string) => `"${c}"`;

/** Names to link to: same first letter first, then same length. */
export function relatedNames(name: string, count = 8): string[] {
  const sameFirst = BABY_NAMES.filter((n) => n !== name && n[0] === name[0]);
  const sameLength = BABY_NAMES.filter((n) => n !== name && n[0] !== name[0] && n.length === name.length);
  return [...sameFirst, ...sameLength].slice(0, count);
}

export function nameArticle(name: string): string {
  const f = nameFacts(name);
  const lowerLetters = f.unique;

  const letterRows = lowerLetters
    .filter((c) => LETTERS[c])
    .map((c) => `| ${c} | ${FAMILY_SHORT[LETTERS[c].family]} | ${LETTERS[c].how} |`)
    .join("\n");

  const capitalNote = CAPITAL_GROUP[f.first]
    ? `The capital ${f.first} is ${CAPITAL_GROUP[f.first]}, and like every capital it starts at the top line.`
    : `The capital ${f.first} starts at the top line, like every capital letter.`;

  const watch: string[] = [];
  if (f.tall.length) watch.push(`**Tall letters (${list(f.tall.map(q))}):** these reach all the way up to the top line. Children often stop them at the middle line, so point to the top line before each one.`);
  if (f.below.length) watch.push(`**Letters below the line (${list(f.below.map(q))}):** the tail drops below the baseline. Show where the tail stops before tracing.`);
  if (f.mirror.length) watch.push(`**Easily reversed (${list(f.mirror.map((c) => `${q(c)} and ${q(MIRROR[c])}`))}):** ${f.mirror.includes("d") ? "start d with a c-curve, then add the tall line. " : ""}${f.mirror.includes("b") ? "Start b with the tall line, then add the bump. " : ""}${f.mirror.includes("p") || f.mirror.includes("q") ? "p starts with the line, q starts with the curve. " : ""}Saying the first stroke out loud helps.`.trim());
  if (f.doubles.length) watch.push(`**Double letters (${list(f.doubles.map((c) => q(c + c)))}):** keep the same small gap between the two letters as between the others, so they don't touch or drift apart.`);
  if (watch.length === 0) watch.push(`Every lowercase letter in ${name} sits between the middle line and the baseline, which makes it one of the easier names to start with.`);

  const order = [`the capital ${f.first}`, ...f.byFamily.map((g) => `the ${FAMILY_LABEL[g.family]} (${list(g.letters)})`)];

  const lengthTip =
    f.letterCount <= 4
      ? `${name} is short, so a full row of the whole name works from the first day. Six to eight rows is plenty for one sitting.`
      : f.letterCount <= 6
        ? `${name} has ${f.letterCount} letters, a comfortable length. Start with three or four rows of the full name, and add rows as tracing gets smoother.`
        : `${name} has ${f.letterCount} letters, which is long for a beginner. Try tracing the first three or four letters on their own for a few days, then move on to the full name.`;

  return `## How to write the name ${name}

${name} has **${f.letterCount} letters**: a capital ${f.first} followed by ${list(f.lower.slice(1))}. ${capitalNote} The worksheet above repeats ${name} in dotted letters so a child can trace it row after row, with the first letter shown solid as a model and arrows for stroke direction.

## Letter-by-letter guide for ${name}

| Letter | Type | How to form it |
| :--- | :--- | :--- |
${letterRows}

## What to watch for

${watch.map((w) => `- ${w}`).join("\n")}

## A practice order for ${name}

Practise the letters in this order before tracing the whole name: ${list(order)}. Letters in the same group are formed in a similar way, so practising them together is easier than going left to right through the name.

${lengthTip} Keep sessions short, five to ten minutes, and stop while it is still fun.

## Print or cursive

Block print is the right start for preschool and kindergarten. For an older child who is learning joined writing, switch the font to cursive in the tool above to make a cursive ${name} tracing worksheet.
`;
}

export function nameConfig(name: string): SEOPageConfig {
  const f = nameFacts(name);
  const path = namePath(name);
  return {
    title: `${name} Name Tracing Worksheet: Free Printable PDF | HandwritingMaker`,
    description: `Free printable ${name} name tracing worksheet with dotted letters, stroke arrows and a letter-by-letter guide to writing ${name}. Print or cursive, PDF download.`,
    h1: `${name} Name Tracing Worksheet`,
    intro: `Print a free name tracing worksheet for ${name}. The name is repeated in dotted letters on handwriting lines, ready to trace, and you can change the rows, letter style and paper size before downloading the PDF.`,
    conclusion: `Print a fresh ${name} tracing sheet whenever the last one is used up. Once ${name} can trace the name smoothly, try writing it on plain lined paper without the dots.`,
    lastUpdated: NAME_PAGE_LAST_UPDATED,
    author: AUTHOR_INFO,
    faqs: [
      { q: `How many letters are in the name ${name}?`, a: `${name} has ${f.letterCount} letters: ${name.split("").join(", ")}.` },
      {
        q: `Which letters in ${name} are hardest to write?`,
        a: f.mirror.length || f.below.length || f.tall.length
          ? `Watch ${[...f.mirror, ...f.below, ...f.tall].filter((c, i, a) => a.indexOf(c) === i).map(q).join(", ")}. ${f.mirror.length ? "Letters such as b, d, p and q are easy to reverse. " : ""}${f.below.length ? "Letters with tails drop below the baseline. " : ""}${f.tall.length ? "Tall letters reach the top line." : ""}`.trim()
          : `All the lowercase letters in ${name} stay between the middle line and the baseline, so the capital ${f.first} is usually the trickiest part.`,
      },
      { q: `Can I make a cursive ${name} tracing worksheet?`, a: `Yes. Choose the cursive font in the tool above and the sheet redraws ${name} in joined script. Cursive suits children who already form print letters confidently.` },
      { q: "Is this worksheet free?", a: "Yes. There is no signup and no watermark. The sheet is made in your browser and downloads as a PDF you can print as often as you like." },
    ],
    relatedTools: [
      { name: "Name Tracing Worksheets (any name)", href: "/tools/name-tracing-generator" },
      { name: "Letter Tracing Worksheets", href: "/letter-tracing" },
      { name: "Kindergarten Writing Paper", href: "/notebook-paper/kindergarten" },
    ],
    relatedArticles: [
      { name: "How to Teach a Child to Write Their Name", href: "/blog/how-to-teach-a-child-to-write-their-name" },
      ...relatedNames(name, 4).map((n) => ({ name: `${n} Name Tracing Worksheet`, href: namePath(n) })),
    ],
    breadcrumbs: [
      { name: "Letter Tracing", href: "/letter-tracing" },
      { name: "Names", href: "/letter-tracing/name" },
      { name: `${name} Tracing Worksheet`, href: path },
    ],
  };
}
