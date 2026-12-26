# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A demo/training Kanban board for a fictitious bank's IT PMO. The whole app is `index.html`: markup, one `<style>` block and one `<script>` block.

## Hard constraints

These are project requirements, not omissions to fix:

- Vanilla HTML, CSS and JavaScript in the single file. No frameworks, npm, build step or bundler.
- It must work when opened by double-clicking (`file://`).
- No external resources: no CDNs, web fonts or image files. Use inline SVG or Unicode glyphs for icons.
- No persistence of any kind (`localStorage`, `sessionStorage`, IndexedDB, cookies). A refresh resets to the seed data, and the header note says so.
- No native `alert()` or `confirm()`, and no `!important`.
- Never use UOB's name, logo or trademarks. Branding is the neutral "IT PMO" wordmark, and task IDs are `ITPM-####`. The original brief's `UOB-ITPM-####` format was deliberately replaced.
- FormSubmit is the only backend. Send task data nowhere else.

## Running and testing

There is no build, lint or test suite. Open `index.html` in a browser.

For automated checks, inject a test script into a temporary copy outside the project and run it in headless Chrome (PowerShell):

```powershell
Start-Process "C:\Program Files\Google\Chrome\Application\chrome.exe" -Wait -RedirectStandardOutput dom.txt -ArgumentList '--headless=new','--disable-gpu','--user-data-dir=<temp dir>','--virtual-time-budget=8000','--dump-dom','file:///<path>/test.html'
```

Use `--screenshot=<file> --window-size=1366,900` instead of `--dump-dom` to check layout. Also check with the Add Task sidebar open, when the columns are at their narrowest, and below 768px.

In the test copy, stub `window.fetch` and replace the placeholder address, because `notifyNewTask()` throws before calling `fetch` while the placeholder is present.

## Architecture

**One-way flow:** event handler → change `state` → `renderBoard()`. `state` holds `tasks`, `filters`, `ui` and `nextNumber`. `renderBoard()` also draws the KPI boxes, the Timeline and the Status tabs (`state.ui.tab`). Don't edit card contents in the DOM directly.

- **Transient card UI is state too.** `state.ui` records which card has its Move menu or delete prompt open, and `renderCard()` draws from it.
- **Rendering replaces every card.** `renderBoard()` rewrites each column's `innerHTML`, so card events are delegated from `#board` through `data-action` attributes. Keyboard focus is lost on each render and must be restored, usually with `focusCardControl()`.
- **`renderCard()` returns an HTML string.** Pass every interpolated task value through `escapeHtml()`.
- **Statuses are defined in two places:** the `STATUSES` array and the static `<section class="column" data-status="...">` elements. Keep them in sync.
- **Priorities map to CSS classes** by lowercased name: `priority-*` for the card border and `pill-*` for the pill.
- **Form errors** are matched by name: `validateForm()` returns `{ fieldName: message }`, and each field needs an `id` equal to its `name` plus a `#<name>-error` element.
- **Counts:** the KPI boxes and Status tab always cover all tasks; filters apply to the Board and Timeline. Column badges show `shown / total` while a filter is active.

**Dates** are local `YYYY-MM-DD` strings from `localDate()`, compared as strings. Don't use `toISOString()` for due dates, because UTC can be a day off. Seed due dates are offsets from today.

**Content Security Policy:** a `<meta>` tag in `<head>` blocks all external requests except `https://formsubmit.co`. **Tabs** are linked as `#view-board`, `#view-timeline` and `#view-status`.

**FormSubmit:** `handleFormSubmit()` adds the card first, then awaits `notifyNewTask()`. Any failure keeps the card and shows a warning toast. FormSubmit can return HTTP 200 with `success: "false"` (for example before activation), so the response body is checked as well as `res.ok`. It may also reject pages opened from `file://`, so test real email over `http(s)`. The address is set in `FORMSUBMIT_ENDPOINT` at the top of the script.
