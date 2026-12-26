# kanban26

A demo Kanban board for a fictitious bank's IT PMO, built as a single HTML file with no dependencies.

**Live site:** https://phyunita-byte.github.io/kanban26/

All data is fictitious and nothing is saved: refreshing the page resets the board.

![The IT PMO Project Board in its dark purple retro style: six large KPI boxes, Board, Timeline and Status tabs, and the four Kanban columns](docs/screenshot.png)

## Features

- Four columns: Backlog, In Progress, Blocked and Done
- Move cards by drag and drop, or with each card's **Move** button
- Add tasks with form validation, and delete them with a confirmation step
- Filter by project, assignee and priority
- Big animated KPI boxes: total, done, in progress, blocked, overdue and due in 7 days
- **Timeline** tab: due dates by project, with today marked
- **Status** tab: status donut, tasks by project and priority, and a needs-attention list
- Cute retro design in a dark purple theme with CRT scanlines; animation is turned off for people who prefer reduced motion
- **IT assistant** chat at the bottom right: looks up tasks and help notes in the browser (retrieval only, no AI model) and speaks a greeting when opened
- Meeting reminder dialog after 10 seconds on the page
- Optional email notification for new tasks through [FormSubmit](https://formsubmit.co/)

## Run it

Open `index.html` in a browser. There is nothing to install or build.

## Email notifications (optional)

Email is off until you set an address. The board works without it, and each new task shows a warning that the notification failed.

1. In `index.html`, replace `YOUR_EMAIL@example.com` in `FORMSUBMIT_ENDPOINT`.
2. Serve the folder over HTTP, for example `python -m http.server`, then open http://localhost:8000. FormSubmit may reject pages opened directly from disk.
3. Add a task. FormSubmit sends a one-time activation email to the address; click its link to receive later notifications.

An address committed to a public repository, or published on the live site, is visible to anyone.

## Deployment

[GitHub Actions](.github/workflows/pages.yml) checks every push and pull request to `main`: the script must parse and the project constraints must hold. A push to `main` that passes publishes `index.html` to GitHub Pages.

One-time setup: in the repository's **Settings > Pages**, set **Source** to **GitHub Actions**.

## Project layout

| Path | Purpose |
|---|---|
| `index.html` | The whole app: markup, styles and script |
| `.github/workflows/pages.yml` | CI check and GitHub Pages deployment |
| `.github/scripts/check.js` | Checks run by CI |
| `docs/screenshot.png` | Screenshot shown in this README |
| `CLAUDE.md` | Project constraints and architecture notes |
