# Academic Skeleton Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add 100 linked topic skeletons, 10 research lab skeletons, supporting catalog indexes, and accurate prerequisite metadata to Mathematica Physica.

**Architecture:** Keep each topic and lab as its own Starlight MDX route. Extend the docs schema with typed curriculum metadata, have the library overview query the content collection, and add a local validation script for identities, counts, and references. Catalog pages remain explicit, source-scoped inventories and all records stay marked as skeletons.

**Tech Stack:** Astro 7.4.14, Starlight 0.43.2, MDX, TypeScript, Node.js scripts; no new package dependency.

**Spec:** `docs/superpowers/specs/2026-12-06-academic-skeleton-design.md`; canonical content scope: `PROJECT.md` sections 3–6, 7.1, and 14–15.

## Global Constraints

- Keep all 100 IDs and titles from `PROJECT.md` section 3 stable.
- Preserve the specified group distribution: `0:3, A:8, B:9, C:9, D:8, E:10, F:9, G:8, H:10, I:6, J:7, K:7, L:6`.
- Every topic and lab remains labeled as a plan/skeleton, not finished academic prose.
- Do not invent citations, results, historical claims, or exact prerequisites unsupported by the project plan.
- Keep TR/EN UI; the academic body remains Turkish and untranslated English routes use the fallback notice.
- Do not add dependencies, publish externally, or change private-access scope.

## Review Focus

- Duplicate or missing topic IDs/routes; validator must assert 100 unique topic IDs and 10 unique lab IDs.
- Stale or malformed prerequisites/related IDs; validator must resolve every referenced ID.
- Group count drift; validator must compare file counts with the exact distribution above.
- A page accidentally appearing `ready`; validator must require every new content record to remain `skeleton`.
- English and Turkish overview links diverging; build output must contain both locale routes and all topic links.

## Design review rulings

- `PROJECT.md` sections 4.3–4.4 define catalog record fields. Each catalog entry will expose those fields as pending metadata, not omit them or invent researched values; if this is wrong, later catalog content entry may need a richer schema.
- Prerequisites are recommendations derived from the reading paths and explicit topic dependencies. Where no clear edge is supported, retain `prerequisiteReview: pending` instead of inventing a required sequence; if this is wrong, a later prerequisite audit will need to add edges.

---

### Task 1: Typed curriculum metadata and linked library overview

**Files:**
- Modify: `src/content.config.ts`
- Modify: `src/content/docs/library.mdx`
- Modify: `src/content/docs/en/library.mdx`
- Create: `src/components/CurriculumOverview.astro`
- Modify: `src/data/i18n.ts`
- Test: `pnpm check`, then inspect the rendered index after topic files are added in Task 2.

**Interfaces:**
- Produces optional docs fields `contentType`, `status`, `topicId`, `labId`, `groupCode`, `prerequisites`, `relatedTopics`, `outline`, and `scope`.
- `CurriculumOverview.astro` reads `getCollection('docs')`, groups `contentType === 'topic'` by `groupCode`, and links by entry slug with the current locale prefix.

- [ ] Extend `docsSchema()` using `astro/zod`; keep existing non-curriculum pages valid.
- [ ] Replace the static group content on both library routes with the shared overview component and localized empty/pending labels.
- [ ] Run `pnpm check` and compare the displayed group counts once Task 2 content exists.

### Task 2: One MDX skeleton per main topic

**Files:**
- Create: `src/content/docs/library/{0,a,b,c,d,e,f,g,h,i,j,k,l}/<stable-id-and-slug>.mdx` (100 files)
- Create: `scripts/validate-curriculum.mjs`
- Modify: `package.json`

**Interfaces:**
- Each topic page has `contentType: topic`, `status: skeleton`, stable `topicId`, `groupCode`, `prerequisites`, `relatedTopics`, and exact planned `scope` from `PROJECT.md`.
- The validator checks the 100 IDs, counts by group, unique routes, and all curriculum references.

- [ ] Parse all `#### ID — Title` sections from `PROJECT.md` section 3 and verify there are exactly 100 before writing pages.
- [ ] Create stable lower-case URL slugs while keeping the canonical topic ID in frontmatter and title.
- [ ] Add the shared outline template and exact scope text; label unwritten sections and literature/source review as pending.
- [ ] Add `pnpm validate:curriculum` and run it; expect 100 topics, 13 correct groups, no duplicate routes, and no broken IDs.

### Task 3: Ten research lab records

**Files:**
- Create: `src/content/docs/labs.mdx`
- Create: `src/content/docs/labs/r/r01-*.mdx` through `r10-*.mdx`
- Modify: `scripts/validate-curriculum.mjs`

**Interfaces:**
- Each lab page has `contentType: lab`, `status: skeleton`, `labId`, `relatedTopics`, expected output from `PROJECT.md` section 5, and reproducibility/validation placeholders.

- [ ] Extract all ten lab IDs, titles, outputs, and topic links from the project table.
- [ ] Create the index and ten separate lab routes without claiming completed calculations.
- [ ] Extend the validator to require ten unique lab IDs and valid topic links; rerun it.

### Task 4: Supporting catalogs and reading paths

**Files:**
- Create: `src/content/docs/catalogs.mdx`
- Create: `src/content/docs/catalogs/math-tools.mdx`
- Create: `src/content/docs/catalogs/integrable-systems.mdx`
- Create: `src/content/docs/catalogs/gravity-theories.mdx`
- Create: `src/content/docs/catalogs/spacetimes.mdx`
- Create: `src/content/docs/catalogs/glossary.mdx`
- Create: `src/content/docs/reading-paths.mdx`

- [ ] Add the inventories from `PROJECT.md` sections 4.1–4.5 and 6, preserving stated scope/caveats and marking definitions/records that require later research.
- [ ] Add links only to valid topic pages; extend the validator for every catalog link.

### Task 5: Documentation and whole-stage verification

**Files:**
- Modify: `STATUS.md`
- Modify: `DECISIONS.md`
- Modify: `CHANGELOG.md`
- Modify: `PROJECT.md` section 18.1 checklist

- [ ] Run `pnpm validate:curriculum`, `pnpm check`, `pnpm build`, and `git diff --check`.
- [ ] Inspect generated route count, both language library pages, lab/catalog routes, and search index presence.
- [ ] Record command output, warnings, generated counts, and anything not testable in `STATUS.md`.
