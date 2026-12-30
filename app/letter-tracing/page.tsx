import type { Metadata } from "next";
import PlatformLayout from "@/components/platform/PlatformLayout";
import LetterTracingGenerator from "@/components/LetterTracingGenerator";
import { SEO_DATA } from "@/lib/seo";
import { socialMeta } from "@/lib/social-meta";

const PATH = "/letter-tracing";
const config = SEO_DATA[PATH];

export const metadata: Metadata = {
  title: config.title,
  description: config.description,
  ...socialMeta(config.title, config.description, PATH),
  alternates: { canonical: `${PATH}` },
};

const article = `
## What letter tracing teaches

Tracing dashed or dotted letterforms builds the fine motor control a child needs before they can write freehand. Following a fixed outline trains the hand to move in the correct stroke order, which is why tracing usually comes before copying, and copying comes before independent writing.

## Uppercase, lowercase and the full alphabet

Some letters, like b, d, p and q, are often reversed by early writers because their shapes mirror each other, so it helps to practise uppercase and lowercase forms side by side rather than in isolation. Use the [alphabet letter tracing worksheets](/tools/alphabet-tracing-generator) to drill the full A to Z set, or the tool above to focus on the few letters a child is struggling with.

## Single-letter tracing worksheets (letter A and beyond)

A page that repeats one letter is the easiest way to start. Type "Aa" in the box above for a letter A tracing worksheet, turn on picture support to add a picture cue at the top, and set how many rows to print. Do the same for B, C and the rest, one letter a day or one a week. The first letter of each row can be shown solid as a model, with the dotted copies to trace after it, and stroke arrows show which way the pencil should move.

## Letter tracing sheets for kindergarten and preschool

Preschoolers usually do best with large, bold letters, few rows, and a picture cue. Kindergarteners can handle more rows per page and both uppercase and lowercase. Keep sessions short, five to ten minutes, and stop while the child is still enjoying it. When a page of one letter is easy, move to small groups of letters with similar strokes, then to short words and names.

## From letters to names and sentences

Once individual letters are steady, a child's own name is usually the most motivating next word to trace. The free [name tracing worksheets](/tools/name-tracing-generator) generator takes any name and repeats it down the page. There are also ready-made [name tracing worksheets for popular names](/letter-tracing/name), each with a letter-by-letter guide. For older children ready for whole phrases, the [Sentence Tracing Generator](/tools/sentence-tracing-generator) applies the same dotted guides to sentences and copywork. For numbers, the [number tracing worksheets](/number-tracing) work the same way.

## Printing letter tracing pages

Pick A4 or US Letter in the tool to match your printer paper, and print the PDF at 100% ("Actual size") so the guidelines keep their spacing. Ordinary printer paper works fine. Slipping a page into a clear sheet protector and tracing with a dry-erase marker lets a child reuse the same sheet many times.

## Pairing tracing with the right paper

Young writers need more vertical room than older students. The [kindergarten writing paper](/notebook-paper/kindergarten) preset has tall three-line rows to match, and once a child moves from tracing to writing on their own, the [handwriting practice sheets](/handwriting-practice) pick up where tracing leaves off. For a step-by-step plan, read [how letter tracing fits into learning to write](/blog/how-letter-tracing-helps).
`;

export default function LetterTracingPage() {
  return (
    <PlatformLayout path={PATH} config={config} contentMarkdown={article}>
      <LetterTracingGenerator />
    </PlatformLayout>
  );
}
