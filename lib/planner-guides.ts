import type { PlannerType } from "@/lib/plannerRender";

/** Display names for each planner type (used in headings and labels). */
export const PLANNER_NAMES: Record<PlannerType, string> = {
  daily: "Daily Planner",
  weekly: "Weekly Planner",
  monthly: "Monthly Planner",
  todo: "To-Do List",
  reading: "Reading Log",
  assignment: "Assignment Tracker",
  study: "Study Planner",
  habit: "Habit Tracker",
  journal: "Journal Page",
};

/**
 * Short guides shown under each planner tool: what is on the page, as the
 * renderer draws it, and how to use it. Keep in step with lib/plannerRender.ts.
 */
export const PLANNER_GUIDES: Record<PlannerType, string> = {
  daily: `
## What is on the page

The daily planner has a date line and a row of weekday letters (M T W T F S S) to circle, then two columns. On the left, **Today's Schedule** runs hour by hour from 6:00 AM to 9:00 PM. On the right are three **Top Priorities**, a ten-line **To-Do List**, an eight-glass **Water Intake** tracker and five lines for **Notes / Reminders**.

## How to use it

Fill it in the night before or first thing in the morning. Write the three things that must happen today under Top Priorities before anything else, then block time for them in the schedule. Everything else goes on the to-do list. At the end of the day, carry unfinished tasks to the next sheet instead of rewriting the whole list.

Print several copies at once and keep them in a folder or clipboard, so the next day's page is always ready. For planning a whole week at a glance, use the [weekly planner](/printables/weekly-planner) instead.
`,
  weekly: `
## What is on the page

The weekly planner has a "Week of" line and seven boxes, one for each day from Monday to Sunday, with four writing lines in each. A final box holds **Weekly Goals & Notes**.

## How to use it

Set it up on Sunday evening or Monday morning. Start with the goals box: two or three things you want to finish by the end of the week. Then add fixed appointments to their days, and spread the rest of the work across the week so no single day is overloaded. Four lines a day keeps the page realistic; if a day needs more, move some of it.

Pin the sheet where you will see it, or keep it at the front of a binder and use a [daily planner](/printables/daily-planner) page for busy days that need an hour-by-hour plan. For the bigger picture, the [monthly planner](/printables/monthly-planner) works alongside it.
`,
  monthly: `
## What is on the page

The monthly planner has lines for the month and year, a calendar grid of five rows by seven days with the weekdays across the top, and four lines for **Monthly Focus & Notes** at the bottom.

## How to use it

Write the month and year, then number the boxes so day 1 falls under the right weekday. Add fixed dates first: birthdays, bills, exams, appointments and school holidays. Use the notes lines for one or two goals for the month. Because the grid has five rows, a month that starts late in the week and runs to 31 days can spill into a sixth week; write those last dates in the first empty boxes of the top row.

Keep the page on the fridge or at the front of a planner binder, and copy each week's dates onto a [weekly planner](/printables/weekly-planner) for the day-to-day detail.
`,
  todo: `
## What is on the page

The to-do list has two columns of checkbox lines, 22 in each: **Tasks to Complete** on the left and **Personal / Habits** on the right.

## How to use it

Use the left column for work, school or household tasks and the right column for personal things such as exercise, calls to return or errands. Write each task as a small, clear action ("email the landlord about the heater" rather than "flat stuff"), and tick the box as soon as it is done.

When the page gets full, start a new one and copy over only the unticked items; that is also a good moment to drop tasks that no longer matter. For tasks tied to a time of day, the [daily planner](/printables/daily-planner) adds an hourly schedule.
`,
  reading: `
## What is on the page

The reading log has a line for the reader's name and a table of 17 rows with six columns: **Book Title**, **Author**, **Started**, **Finished**, a five-star **Rating** to colour in, and a **Done** checkbox.

## How to use it

Add a book when you start it, fill in the finished date when you close it, then colour in the stars. Children often enjoy the rating column most, and it gives you something to talk about: ask what earned the stars. Teachers can send one sheet home per term, and a full page of 17 books makes a natural point to celebrate.

For younger readers, fill in the titles together at first. When a child is ready to copy titles on their own, the sheet doubles as handwriting practice; the [handwriting practice](/handwriting-practice) page suggests sheets for building that skill.
`,
  assignment: `
## What is on the page

The assignment tracker has a line for the semester or grade and a table of 18 rows with six columns: **Subject/Class**, **Assignment Details**, **Due Date**, **Priority**, **Done** and **Grade**.

## How to use it

Add every assignment on the day it is set, with the due date, so nothing depends on memory. Mark priority by deadline and size, for example A for due this week and B for later. Tick Done when it is handed in, and fill in the grade when it comes back, so the sheet also shows how each class is going.

Keep it at the front of a school binder and check it each evening. For planning the study behind a big test, the [study planner](/printables/study-planner) breaks a subject into topics, and the [Cornell notes template](/cornell-notes) helps with the notes themselves.
`,
  study: `
## What is on the page

The study planner has a subject line and five sections: eight numbered **Core Study Topics / Concepts**, a **Pomodoro Focus Tracker** of 16 circles (each one is a 25-minute session to colour in), nine lines for **Notes & Study Summary**, ten lines for **Key Terms / Formulas / Rules**, and a ten-item **Revision Checklist & Tasks**.

## How to use it

Use one sheet per subject or per test. List the topics the test will cover, then write the key terms and formulas beside them as you revise. Work in 25-minute focused sessions with a short break after each, and colour one circle per session, which shows at a glance how much time each subject has had. Finish by writing a short summary in your own words and ticking off the revision checklist.

For taking the class notes you will revise from, the [Cornell notes template](/cornell-notes) puts questions and a summary on every page. The [assignment tracker](/printables/assignment) keeps deadlines in one place.
`,
  habit: `
## What is on the page

The monthly habit tracker has a month line and a grid of 15 rows, one per habit, with a checkbox for each day from 1 to 31.

## How to use it

Write one habit per row, as a small and specific action: "read 10 pages" works better than "read more". Tick the box each day you do it. After a week, the row shows the pattern plainly, including which days are hardest. Start with three to five habits rather than filling all 15; you can add more once those are steady.

At the end of the month, look at each row before starting a new sheet, and keep, change or drop each habit. For a written record alongside the ticks, the [journal page](/printables/journal-page) gives lined space for a few sentences a day.
`,
  journal: `
## What is on the page

The journal page has a date line and 28 writing lines, with nothing else to fill in, so it works for any kind of writing.

## How to use it

Use it for a daily diary, gratitude notes, a reading response, a dream log or free writing. If a blank page feels hard to start, write three things that happened today, one thing that went well and one thing to do differently tomorrow. Dating each page makes it easy to file the sheets in order in a binder.

Journaling by hand is also steady handwriting practice. If you want clearer lines for neater writing, the [lined paper generator](/notebook-paper) lets you choose the line spacing, and the [habit tracker](/printables/habit-tracker) pairs well with a daily journal.
`,
};
