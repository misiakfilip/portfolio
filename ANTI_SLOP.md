# ANTI-SLOP Design

Rules for the Astro portfolio (`misiakfilip.github.io/portfolio`): a home page, project subpages and a blog, two languages (PL at `/`, EN at `/en/`), light and dark themes. Current state and open findings are in `docs/DESIGN.md`.

Use only the tokens in `src/styles/global.css`. Never hardcode colours, radii, shadows or fonts, and never use default Tailwind palette colours (hex copies of them included). One styling system: Tailwind classes in the markup, no scoped `<style>` blocks that redefine tokens, no inline `style` colours (exception: GitHub language dots in `src/components/GitHubRepos.tsx` and `RepoModal.tsx`, whose colour is data).

## 1. Where gradients, glass and motion are allowed

The only exceptions to "no effects" are these, and nothing else:

- **Page gradient:** at most one static, single-hue radial layer in `src/components/Background.astro` (`--accent` only, two blobs top-left and bottom-right, at most 7 % accent, fading to `transparent`). Viewport-anchored, no animation, noise or second colour.
- **Page pattern:** faint circuit traces (inline SVG, `--accent`, at most 10 % opacity) in the same component. Static, decorative, hidden from assistive technology.
- **Section backgrounds:** home page sections alternate between transparent and solid (`.section-solid`: `--section`, 1 px borders, `--shadow-section`).
- **Glass:** only the header and the mobile menu (`src/components/Nav.astro`, the header in `src/layouts/ProjectLayout.astro`), with solid fallbacks for `prefers-reduced-transparency` and `prefers-contrast: more`.
- **Motion:** 100 to 200 ms, `opacity`, `color` and `border-color` only. `prefers-reduced-motion` removes transitions.

## 2. Checklist

Run this on every UI change, in both languages and both themes.

**Visual**
- radial gradients/blobs/orbs/glow, saturated "cosmic" dark mode with neon, gradient text, gradient borders/buttons, gradients on anything except the single allowed page-level layer
- decorative grid, noise or ring backgrounds (except the page pattern in §1)
- hard-edged hero backgrounds; section backgrounds other than the alternation in §1
- glassmorphism / backdrop-blur anywhere except the header and mobile menu
- cards around content that is not clickable; nested cards; every card identical (icon in tinted square + title + one line); icons used as decoration
- hardcoded radii (rounded-lg/xl/2xl/full) on cards, images, badges; pill shapes; shadows on cards; dramatic shadows (24px+ blur)
- Hero -> 3 equal columns template; repeated 3-tile feature grids; bento grid without purpose; hero with a pill badge and two buttons
- eyebrow labels above headings; accent-coloured single words inside headings
- default Tailwind blue/indigo as accent; warm neutrals or a third accent colour (the palette is `--accent` purple and `--accent-2` cyan: use them only for the primary button, links, focus and small marks)
- emoji or Unicode symbols used as icons or bullets (flag emoji included: Windows shows them as two letters)
- animations: fade-up on everything, hover transform/scale/bounce, marquees, spinning backgrounds, parallax
- identical section rhythm; mixed alignment (some left, some floating centred); empty half-screens
- plastic 3D/AI-generated graphics, stock photos, Corporate Memphis

**Typography**
- Inter/Roboto/system-ui or another default family left in place without justification
- more than one sans family, a serif, or a third typeface; mono used outside technical data
- no defined type scale, inconsistent weights/sizes, default line-heights and letter-spacing; text lines longer than 75 characters (except experience and education entries, which use the full page width)
- body text under 16 px on content, or any text under 12 px
- missing or fallback glyphs for Polish diacritics; non-tabular numerals in dates and specs
- font files heavy or unsubset; no font-display/fallback metrics; layout shift on load

**Content**
- filler phrases ("unlock potential", "revolutionize", "comprehensive solution", "end-to-end solutions", "seamless integration", "take it to the next level", "in today's fast-paced world", "cutting edge", "built with precision", and Polish equivalents: "odblokuj potencjał", "zrewolucjonizuj", "kompleksowe rozwiązanie", "płynna integracja", "nowa jakość", "wszystko, czego potrzebujesz")
- "not only X but also Y" patterns, triplets of adjectives or nouns, same-length sentences, overused em-dashes and exclamation marks
- no specifics (what was built, which controller, which version, what the result was)
- fabricated testimonials, avatars, client logos or statistics; invented abbreviations posing as logos
- the same list of technologies repeated in several sections
- placeholders/lorem; impersonal tone (no name, no story, no direct contact)

**Polish typography**
- missing non-breaking spaces after single-letter words (i, o, u, w, z, a); wrong quotation marks (use „ ”); fonts lacking ą ę ł ń ó ś ź ż
- English-style Title Case in Polish headings, buttons and labels
- untranslated English where a Polish term exists

**Craft and states**
- missing hover/focus/active/disabled/loading/error states; poor mobile navigation; contrast below WCAG AA (4.5:1 body text); keyboard navigation gaps

**Code (visual impact only)**
- unlayered CSS classes that override Tailwind utilities; hardcoded colours/fonts/radii instead of tokens; inline `onmouseover`-style handlers; duplicated components/styles; dead files, unused classes/dependencies; dev overlays reachable in production

**Privacy**
- any cookie; any storage write other than the `theme` key in localStorage (`ThemeToggle.astro`) and the GitHub API cache in sessionStorage (`src/utils/githubRepos.ts`); any third-party request on page load other than `api.github.com` for the repository list; a consent banner; a third-party embed (YouTube) without a pre-click notice; a contact form (contact is `mailto` only)

**Pass rule:** if two or more sections still have findings, the UI is not done.

## 3. Component and layout rules

**Components and icons**
- No decorative icons: none above headings, beside plain text, in tinted squares/circles, as decorative card leads or next to every list item. One icon per concept.
- Icons are inline SVG in the Lucide style: 1.5 px stroke, 16–20 px, no fill.
- Cards are allowed only when they are clickable. A card is a link or button as a whole and shows state by border colour only.
- Divide non-clickable content by other means: headings, whitespace, a column grid, 1 px divider lines, lists, definition lists, tables or a timeline. No bordered or filled box around it.
- Cards are text cards: title, description, optional details. No icon, no centred text.

**Shape, borders, shadows**
- Sharp: `--radius: 0` for cards, images, panels and sections; `--radius-control: 2px` for buttons, inputs and tags. No pill shapes. Circles only for avatars.
- Borders are 1 px, from a token.
- No card shadows. Shadow tokens only for the mobile menu and solid sections. Nothing with 24 px or more blur.
- Cards must be visibly distinct from the surface they sit on; keep the border. Cards are flat, with no gradient.

**Headings and layout**
- No accent-coloured words in headings; no eyebrow labels above headings.
- Sections alternate as described in §1. No hairline under the hero.
- All sections align to the same left edge as the header.

**Placeholders**
- Placeholder content is visibly labelled and never presented as real data.
- Links never render an empty or `#` href.

**Touch and accessibility**
- Touch targets are at least 44 px on coarse pointers.
- Header and menu respect `prefers-reduced-transparency` and `prefers-contrast: more`.

## 4. Process

- Run sections 2 and 3 on every UI change. Check both languages, mobile and desktop, keyboard and focus.
- Run `npm run check`, `npm run build` and `npm run test:e2e` (axe in `tests/e2e/a11y.spec.ts` is a gate).
- Any new colour, radius, shadow, font or motion must come from the existing tokens. If none fits, it is a design decision: record it in `docs/DESIGN.md` first, in the same change.
