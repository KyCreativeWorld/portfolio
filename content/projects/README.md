# Project docs

Each Word file (.docx) in this folder becomes one project on the site.

## Add a project

1. Write the project in Google Docs.
2. Choose **File > Download > Microsoft Word (.docx)**.
3. Put the file in this folder. The file name becomes the page address, so
   `Coffee App.docx` becomes `projects/coffee-app.html`.
4. Publish it in one of these ways:
   - **On github.com:** open this folder, click **Add file > Upload files**,
     and commit. The site rebuilds itself in a minute or two.
   - **On your computer:** run `python3 build.py` from the project folder to
     preview it, then commit and push.

To update a project, download the doc again and replace the old file. To remove
a project, delete its file.

## How to write the doc

```
My Project Title                 ← use the "Title" style (or Heading 1)
Year: 2025                       ← optional details, one per line,
Tag: UX Research                    right after the title
Style: gothic
Summary: One sentence for the project card.
Order: 1

Everything after this is the project page.

Heading 1 / Heading 2 ...        ← section headings
Normal text, bold, italic, links, bullet lists, numbered lists,
quotes, tables and images all carry over.
```

Every detail line is optional:

| Line       | What it does                                                                 |
|------------|------------------------------------------------------------------------------|
| `Year:`    | Shows on the card and the project page, e.g. `2025` or `c. 1974`.            |
| `Tag:`     | The small label on the card, e.g. `Brand Identity`.                          |
| `Style:`   | The record sleeve: `greek`, `gothic`, `70s`, `80s`, `90s` or `y2k`. If you leave it out, styles take turns. |
| `Summary:` | The short text on the card. If you leave it out, the first paragraph is used. A **Subtitle**-style line also works. |
| `Order:`   | Position in the list (1 comes first). Without it, projects sort by file name. |

For images, add alt text in Google Docs: right-click the image and choose
**Alt text**. That text describes the image to screen readers.
