---
name: wordpress-confidence-report
description: Create a Southern Focusnews WordPress confidence-index report from a supplied Word document and portrait image URL, using the April 2026 page as a layout template.
---

# Create a WordPress confidence report

Use this skill when the user supplies a Word report and asks for a new Southern Focusnews confidence-index page. The usual inputs are the Word document, a portrait image (optional if its URL is already provided), and the portrait image URL.

## Inputs and output

- Read the Word document supplied in the current request or identify the specified local document.
- Use the portrait URL provided by the user for the report author image. If no URL is provided, ask for it; do not guess or substitute another image.
- Use `wordpress confident/wordpress-confidence-index-apr-2026.html` as the **layout and styling template only**.
- Create a new WordPress HTML fragment in `wordpress confident/` named `wordpress-confidence-index-<mon>-<year>.html`, where `<mon>` is the lowercase three-letter English month and `<year>` is the Gregorian year (for example, October 2569 BE becomes `oct-2026`).
- Set the visible eyebrow label to `confidence-index-<mon>-<year>` (for example, `confidence-index-oct-2026`).
- Do not overwrite an existing report for the same period without the user's approval.

## Workflow

1. Identify and extract the report's period, title, survey population/area, index values, indicator table, analysis, and recommendations from the Word document. Prefer the document's tables for numeric data and preserve its units and wording where practical.
2. Resolve a Buddhist Era year to Gregorian by subtracting 543. Use the reporting period in the source, not the current date, to name and label the page. If the period or year is unclear, ask the user.
3. If the Word document contains conflicting figures or inconsistent calculations, identify the exact conflict and ask the user which value to use before publishing it in the page. Do not silently choose, infer, or reconcile source figures.
4. Copy the April template to the new output file. Preserve its responsive layout, visual design, accessibility features, WordPress-ready fragment structure, and logo. Replace all report-specific copy, data, dates, graphics, and recommendations with information from the supplied Word document; never carry over April's report content as if it applied to the new period.
5. Replace the author portrait URL with the exact URL provided by the user. Keep the existing logo URL unless the user supplies a different one.
6. Update the CSS wrapper and every scoped selector to `.sf-confidence-<mon>-<year>` so the page's styles remain isolated from the WordPress theme. Update the eyebrow to `confidence-index-<mon>-<year>`.
7. Keep scores, comparisons, charts, accessible descriptions, table values, insights, and narrative consistent with the source. Calculate month-to-month differences from the source values and verify the arithmetic. Do not invent causes, survey details, quotations, or recommendations.
8. Save only the new report unless the user explicitly asks to change the template or another file.

## Before finishing

- Check the new file exists in `wordpress confident/` and its filename, eyebrow, page title, dates, and CSS wrapper all use the same period.
- Confirm every score and change in the table matches the source and calculations; confirm the chart, summary cards, and narrative agree with the table.
- Confirm the author image uses the exact user-provided URL and the template logo is preserved unless instructed otherwise.
- Search the new file for the template month/year, old scores, and old report-specific language to catch accidental leftovers.
- Confirm the output remains a self-contained WordPress HTML fragment and CSS selectors are scoped to its unique wrapper.
- Report the created file with a workspace link and briefly state any source ambiguity that was resolved with the user's input.
