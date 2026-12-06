# GitHub Pages public site plan

**Goal:** Publish a public website at `https://dogadestici.github.io/mathematica-physica/` from a private source repository.

## Steps

1. Build Astro with the GitHub Pages project base while keeping local development at `/`.
2. Make the reading tools and service worker operate correctly under `/mathematica-physica/`.
3. Sanitize `dist/`: remove raw `.md` downloads, rebase authored root links, and add `.nojekyll`.
4. Publish the source repository as private in the user's GitHub account and enable Pages with GitHub Actions, only if the account plan supports private-repository Pages.
5. Open the live URL and verify page navigation, assets, search, and the offline save control. The Pages artifact excludes project documents and local user data.

## Constraints

- Reuse the user's signed-in `dogadestici` GitHub Desktop account; do not use the unrelated connected GitHub integration.
- Do not modify `dogadestici.github.io`, `portfolio`, or `study-guardian`.
- Source repository must remain private. The rendered website and compiled assets are public by design; raw Markdown downloads and personal project files are excluded from the Pages output.
- If the user's account cannot publish Pages from a private source repository, stop before changing repository visibility or using another public repository.
- No paid plan or custom domain.
