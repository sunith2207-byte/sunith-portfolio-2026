# Publishing a blog post

1. Copy `blog/_template.md` to `blog/your-post-slug.md` (the file name becomes the URL: `/blog/your-post-slug`).
2. Fill in the front matter at the top and write the post in Markdown below it.
3. Set `draft: false` (or delete the line) when it's ready.
4. Commit and push. Vercel rebuilds the site; the post, sitemap, RSS feed and llms.txt update automatically.

## Front matter fields

| Field | Required | What it does |
| --- | --- | --- |
| `title` | yes | H1 and `<title>` |
| `description` | yes | Meta description, listing cards, RSS, llms.txt |
| `date` | yes | Published date (YYYY-MM-DD) |
| `updated` | no | Shown as "Updated" and used as `dateModified` — set it whenever you revise a post |
| `tags` | no | Article keywords |
| `tldr` | no | "Short answer" box at the top — 2–4 sentences that answer the title directly. AI engines often lift this. |
| `faq` | no | List of `q`/`a` pairs. Rendered on the page and as FAQPage schema. |
| `draft` | no | `true` hides the post everywhere |

## AEO checklist for each post

- Title phrased the way people ask the question.
- `tldr` answers it in the first lines.
- `##` headings are the sub-questions; each section opens with a direct answer.
- Use tables and numbered steps for comparisons and processes.
- Real numbers and first-hand examples beat generic advice.
- 3–5 FAQs that match "People also ask" or questions clients ask you.
