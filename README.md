# Human Augmentation Lab Website

A responsive, static website for the Human Augmentation Lab at The Hong Kong Polytechnic University. Built with HTML, CSS, and vanilla JavaScript; no build step or backend is required.

## Contents

- `index.html` — page structure and navigation
- `style.css` — responsive design system and visual styling
- `script.js` — interactive research tabs, team rendering, dataset search, and mobile navigation
- `data/research.json` — research directions and publication records
- `data/team.json` — team directory
- `data/datasets.json` — open dataset catalog
- `.nojekyll` — prevents GitHub Pages from processing the site with Jekyll

## Deploy to GitHub Pages

1. In the `human-augmentation-lab` GitHub organization, create a **public** repository named exactly `human-augmentation-lab.github.io`.
2. Upload the contents of this folder to the root of the repository (not the containing folder).
3. Commit to the repository's default branch, normally `main`.
4. Open **Settings → Pages**. Select **Deploy from a branch**, choose `main` and `/ (root)`, then save.
5. GitHub Pages should publish the site at `https://human-augmentation-lab.github.io/`.

GitHub Pages organization/user sites use the matching `ORG.github.io` repository name. See the [GitHub Pages documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site).

## Editing content

### Add or edit a publication

Edit `data/research.json`. Each direction has an ID, title, description, and `publications` array. A publication record supports:

```json
{
  "title": "Paper title",
  "authors": "Author list",
  "venue": "Conference or journal",
  "year": "2026",
  "url": "https://..."
}
```

The same publication can be listed under multiple directions if it genuinely spans them. The initial categorization is a starting point and should be reviewed by the lab.

### Add or edit team members

Edit `data/team.json`. Each group has a title and a `members` array. Each member supports `name`, `role`, and `focus`. The initial team entries are migrated from the PI website's public Team section as of December 2026; verify current membership and role descriptions before launch.

### Publish datasets

Edit `data/datasets.json`. Replace the coming-soon placeholder with one record per dataset:

```json
{
  "name": "Dataset name",
  "description": "What the dataset contains and what it is useful for.",
  "category": "Learning analytics",
  "modalities": ["Gaze", "Interaction logs"],
  "status": "Available",
  "url": "https://github.com/human-augmentation-lab/your-dataset",
  "license": "CC BY 4.0"
}
```

Only list a dataset as available after confirming its public access URL, license, documentation, and any data-use restrictions. Do not publish identifiable or restricted participant data.

## Local preview

Because the page loads JSON files with `fetch()`, run a local static server rather than opening `index.html` directly:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Before launch

- Review the publication-direction mapping and add missing papers.
- Confirm current team membership, roles, and whether prospective positions should be displayed.
- Replace the dataset placeholder with verified dataset records and access links.
- Add lab-approved photos, logo, and any institutional branding assets.
- Confirm that the email address and external links are current.
