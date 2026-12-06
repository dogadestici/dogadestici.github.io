# Personal Reading Tools Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add browser-local progress, bookmarks, reading history, notes, text highlights, and versioned JSON backup/restore for topics and labs.

**Architecture:** A small typed IndexedDB store persists personal records by stable topic/lab ID. A shared browser module adds controls to tagged content pages and the workspace page, while Starlight content remains unchanged apart from data placeholders.

**Tech Stack:** Astro 7, Starlight 0.43, TypeScript 6, native IndexedDB and browser APIs.

**Spec:** `docs/superpowers/specs/2026-12-06-personal-reading-tools-design.md`

## Global Constraints

- Personal records stay in this browser origin; do not add account, server sync, or third-party transmission.
- A page visit must not set progress to completed.
- Keep topic/lab identity stable across Turkish and English routes.
- Do not write notes, highlights, or progress into course Markdown or Git data.
- Reject unknown export schema versions and merge imports without silently replacing newer local records.
- Never mark an ambiguous/stale quote at a guessed location.

## Review Focus

- Revisit same content in a second locale: stable IDs must address the same records.
- Visit a page without touching progress: status must not become completed.
- Import malformed/unsupported JSON: no local records may be partially overwritten.
- Duplicate quote or changed heading text: no incorrect automatic highlight.
- Download Markdown from a page with personal tools: no UI placeholders in the file.

---

### Task 1: Versioned browser-local record store

**Files:**
- Create: `src/lib/reading-store.ts`

**Interfaces:**
- Export typed records for progress, bookmark, history, note, and highlight.
- Export `openReadingStore`, `listRecords`, `putRecord`, `deleteRecord`, `clearRecords`, `exportReadingData`, and `importReadingData`.
- Use database `mathematica-physica-reading`, version `1`, store `records`, key path `key`.

- [x] Implement request/transaction helpers and one-time database upgrade.
- [x] Implement CRUD operations and key/kind validation for all five record types.
- [x] Export the versioned JSON envelope and merge validated imports by key and newest timestamp.
- [x] Handle unavailable IndexedDB and transaction errors with user-readable failures.

### Task 2: Topic and lab reading controls

**Files:**
- Create: `src/scripts/reading-tools.ts`
- Modify: `src/components/Header.astro`
- Modify: all 100 `src/content/docs/library/**/*.md` topic files
- Modify: all 10 `src/content/docs/labs/**/*.md` lab files
- Modify: `src/pages/downloads/[...path].md.ts`

**Interfaces:**
- Content pages expose `<div data-reading-tools data-record-id="…" data-record-type="topic|lab"></div>`.
- The shared script reads those attributes and uses the store from Task 1.

- [x] Add stable page placeholders after each page title.
- [x] Add the shared browser script to the global Header.
- [x] Render localized manual progress status and page bookmark controls.
- [x] Add section-level bookmark/note controls for `h2` and `h3` headings.
- [x] Record and update last visited page/heading/scroll position without changing progress.
- [x] Add selection-based highlight save with quote and prefix/suffix context; on render, bind only an unambiguous exact context match inside the saved heading section and show stale warnings otherwise.
- [x] Allow editing/deleting notes and highlights from the current page using DOM text nodes, not interpolated HTML.
- [x] Remove personal tool placeholders from generated Markdown downloads.

### Task 3: Personal workspace and resume links

**Files:**
- Create: `src/content/docs/workspace.mdx`
- Create: `src/content/docs/en/workspace.mdx`
- Modify: `src/components/CurriculumOverview.astro`
- Modify: `src/content/docs/index.mdx`
- Modify: `src/content/docs/en/index.mdx`
- Modify: `src/data/i18n.ts`
- Modify: `src/scripts/reading-tools.ts`

**Interfaces:**
- Workspace pages expose `<div data-reading-workspace></div>`.
- Workspace lists every record kind and stale highlight state; data operations use Task 1 functions.

- [x] Add Turkish/English workspace pages and entry links.
- [x] Render recent history, resume links, progress, bookmarks, notes, and highlights.
- [x] Add JSON export and validated import controls; preserve newer local records on merge.
- [x] Add clear-history and confirmed clear-all-personal-reading-data actions.
- [x] Add a library resume link to the last stored route and heading.

### Task 4: Project records and verification

**Files:**
- Modify: `STATUS.md`
- Modify: `DECISIONS.md`
- Modify: `CHANGELOG.md`
- Modify: `README.md`

- [x] Document local-only storage, export/import workflow, browser data limits, and how to open the workspace.
- [x] Run `pnpm check`, `pnpm validate:curriculum`, `pnpm validate:stage4`, `pnpm validate:stage5`, and `pnpm build` with the project Node runtime.
- [x] Inspect built topic/lab HTML and exported Markdown for controls, locale routes, and absence of tool placeholders; browser-verify save/reload and TR/EN record continuity.
- [x] Record exact verification commands, results, and remaining browser-only checks in `STATUS.md`.
