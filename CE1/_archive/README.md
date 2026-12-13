# Frontend Archive

This directory contains legacy/orphaned files that were archived during the codebase cleanup on 2026-11-14.

## Why these files were archived

During the visual redesign of ESSARA:
1. Pages were migrated to Tailwind CSS (via CDN) and a shared global stylesheet (`frontend/css/style.css`).
2. Component overrides for dynamically generated elements were consolidated into inline `<style>` patches directly inside each respective HTML page (`budget.html`, `calendar.html`, `reports.html`, `subscription.html`, `overlaps/index.html`).
3. The reports logic was unified into the central script (`frontend/js/script.js` via `renderReports()`), making page-local script redundant.

None of the files archived here are linked via `<link>`, `<script>`, `@import`, or referenced dynamically by any live page.

## Archived Files

| Archived File Path | Original Purpose | Replaced By |
|---|---|---|
| `budget/css/budget.css` | Pre-redesign styles for budget planner | `frontend/css/style.css` + Tailwind + inline `<style>` in `budget.html` |
| `calendar/css/calendar.css` | Pre-redesign styles for renewal calendar | `frontend/css/style.css` + Tailwind + inline `<style>` in `calendar.html` |
| `reports/css/style.css` | Pre-redesign styles for reports table | `frontend/css/style.css` + Tailwind + inline `<style>` in `reports.html` |
| `reports/js/script.js` | Dedicated reports view logic | Central `renderReports()` in `frontend/js/script.js` |
| `subscription/css/style.css` | Pre-redesign styles for subscriptions page | `frontend/css/style.css` + Tailwind + inline `<style>` in `subscription.html` |
| `overlaps/css/style.css` | Pre-redesign styles for overlaps view | `frontend/css/style.css` + Tailwind + inline `<style>` in `overlaps/index.html` |

