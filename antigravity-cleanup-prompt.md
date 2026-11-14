# SAFE CODEBASE CLEANUP: Subscription Leak Detector

You are cleaning up an existing, WORKING, DEPLOYED project. The top priority is that **nothing breaks**. When in doubt, do not change it: add it to the "Needs my decision" list in your final report instead.

## Project context (verified, do not assume otherwise)

- **Stack:** Vanilla HTML/CSS/JS frontend (no framework, no bundler, no TypeScript, no build step) + Node.js/Express 5 + Mongoose 9 backend (CommonJS) + MongoDB Atlas.
- **Layout:** `frontend/` (pages: budget, calendar, dashboard, index, login, overlaps, reports, subscription, plus shared `css/style.css`, `js/api.js`, `js/script.js`), `backend/` (config, controllers, middleware, models, routes, utils, postman), `design/` and `stitch_essara_subscription_visual_redesign/` (design mockups, gitignored).
- **Deployment:** Frontend on Vercel (`frontend/vercel.json` rewrites `/` to `/index/index.html`). Backend on Render. `frontend/js/api.js` points to the production Render URL.
- **Commands that exist:** `cd backend && npm start` (runs nodemon). There is NO `npm run build`, NO lint script, NO test script, NO `tsc`. Do not add any.
- **Main issues:** Orphaned CSS/JS files, outdated README structure section, scattered dead code, documentation gaps.

## HARD RULES (never violate)

1. **Read `backend/STYLE_GUIDE.md` first** and follow it for any backend edit.
2. **Never open, print, edit, move, or commit `backend/.env`.** It contains real secrets. Leave `.env.example` unchanged unless a variable is genuinely missing.
3. **Do not change `API_URL` in `frontend/js/api.js`** (production Render URL). The commented `localhost` line is a dev toggle: keep it, but rewrite it as a clear comment such as `// For local development, swap to: http://localhost:8080/api`.
4. **Do not rename or move any HTML page or folder.** Pages use relative `../` links and Vercel depends on `/index/index.html`. No folder restructuring in this project.
5. **Do not rename:** localStorage keys (`essara_token`, `essara_session`, `essara_budget_<userId>`, `essara_currency`, `essara_theme`), element IDs/classes used by JS (e.g. `view-reports`, `reports-table-body`, `error-banner`), API routes, request/response shapes, Mongoose schema fields, or env var names (`PORT`, `MONGO_URI`, `JWT_SECRET`).
6. **Do not change `package.json` scripts, dependency versions, or run `npm audit fix`/upgrades.** `nodemon` being in `dependencies` is intentional for Render's `npm start`; just report it.
7. **Do not run any auto-formatter (Prettier, ESLint --fix, etc.).** Files use CRLF line endings and some have a BOM. Preserve line endings and the existing no-semicolon backend style. Keep diffs minimal.
8. **Do not touch `design/` or `stitch_essara_subscription_visual_redesign/`** (gitignored design references).
9. **Archive, never delete,** anything that isn't 100% provably junk (OS files are the only exception).
10. No behavior changes, no refactors, no "improvements" beyond what each phase lists.

## Git strategy

```bash
git status                      # must be clean; if not a git repo or dirty, STOP and tell me
git checkout -b cleanup/2026-11-14-safe-cleanup
```
Commit after each phase (one commit per phase, e.g. `Phase 1: remove OS files and verify baseline`). Do not merge or push.

## Phase 0: Baseline (before changing anything)

Record the baseline so we can compare afterwards:
1. `cd backend && npm install && node --check server.js` plus `node --check` on every `.js` file in `backend/`.
2. Start the backend (`npm start`) and confirm `GET http://localhost:8080/` returns the welcome message and MongoDB connects. Stop it.
3. Write a small throwaway script (outside the repo, or deleted afterward) that parses every `frontend/**/*.html` and verifies every local `href`/`src` resolves to an existing file. Save the output as the baseline. Known pre-existing issues are fine; we only care about **new** breakage.
4. Run the Postman collection in `backend/postman/` with Newman if possible (against a local backend); otherwise do a manual register, login, add subscription, analysis, delete cycle with curl. Save results.

## Phase 1: Safe deletions

- Delete `.DS_Store`, `Thumbs.db`, `desktop.ini`, `*.log`, and temp/editor backup files (`*.bak`, `*~`, `*.tmp`) if any exist (outside `node_modules`).
- Check for empty directories and report them.
- Check that `backend/.gitignore` and the root `.gitignore` cover `node_modules`, `.env`, OS files, and logs. Add missing entries only.
- Check `backend/package.json` for packages that are required in code but not declared, and declared but never required. **Report only. Do not uninstall or edit.**
- Test: repeat the Phase 0 checks.

## Phase 2: Orphaned files (verify, then archive)

These appear unreferenced by any HTML page. For EACH one, grep the whole repo (HTML, CSS `@import`, JS, `vercel.json`, READMEs) with its **full relative path** to confirm it is unused. Don't match by filename alone, because several are named `style.css`:

- `frontend/budget/css/budget.css`
- `frontend/calendar/css/calendar.css`
- `frontend/reports/css/style.css`
- `frontend/subscription/css/style.css`
- `frontend/overlaps/css/style.css`
- `frontend/reports/js/script.js` (reports.html loads only `../js/api.js` and `../js/script.js`; the shared script already has `renderReports`)

Notes: pages style themselves via `../css/style.css` plus inline `<style>` blocks. `dashboard/css/style.css` IS used (linked from dashboard.html). `subscription/js/script.js`, `budget/js/budget.js`, and `calendar/js/calendar.js` ARE used.

Move confirmed orphans to `frontend/_archive/` (same sub-paths), and add a short `_archive/README.md` saying why. Do not delete them. Do not extract anything into live files.
Test: Phase 0 checks again, then open every page in a browser (see Verification) and confirm the look is identical to before.

## Phase 3: Structure audit (REPORT ONLY, no moves)

This project is small and path-sensitive, so do **not** reorganize. Instead write a short report in your final summary on: duplicated inline `<style>` reset blocks across pages, generic filenames (`script.js` x3, `style.css` x5, `overlaps/index.html`), and anything you'd suggest. I will decide later.

## Phase 4: Asset management

There are no `/public` assets. Just check `frontend/` for unused images/fonts and archive any to `frontend/_archive/`. Verify that every external resource the pages load (Google Fonts, Material Symbols, Tailwind/CDN scripts, if used) is unchanged.

## Phase 5: Code quality (conservative)

- Remove **only** commented-out *code* (not explanatory comments). Known candidates are few; the localhost line in `api.js` is handled by Hard Rule 3. This codebase is heavily commented on purpose for learning, so **keep all explanatory comments**.
- `console.log` in `backend/config/db.js` and `server.js` are intentional startup/error logs: keep them.
- Look for unused variables/functions inside `frontend/js/script.js` (973 lines, loaded on every page), but remove one only if you can prove nothing calls it on any page. Prefer to report.
- Do NOT rename files or change config values.
- Test after each file touched: `node --check` for backend files, page load with a clean browser console for frontend files.

## Phase 6-7: Documentation (comments only, zero logic changes)

Add comments in the existing style for things that are currently under-explained. Candidates:
- `backend/utils/normalizeCost.js`: why weekly uses `4.345` (52.14 weeks / 12).
- `backend/utils/overlapDetector.js`: why "Other" is ignored, why the highest monthly cost is kept.
- `frontend/js/script.js`: how the shared script decides which page it's on (element-ID checks), theme and currency handling, and the localStorage keys.
- `backend/middleware/cors.js`: note that `*` is open for development, and what to set for production.
Use this format where a system needs it:
```
// ========================================================================
// [SYSTEM NAME]
// ========================================================================
// Design rationale: ...
// How it works: 1. ... 2. ...
// ========================================================================
```
Backend code must keep the no-semicolon style from the STYLE_GUIDE.

## Phase 8: Update docs

- Fix the "Project Structure" section of the root `README.md`. It currently lists `budget/`, `calendar/` etc. at the root, but they actually live under `frontend/`. Also fix the Live Server instruction path (`frontend/login/login.html`) and mention `frontend/vercel.json` and `frontend/_archive/` if created.
- Keep README, `backend/README.md`, and `STYLE_GUIDE.md` consistent with the real code. Check API endpoint docs against `routes/` and `controllers/`.
- Add a short "Recent Cleanup" section listing what was archived/changed.

## Verification (after EVERY phase)

1. `node --check` on all backend JS; backend starts and connects.
2. Postman/curl regression: register, login, create/list/delete subscriptions, `/api/subscriptions/analysis` returns the same shape and numbers as the baseline.
3. Serve `frontend/` statically (e.g. `npx serve frontend` or Live Server) and open: `index/index.html`, `login/login.html`, `dashboard/dashboard.html`, `subscription/subscription.html`, `overlaps/index.html`, `reports/reports.html`, `budget/budget.html`, `calendar/calendar.html`. For each: no console errors, no 404s in the Network tab, layout and theme/currency toggles work, and navigation links go to the right pages.
4. Re-run the href/src resolver and compare it to the Phase 0 baseline: no new broken links.
5. `git diff --stat` to confirm only the intended files changed.

If any check fails: `git checkout -- .` for that phase, explain what happened, and continue with the next safe item. Never "fix forward" by guessing.

## Success criteria

- [ ] Backend boots and every API endpoint behaves identically (Postman/curl matches baseline)
- [ ] All 8 pages load with zero new console errors or 404s
- [ ] No OS junk files; `.gitignore` covers `node_modules`, `.env`, OS files
- [ ] Orphaned files archived (not deleted) with an archive README
- [ ] `.env` untouched and never printed or committed
- [ ] Docs match the real structure; comments added without logic changes
- [ ] One commit per phase on the cleanup branch, not merged

## Final report (required)

Give me: (1) a per-phase summary with the verification result, (2) the list of archived/changed files, (3) a **"Needs my decision"** list (e.g. `nodemon` in dependencies, open CORS `*`, duplicated inline styles, generic filenames, any unused code you were unsure about), and (4) the exact commands to merge or discard the branch.
