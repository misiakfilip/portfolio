// Blog, on the fixture build (tests/fixtures/blog, preview of dist-blog on port 4398). Project `blog`.
import AxeBuilder from '@axe-core/playwright';
import { test, expect, collect, isThirdParty, VIEWPORTS } from './helpers';

const PAGES = [
  'blog/', 'blog/strona/2/', 'blog/tag/web/', 'blog/para-po-polsku/', 'blog/komponent-mdx/', 'blog/ze-zdjeciem/',
  'en/blog/', 'en/blog/pair-in-english/', '', 'en/',
];
const SITE = 'https://misiakfilip.github.io/portfolio/';

const hreflangs = (page: import('@playwright/test').Page) =>
  page.locator('link[rel=alternate][hreflang]').evaluateAll((els) =>
    Object.fromEntries(els.map((e) => [e.getAttribute('hreflang'), e.getAttribute('href')])),
  );
const languageLink = (page: import('@playwright/test').Page, lang: 'pl' | 'en') =>
  page.locator(`nav a[hreflang="${lang}"]`).filter({ visible: true }).first();

for (const p of PAGES) {
  test(`/${p}: status, jeden h1, brak bledow i przepelnienia`, async ({ page }) => {
    const c = collect(page);
    expect((await page.goto(p))?.status()).toBe(200);
    await page.waitForLoadState('networkidle').catch(() => {});
    expect(await page.locator('h1').count()).toBe(1);
    for (const width of VIEWPORTS) {
      await page.setViewportSize({ width, height: 900 });
      const o = await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]);
      expect(o[0], `przepelnienie przy ${width}px`).toBeLessThanOrEqual(o[1]);
    }
    expect(c.pageErrors).toEqual([]);
    expect(c.consoleErrors.filter((e) => !isThirdParty(e))).toEqual([]);
    expect(c.failed.filter((f) => !isThirdParty(f))).toEqual([]);
  });

  for (const scheme of ['light', 'dark'] as const) for (const width of [375, 1280]) {
    test(`axe /${p} (${scheme}, ${width}px)`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.emulateMedia({ colorScheme: scheme, reducedMotion: 'reduce' });
      await page.goto(p);
      await page.waitForLoadState('networkidle').catch(() => {});
      const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']).analyze();
      const bad = r.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical' || v.id === 'color-contrast');
      expect(bad.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`)).toEqual([]);
    });
  }
}

test('lista: 12 na strone, od najnowszych, bez szkicow i szablonow, paginacja', async ({ page }) => {
  await page.goto('blog/');
  const titles = page.locator('main h2');
  await expect(titles).toHaveCount(12);
  await expect(titles.first()).toHaveText('Wpis w dwóch językach');
  await expect(page.locator('main')).not.toContainText('Szkic ukryty');
  await expect(page.locator('main')).not.toContainText('Szablon testowy');
  await page.getByRole('link', { name: 'Następna' }).click();
  await expect(page).toHaveURL(/\/blog\/strona\/2\/$/);
  await expect(titles).toHaveCount(4);
  await expect(page.getByText('Strona 2 z 2')).toBeVisible();
  await page.getByRole('link', { name: 'Poprzednia' }).click();
  await expect(page).toHaveURL(/\/portfolio\/blog\/$/);
});

test('szkic i szablon nie maja stron', async ({ request }) => {
  for (const p of ['blog/szkic/', 'blog/_szablon/']) expect((await request.get(p)).status(), p).toBe(404);
});

test('karta jest klikalna w calosci, a tag nad nia prowadzi do listy noindex', async ({ page }) => {
  await page.goto('blog/');
  const card = page.locator('main article').first();
  await card.locator('p').first().click({ force: true });
  await expect(page).toHaveURL(/\/blog\/para-po-polsku\/$/);
  await page.goto('blog/');
  await card.getByRole('link', { name: 'Web' }).click();
  await expect(page).toHaveURL(/\/blog\/tag\/web\/$/);
  await expect(page.locator('h1')).toHaveText('Wpisy: Web');
  await expect(page.locator('meta[name=robots]')).toHaveAttribute('content', 'noindex');
  expect(await hreflangs(page)).toEqual({});
});

test('tlumaczenie: hreflang i przelacznik jezyka prowadza do pary', async ({ page }) => {
  await page.goto('blog/para-po-polsku/');
  const expected = {
    pl: `${SITE}blog/para-po-polsku/`,
    en: `${SITE}en/blog/pair-in-english/`,
    'x-default': `${SITE}blog/para-po-polsku/`,
  };
  expect(await hreflangs(page)).toEqual(expected);
  await languageLink(page, 'en').click();
  await expect(page).toHaveURL(/\/en\/blog\/pair-in-english\/$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  expect(await hreflangs(page)).toEqual(expected);
});

test('bez tlumaczenia: brak hreflang, przelacznik prowadzi do listy drugiego jezyka', async ({ page }) => {
  await page.goto('blog/tylko-po-polsku/');
  expect(await hreflangs(page)).toEqual({});
  await expect(languageLink(page, 'en')).toHaveAttribute('href', '/portfolio/en/blog/');
});

test('noindex: meta robots i brak w mapie strony, podobnie jak tagi', async ({ page, request }) => {
  await page.goto('blog/bez-indeksu/');
  await expect(page.locator('meta[name=robots]')).toHaveAttribute('content', 'noindex');
  const sitemap = await (await request.get('sitemap-0.xml')).text();
  for (const hidden of ['bez-indeksu', 'blog/tag/', 'szkic']) expect(sitemap).not.toContain(hidden);
  expect(sitemap).toContain(`<loc>${SITE}blog/para-po-polsku/</loc>`);
  expect(sitemap).toContain(`<loc>${SITE}en/blog/pair-in-english/</loc>`);
});

test('RSS w obu jezykach: opublikowane wpisy z pelnymi adresami', async ({ page, request }) => {
  const pl = await (await request.get('rss.xml')).text();
  expect(pl).toContain('<language>pl</language>');
  expect(pl).toContain(`<link>${SITE}blog/para-po-polsku/</link>`);
  expect(pl).not.toContain('Szkic ukryty');
  const en = await (await request.get('en/rss.xml')).text();
  expect(en).toContain(`<link>${SITE}en/blog/pair-in-english/</link>`);
  await page.goto('en/blog/');
  await expect(page.locator('link[type="application/rss+xml"]')).toHaveAttribute('href', `${SITE}en/rss.xml`);
});

test('wpis: canonical, JSON-LD, og:image z alt', async ({ page, request }) => {
  await page.goto('blog/ze-zdjeciem/');
  await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', `${SITE}blog/ze-zdjeciem/`);
  await expect(page.locator('meta[property="og:type"]')).toHaveAttribute('content', 'article');
  await expect(page.locator('meta[property="og:image:alt"]')).toHaveAttribute('content', 'Jednolite granatowe tło testowe');
  const image = (await page.locator('meta[property="og:image"]').getAttribute('content'))!;
  expect(image.startsWith(`${SITE}_astro/`)).toBe(true);
  expect((await request.get(image.replace(SITE, ''))).status()).toBe(200);
  const data = (await page.locator('script[type="application/ld+json"]').allTextContents()).map((s) => JSON.parse(s));
  expect(data.map((d) => d['@type'])).toEqual(['BlogPosting', 'BreadcrumbList']);
  expect(data[0].author).toMatchObject({ '@type': 'Person', name: 'Filip Misiak' });
});

test('MDX: komponent dziala, kod jest kolorowany i przewijalny klawiatura', async ({ page }) => {
  await page.route('**/youtube-nocookie.com/**', (route) => route.fulfill({ body: '' }));
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto('blog/komponent-mdx/');
  await expect(page.locator('.prose .token.keyword').first()).toBeVisible();
  await expect(page.locator('.prose pre')).toHaveAttribute('tabindex', '0');
  await expect(page.locator('iframe')).toHaveCount(0);
  await page.getByRole('button', { name: 'Załaduj film' }).click();
  await expect(page.locator('iframe')).toHaveCount(1);
});

test('strona glowna: 3 najnowsze wpisy, sekcje nadal naprzemienne', async ({ page }) => {
  await page.goto('');
  await expect(page.locator('#blog h3')).toHaveCount(3);
  await expect(page.locator('#contact')).toHaveClass(/section-solid/);
  await expect(page.locator('footer')).not.toHaveClass(/section-solid/);
  await page.locator('#blog').getByRole('link', { name: 'Wszystkie wpisy' }).click();
  await expect(page).toHaveURL(/\/portfolio\/blog\/$/);
});

test('nawigacja: link Blog, a z bloga linki sekcji prowadza na strone glowna', async ({ page }) => {
  await page.setViewportSize({ width: 768, height: 800 });
  await page.goto('');
  await expect(page.locator('nav summary')).toBeVisible();
  for (const width of [1024, 1280]) {
    await page.setViewportSize({ width, height: 800 });
    await page.goto('');
    const links = page.locator('nav a').filter({ visible: true });
    await expect(links.filter({ hasText: /^Blog$/ })).toHaveCount(1);
    // jeden wiersz: nic sie nie zawija
    expect((await page.locator('nav').boundingBox())!.height, `wysokosc naglowka przy ${width}px`).toBeLessThan(80);
  }
  await page.goto('blog/');
  await page.locator('nav a', { hasText: 'Kontakt' }).filter({ visible: true }).click();
  await expect(page).toHaveURL(/\/portfolio\/#contact$/);
});

test('menu mobilne na blogu zawiera Blog i link jezyka', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto('blog/');
  await page.locator('nav summary').click();
  await expect(page.locator('#mobile-menu').getByRole('link', { name: 'Blog' })).toBeVisible();
  await expect(languageLink(page, 'en')).toHaveAttribute('href', '/portfolio/en/blog/');
});
