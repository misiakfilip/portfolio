# Design: current state

Rules are in [`ANTI_SLOP.md`](../ANTI_SLOP.md). This file records what the site does now, where it breaks those rules, and design decisions.

## Current state

- Tokens: `src/styles/global.css`. Shared control and container classes: `src/utils/ui.ts`.
- Blog: `src/components/blog/`, post body styles in `.prose` (`global.css`). The home page shows the 3 newest posts before Contact; Contact then turns solid and the footer plain.
- Home page: `src/components/HomePage.astro`. Project pages: `src/components/ProjectPage.astro`, `src/components/project/`, `src/layouts/ProjectLayout.astro`.
- Cards (all clickable, except a featured project with no public link): blog posts, featured projects, repositories, the links on project pages. Everything else is divided by headings, lists and 1 px lines.
- Type: Tailwind's default sans stack and type scale. Chosen because it downloads nothing, causes no layout shift and covers Polish diacritics.

## Open findings

As of 2026-12-27:

- Featured project cards carry a screenshot, while the rules describe text cards. Kept because the screenshot is the project's main evidence.
- Screen readers, `prefers-contrast` and a real touch device have not been checked by hand. Content wording (filler, triplets, sentence rhythm) was not reviewed.

## Decisions

Record a new colour, radius, shadow, font or motion here before using it.

- 2026-12-27: `--panel` (opaque surface for the menu, dialog and form fields and as the glass fallback).
- 2026-12-27: `--btn`, `--btn-hover`, `--on-btn` (primary button; `--accent` is too light for white text in the dark theme).
- 2026-12-27: `--code-bg`, `--code-fg` (README code blocks).
- 2026-12-27: `BrandIcon` (GitHub, LinkedIn) stays filled: brand marks are not drawn in the Lucide style.
- 2026-12-27 (owner): circuit-trace page pattern and alternating solid sections on the home page; tokens `--section`, `--shadow-section`. Project pages get the pattern but no alternation.
- 2026-12-27 (owner): skills are grouped as in the CV, data in `config.skills`.
- 2026-12-30: blog ported from arkto-astro with the portfolio's tokens. Prose and Prism colours reuse existing tokens (`--accent`, `--accent-2`, `--chip-fg`, `--muted`, `--panel`); no new ones.
