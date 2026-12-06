# Aşama 4 Uygulama Planı: Okuma ve Kaynak İşlevleri

**Goal:** Implement search aliases, topic/lab Markdown exports, and linked source/history/people/concept directories for the Mathematica Physica skeleton.

**Spec:** `docs/superpowers/specs/2026-12-06-reading-and-sources-design.md`

**Approach:** Extend the existing Starlight/Pagefind and content metadata architecture. Keep source data typed and keyed; build route pages from it. Export existing Markdown source as Markdown with a small, honest YAML header. Seed only a reviewed historical slice for Noether and Kerr.

## Constraints

- Do not claim that Stage 3 skeletons are completed academic lessons.
- Do not create bibliography entries, historical facts, current affiliations, or mentorship links without evidence.
- Do not start Stage 5 personal features or Stage 6 authentication/offline caching.
- Preserve current TR/EN interface and existing project content.
- No dependencies are needed unless implementation proves otherwise.

## Tasks

### Task 1: Add validated source and history data

- Create typed records for bibliographic references, dated events, historical people, and concepts.
- Seed a small source-backed set for James Clerk Maxwell, Emmy Noether, and Roy Kerr, with a clear partial-coverage notice.
- Add route pages for sources, timeline, and people; link each event/person to sources and relevant topic routes.
- Make the timeline filterable by associated researcher and topic.
- Replace the glossary's repeated placeholder term entries with structured concept rows and linked topics while keeping definitions explicitly pending.
- Add source/person/concept ID arrays to the relevant topic metadata, render links from those topic pages, and validate both directions between topics and the registries.
- Add a Stage 4 validator for unique IDs, dotted stable IDs to safe download slugs, route coverage, and reciprocal references.

**Expected:** The data can render all four directory views without broken topic/source links; the checker catches a missing ID.

### Task 2: Make search terms discoverable

- Add explicit bilingual search aliases to the relevant concept/topic records.
- Render aliases as a small accessible search-term line so Pagefind indexes them without a separate search service.
- Ensure Killing/Killing vector map to F.01 and anisotropy/anizotropi map to G.03.

**Expected:** The rendered source text contains the accepted search terms and the generated Pagefind output contains the corresponding topic pages.

### Task 3: Export topic and lab Markdown

- Add static Markdown endpoints for all 100 topic and 10 lab entries using safe URL slugs derived from their stable IDs (for example `0.01` maps to `topic/0-01`).
- Include minimal YAML frontmatter, a title heading, skeleton status, the raw Markdown/LaTeX body, stable source IDs, externally linked references, and readable site-route labels in place of broken file-root links.
- Add same-origin HTML download links to each topic/lab page; the browser `download` attribute covers static hosting where response headers are not preserved.

**Expected:** Exactly 110 unique export routes exist; each response is `text/markdown`, has a valid title/status header, and contains its source body.

### Task 4: Update navigation, project records, and verify

- Add directory entries to site navigation.
- Update `STATUS.md`, `DECISIONS.md`, and `CHANGELOG.md` with scope, verification date, sources, limitations, and results.
- Run `pnpm check`, curriculum/Stage 4 validators, and `pnpm build`; inspect generated route and Pagefind output.
- Record any preview limitations without asserting untested browser behavior.

**Expected:** Stage 4 features are reachable from navigation, counts and relationships pass, the production build completes, and status documentation reflects actual checks.

## Implementation record

- Task 1: complete — source/person/concept IDs resolve in both directions; source, people, timeline, and concept records are intentionally partial.
- Task 2: complete — Pagefind's generated fragments include the required English/Turkish aliases; a static build is needed to test Pagefind because Starlight disables its search UI in development mode.
- Task 3: complete — 110 static Markdown routes are generated; explicit same-origin download attributes survive static hosting; exported internal links are rendered as external source links or readable site-route labels.
- Task 4: complete — `astro check`, both curriculum validators, static route/content checks, production build, and `git diff --check` passed. Build output is 254 HTML pages with Pagefind; pre-existing `/404` and unset `site` sitemap warnings remain.
- Review resolution: corrected the Maxwell archive URL, linked Noether's primary 1918 paper to the Göttingen digital scan, added timeline filters, download attributes, and file-safe exported route references.

## Verification notes

Historical seeds must carry source URLs and a verification date. Local validators prove ID/route consistency, not the accuracy of mathematical or historical claims. Browser interaction remains separate from static verification.
