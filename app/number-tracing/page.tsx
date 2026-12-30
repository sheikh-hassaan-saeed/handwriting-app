import type { Metadata } from "next";
import PlatformLayout from "@/components/platform/PlatformLayout";
import LetterTracingGenerator from "@/components/LetterTracingGenerator";
import { SEO_DATA } from "@/lib/seo";
import { socialMeta } from "@/lib/social-meta";

const PATH = "/number-tracing";
const config = SEO_DATA[PATH];

export const metadata: Metadata = {
  title: config.title,
  description: config.description,
  ...socialMeta(config.title, config.description, PATH),
  alternates: { canonical: `${PATH}` },
};

const article = `
## Making a number tracing worksheet

Type the numbers into the box with a space between each one, or tap a preset: 0 to 9, 1 to 10, 11 to 20 or 1 to 5. Each row repeats what you typed across the line, so a single number such as 4 fills the page with 4s, and "1 2 3 4 5" gives a counting row.

- **Counting picture:** the box at the top shows the first number with the same number of dots, so a child can count them before tracing. Turn it off for a plainer page with more rows.
- **First number solid:** each row starts with one dark number to copy from, then dotted ones to trace.
- **Start dots:** a small green dot sits at the top of each number, as a reminder that every number starts at the top.
- **Style and size:** dotted, outline or faint solid numbers, 5 to 12 rows, A4 or US Letter.

## What children are expected to write

In the US, the Common Core kindergarten standard asks children to "write numbers from 0 to 20" and to match a written numeral to a group of objects ([standard K.CC.A.3](https://www.thecorestandards.org/Math/Content/K/CC/)). Many preschoolers start by tracing large numbers from 1 to 5 or 1 to 10; kindergarten adds 11 to 20 and smaller writing on lines.

A sensible order is to start with the numbers built from straight lines (1, 4 and 7), then the curved ones (0, 6, 9, 3, 2, 5 and 8). Teen numbers come last, because they are two digits a child already knows, written side by side.

## How to form each number

Every number starts at the top. Say the cue out loud while your child traces; the same words each time help the movement stick.

| Number | How to form it | Cue to say |
| :--- | :--- | :--- |
| 0 | Start at the top, curve round to the left and all the way back up to the start | "Round and close" |
| 1 | Start at the top and pull one straight line down | "Straight down" |
| 2 | Start at the top left, curve up and round to the right, slant down to the bottom left, then go across | "Round, slide, across" |
| 3 | Start at the top left, curve round to the middle, then curve round again to the bottom | "Round to the middle, round to the bottom" |
| 4 | Pull down from the top to the middle, go across to the right, then lift and draw a long line down through it | "Down, across, lift, down" |
| 5 | Pull a short line down, curve round to the right for the belly, then lift and add the flat top | "Down, round, hat on top" |
| 6 | Start at the top right, curve down and round to the bottom, then loop up to close the circle | "Down and loop" |
| 7 | Go across the top, then slant down to the bottom | "Across and slant" |
| 8 | Start at the top, curve left into an S, then curve back up to where you started | "Make an S, go home" |
| 9 | Start at the top right, curve round to the left to make a circle, then pull a line straight down | "Circle, then down" |

Ten and the teen numbers are written as two digits: a 1, a small gap, then the second digit. Teen numbers are said with the ones first ("seven-teen") but written with the 1 first, so 71 for 17 is a common slip. Point at each digit, left to right, as you say the number.

## Backwards numbers

Children often write 2, 3, 5, 7 and 9 facing the wrong way. Pediatric occupational therapists treat this as a normal stage: reversals are considered developmentally appropriate until about the end of second grade, and are worth mentioning to a teacher or therapist if they are still frequent after age 8 ([Bright Horizons OT](https://brighthorizonsot.ca/letter-number-reversals/)).

What helps:

- **One number at a time.** Make a sheet of just the reversed number, such as a page of 3s, rather than mixing it with others.
- **Start at the dot.** Most backwards numbers begin in the wrong place. Before tracing, point to the green start dot and say where the line goes next.
- **Big first, small later.** Draw the number in the air with a straight arm, or on a wall-mounted sheet, before tracing it on paper.
- **Keep it short.** Two or three rows, done well, are better than a full page done in a hurry.

## Printing

Choose A4 or US Letter to match your printer paper, and print the PDF at 100% or "Actual size" so the guidelines keep their spacing. A sheet slipped into a clear plastic sleeve can be traced with a dry-erase marker and wiped clean for the next day. When the numbers look steady, the [letter tracing worksheets](/letter-tracing) and [name tracing worksheets](/tools/name-tracing-generator) use the same lines, and the [kindergarten writing paper](/notebook-paper/kindergarten) is the next step for writing numbers without dots. Grip matters too: the guide to [pencil grip stages](/blog/pencil-grip-for-kids-stages-and-fixes) explains what is typical at each age.
`;

export default function NumberTracingPage() {
  return (
    <PlatformLayout path={PATH} config={config} contentMarkdown={article}>
      <LetterTracingGenerator mode="numbers" />
    </PlatformLayout>
  );
}
