import type { Metadata } from "next";
import PlatformLayout from "@/components/platform/PlatformLayout";
import CornellNotesGenerator from "@/components/CornellNotesGenerator";
import { SEO_DATA } from "@/lib/seo";
import { socialMeta } from "@/lib/social-meta";

const PATH = "/cornell-notes";
const config = SEO_DATA[PATH];

export const metadata: Metadata = {
  title: config.title,
  description: config.description,
  ...socialMeta(config.title, config.description, PATH),
  alternates: { canonical: PATH },
};

const article = `## How the page is divided

The sheet has four zones. A header band about 29 mm tall holds a title, a subject line and a date. Below it, the page splits into a narrow cue column on the left and a wide notes area on the right. A summary box runs across the bottom. With the default settings on A4, the cue column is about 57 mm wide (30% of the writing width), the summary box is about 54 mm tall (20% of the space below the header), and there is a 10.5 mm margin on each side.

## What you can change

- **Cue column width:** from 20% to 45% of the page. A wider column suits students who write full questions, while a narrower column leaves more room for notes.
- **Summary box height:** from 15% to 35%. Choose a taller box if you like to write a paragraph summary.
- **Line spacing:** from 18 px to 50 px, starting at 28 px (about 7.4 mm). Lower numbers give more lines; higher numbers suit larger handwriting.
- **Layout:** standard lined, dotted grid, graph grid, lined with cursive-style labels, or blank.
- **Header text:** change the title, subject and date text, or leave the placeholders to fill in by hand.
- **Paper:** A4 or US Letter, saved as a PDF or a PNG image.

## Cornell notes template for Google Docs or Word

If you take notes on a computer, you can build the same layout as a table:

1. Open a new document and set the page margins to about 1.5 cm (0.6 in).
2. Insert a table with **2 columns and 2 rows**.
3. Drag the middle border so the left column (cues) is about 30% of the width and the right column (notes) is about 70%.
4. Drag the bottom of the first row down until the table fills most of the page.
5. Select both cells in the second row and merge them into one cell. That is the summary box.
6. Type the headings "Cues", "Notes" and "Summary", and put the title and date above the table.

In **Google Docs**, use Insert > Table, then right-click the bottom row and choose Merge cells. In **Microsoft Word**, use Insert > Table, then Layout > Merge Cells. Save the file as your own template and make a copy for each lecture.

If you write by hand, the generator above is quicker: the proportions are already set, and the PDF prints ready to use.

## Which layout to choose

Lined is the default and suits almost everything. Dotted and graph layouts suit subjects with diagrams and equations, such as maths, physics and chemistry, because you can draw and write on the same page. Blank is for people who like to draw their own boxes and arrows. The cursive-labels layout prints the section names ("Cues / Questions", "Notes", "Summary") in a script font and suits younger students who are also practising cursive. See the [fonts page](/fonts) for what that font looks like.

## A worked example

For a 45-minute lesson, print one sheet per lesson, write the topic in the subject line, and take notes in the right-hand area during the lesson. Afterwards, write questions in the cue column that your notes would answer, and a two or three sentence summary at the bottom. To revise, cover the notes with a sheet of paper and try to answer each cue question from memory. The guide [what Cornell notes are, with a worked example](/blog/what-are-cornell-notes) shows a completed page and a review routine.

## Printing

Print at 100% or "Actual size", and check that the summary box is not clipped at the bottom edge. The same page works for meeting notes, and the [study planner](/printables/study-planner) is a good companion for revision.
`;

export default function CornellNotesPage() {
  return (
    <PlatformLayout path={PATH} config={config} contentMarkdown={article}>
      <CornellNotesGenerator />
    </PlatformLayout>
  );
}
