import { expect, test } from '@playwright/test'

function luminance(rgb: string) {
  const channels = rgb.match(/[\d.]+/g)!.slice(0, 3).map(Number)
  const linear = channels.map(value => {
    const channel = value / 255
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
  })
  return linear[0] * 0.2126 + linear[1] * 0.7152 + linear[2] * 0.0722
}

const viewports = [
  { name: 'wide-monitor', width: 1995, height: 995 },
  { name: 'short-desktop', width: 1464, height: 706 },
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'laptop', width: 1366, height: 768 },
  { name: 'tablet', width: 768, height: 1024 },
  { name: 'mobile', width: 390, height: 844 },
] as const

for (const viewport of viewports) {
  test(`${viewport.name} ${viewport.width}x${viewport.height}`, async ({ page }) => {
    await page.setViewportSize({ width: viewport.width, height: viewport.height })
    await page.goto('/')
    await page.evaluate(() => document.fonts.ready)
    expect(await page.evaluate(() => document.fonts.check('400 16px "Libre Baskerville"'))).toBe(true)
    expect(await page.evaluate(() => document.fonts.check('italic 400 16px "Libre Baskerville"'))).toBe(true)
    const dossier = page.locator('.investigation img')
    await expect.poll(() => dossier.evaluate((image: HTMLImageElement) => image.complete && image.naturalWidth > 0)).toBe(true)
    await expect(page.locator('.hero')).toHaveCSS('background-image', /book-spread\.png/)
    const corners = page.locator('.hero .victorian-corner:not([class*="inner"])')
    const innerCorners = page.locator('.hero .victorian-corner[class*="inner"]')
    await expect(corners).toHaveCount(4)
    await expect(innerCorners).toHaveCount(4)
    if (viewport.width >= 901) {
      for (const corner of await innerCorners.all()) await expect(corner).toBeVisible()
    } else {
      for (const corner of await innerCorners.all()) await expect(corner).toBeHidden()
    }
    await expect.poll(() => corners.first().evaluate((image: HTMLImageElement) => image.complete && image.naturalWidth > 0)).toBe(true)
    for (const corner of await corners.all()) {
      await expect(corner).toHaveAttribute('aria-hidden', 'true')
      await expect(corner).toHaveAttribute('role', 'presentation')
    }
    const compactImage = page.locator('.hero-meta .victorian-plaque img')
    await compactImage.scrollIntoViewIfNeeded()
    await expect.poll(() => compactImage.evaluate((image: HTMLImageElement) => image.complete && image.naturalWidth > 0)).toBe(true)
    await compactImage.evaluate((image: HTMLImageElement) => image.decode())
    await page.evaluate(() => scrollTo(0, 0))
    await page.screenshot({ path: `test-results/visual-review-01/home-${viewport.name}.png` })

    const header = page.locator('.site-header')
    const dividerLines = header.locator('.header-divider__line')
    await expect(dividerLines).toHaveCount(3)
    const lineWidths = await dividerLines.evaluateAll(elements => elements.map(element => element.getBoundingClientRect().width))
    expect(lineWidths[0]).toBeLessThan(lineWidths[1]!)
    expect(lineWidths[1]).toBe(viewport.width)
    expect(lineWidths[2]).toBe(viewport.width)
    const nav = header.getByRole('navigation', { name: 'Primary navigation' })
    await expect(nav.getByRole('link', { name: 'Home' })).toHaveAttribute('aria-current', 'location')
    await expect(header.getByRole('button', { name: 'EN' })).toBeVisible()
    await expect(header.getByRole('button', { name: 'PT-BR' })).toBeVisible()
    const hero = page.locator('.hero')
    if (viewport.name === 'mobile') {
      await hero.screenshot({ path: 'test-results/visual-review-01/home-mobile-hero.png' })
    }
    const heading = page.getByRole('heading', { name: 'Renato Oliveira.' })
    const nameMark = heading.locator('img.hero-name-mark')
    await expect(nameMark).toHaveAttribute('src', '/images/name-ink-splash.png')
    await expect(nameMark).toHaveAttribute('alt', '')
    await expect.poll(() => nameMark.evaluate((image: HTMLImageElement) => image.complete && image.naturalWidth > 0)).toBe(true)
    const cta = page.getByRole('link', { name: /Explore selected work/ })
    await expect(heading).toBeVisible()
    await expect(cta).toBeVisible()
    await expect(cta.locator('svg[aria-hidden="true"]')).toHaveCount(1)
    const ctaFrame = cta.locator('img.parchment-button__art')
    await expect(ctaFrame).toHaveAttribute('src', '/images/parchment-button-frame.png')
    await expect(ctaFrame).toHaveAttribute('alt', '')
    await expect.poll(() => ctaFrame.evaluate((image: HTMLImageElement) => image.complete && image.naturalWidth > 0)).toBe(true)
    const cvButton = page.getByRole('button', { name: 'CV PDF coming soon' })
    await expect(cvButton).toBeDisabled()
    const cvFrame = cvButton.locator('img.parchment-button__art')
    await expect(cvFrame).toHaveAttribute('src', '/images/parchment-button-frame.png')
    await expect(cvFrame).toHaveAttribute('alt', '')
    await expect.poll(() => cvFrame.evaluate((image: HTMLImageElement) => image.complete && image.naturalWidth > 0)).toBe(true)
    const heroPlaque = page.locator('.hero-copy .victorian-plaque')
    const compactPlaque = page.locator('.hero-meta .victorian-plaque')
    await expect(heroPlaque).toContainText('Full Stack Developer')
    const heroPlaqueBox = await heroPlaque.boundingBox()
    const heroArtBox = await heroPlaque.locator('img').boundingBox()
    expect(heroArtBox!.width / heroArtBox!.height).toBeCloseTo(1672 / 941, 1)
    const heroLabelBox = await heroPlaque.locator('.victorian-plaque__label').boundingBox()
    expect(heroLabelBox!.x - heroPlaqueBox!.x).toBeGreaterThanOrEqual(25)
    expect(heroPlaqueBox!.x + heroPlaqueBox!.width - heroLabelBox!.x - heroLabelBox!.width).toBeGreaterThanOrEqual(25)
    await expect.poll(() => heroPlaque.locator('.victorian-plaque__label').evaluate(element => getComputedStyle(element, '::before').content)).toBe('"—"')
    await expect.poll(() => heroPlaque.locator('.victorian-plaque__label').evaluate(element => getComputedStyle(element, '::after').content)).toBe('"—"')
    await expect(compactPlaque).toContainText('PORTFOLIO — 2026')
    const compactSize = await compactPlaque.boundingBox()
    const ctaSize = await cta.boundingBox()
    expect(compactSize!.width).toBeLessThan(ctaSize!.width)
    await expect(compactPlaque.locator('img')).toHaveAttribute('src', '/images/victorian-portfolio-frame.png')
    await expect(heroPlaque.locator('img')).toHaveAttribute('aria-hidden', 'true')
    await expect(heroPlaque.locator('img')).toHaveAttribute('role', 'presentation')

    const headerBox = await header.boundingBox()
    const heroBox = await hero.boundingBox()
    expect(headerBox).not.toBeNull()
    expect(heroBox).not.toBeNull()
    expect(heroBox!.height).toBeGreaterThanOrEqual(viewport.height - headerBox!.height - 2)
    if (viewport.width >= 901) {
      expect(heroBox!.y + heroBox!.height).toBeLessThanOrEqual(viewport.height + 2)
    }
    const cornerBoxes = await Promise.all((await corners.all()).map(corner => corner.boundingBox()))
    const [topLeft, topRight, bottomLeft, bottomRight] = cornerBoxes
    for (const box of cornerBoxes) {
      expect(box).not.toBeNull()
      expect(box!.x).toBeGreaterThanOrEqual(0)
      expect(box!.x + box!.width).toBeLessThanOrEqual(viewport.width + 1)
      expect(box!.width).toBeLessThanOrEqual(viewport.width <= 600 ? 44 : 76)
    }
    expect(Math.abs(topLeft!.y - topRight!.y)).toBeLessThan(1)
    expect(Math.abs(bottomLeft!.y - bottomRight!.y)).toBeLessThan(1)
    expect(Math.abs(topLeft!.x - (viewport.width - topRight!.x - topRight!.width))).toBeLessThan(1)
    expect(Math.abs(bottomLeft!.x - (viewport.width - bottomRight!.x - bottomRight!.width))).toBeLessThan(1)
    if (viewport.width >= 901) {
      const innerBoxes = await Promise.all((await innerCorners.all()).map(corner => corner.boundingBox()))
      const [topPageLeft, topPageRight, bottomPageLeft, bottomPageRight] = innerBoxes
      expect(topPageLeft!.x + topPageLeft!.width).toBeLessThan(viewport.width / 2)
      expect(topPageRight!.x).toBeGreaterThan(viewport.width / 2)
      expect(Math.abs(topPageLeft!.y - topPageRight!.y)).toBeLessThan(1)
      expect(Math.abs(bottomPageLeft!.y - bottomPageRight!.y)).toBeLessThan(1)
    }

    const geometry = await page.evaluate(() => {
      const hero = document.querySelector('.hero')!.getBoundingClientRect()
      const copy = document.querySelector('.hero-copy')!.getBoundingClientRect()
      const meta = document.querySelector('.hero-meta')!.getBoundingClientRect()
      const illustration = document.querySelector('.investigation')!.getBoundingClientRect()
      const cta = document.querySelector('.hero-primary')!.getBoundingClientRect()
      const name = document.querySelector('#hero-title')! as HTMLElement
      const style = getComputedStyle(document.querySelector('.hero-primary')!)
      return {
        viewportWidth: innerWidth,
        scrollWidth: document.documentElement.scrollWidth,
        copyLeft: copy.left,
        copyRight: copy.right,
        copyTop: copy.top,
        copyBottom: copy.bottom,
        metaTop: meta.top,
        metaBottom: meta.bottom,
        illustrationTop: illustration.top,
        illustrationBottom: illustration.bottom,
        heroTop: hero.top,
        heroBottom: hero.bottom,
        ctaLeft: cta.left,
        ctaRight: cta.right,
        ctaWidth: cta.width,
        nameWidth: name.clientWidth,
        nameScrollWidth: name.scrollWidth,
        ctaColor: style.color,
        ctaBackground: style.backgroundColor,
      }
    })
    expect(geometry.scrollWidth).toBeLessThanOrEqual(geometry.viewportWidth + 1)
    expect(geometry.copyLeft).toBeGreaterThanOrEqual(0)
    expect(geometry.copyRight).toBeLessThanOrEqual(viewport.width + 1)
    expect(geometry.copyTop).toBeGreaterThanOrEqual(geometry.heroTop - 1)
    expect(geometry.copyBottom).toBeLessThanOrEqual(geometry.heroBottom + 1)
    expect(geometry.metaTop).toBeGreaterThanOrEqual(geometry.heroTop - 1)
    expect(geometry.metaBottom).toBeLessThanOrEqual(geometry.heroBottom + 1)
    if (viewport.width >= 901) {
      const compactBox = await compactPlaque.boundingBox()
      const metadataBox = await page.locator('.hero-meta > span:last-child').boundingBox()
      expect(compactBox!.x).toBeGreaterThan(metadataBox!.x)
      expect(compactBox!.y + compactBox!.height).toBeLessThanOrEqual(viewport.height + 1)
    }
    expect(geometry.illustrationTop).toBeGreaterThanOrEqual(geometry.heroTop - 1)
    expect(geometry.illustrationBottom).toBeLessThanOrEqual(geometry.heroBottom + 1)
    expect(geometry.ctaLeft).toBeGreaterThanOrEqual(0)
    expect(geometry.ctaRight).toBeLessThanOrEqual(viewport.width + 1)
    expect(geometry.ctaWidth).toBeGreaterThan(100)
    const foreground = luminance(geometry.ctaColor)
    const background = luminance(geometry.ctaBackground === 'rgba(0, 0, 0, 0)' ? 'rgb(239, 227, 197)' : geometry.ctaBackground)
    const contrast = (Math.max(foreground, background) + 0.05) / (Math.min(foreground, background) + 0.05)
    expect(contrast).toBeGreaterThanOrEqual(4.5)
    if (viewport.name === 'desktop' || viewport.name === 'mobile') {
      const beforeHover = await cta.boundingBox()
      const beforeFilter = await ctaFrame.evaluate(element => getComputedStyle(element).filter)
      await cta.hover()
      await page.waitForTimeout(200)
      const afterHover = await cta.boundingBox()
      const afterFilter = await ctaFrame.evaluate(element => getComputedStyle(element).filter)
      expect(afterHover!.width).toBe(beforeHover!.width)
      expect(afterHover!.height).toBe(beforeHover!.height)
      expect(afterFilter).not.toBe(beforeFilter)
      await page.screenshot({ path: `test-results/visual-review-01/home-${viewport.name}-hover.png` })
    }
    if (viewport.width >= 1024) {
      expect(geometry.nameScrollWidth).toBeLessThanOrEqual(geometry.nameWidth + 1)
      const subtitle = await page.locator('.hero-subtitle').evaluate(element => {
        const style = getComputedStyle(element)
        return { height: element.getBoundingClientRect().height, lineHeight: Number.parseFloat(style.lineHeight) }
      })
      expect(subtitle.height).toBeLessThanOrEqual(subtitle.lineHeight + 1)
    }

    await page.getByRole('button', { name: 'PT-BR' }).click()
    await expect(heroPlaque).toContainText('Desenvolvedor Full Stack')
    await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR')
    const translatedLabelBox = await heroPlaque.locator('.victorian-plaque__label').boundingBox()
    expect(translatedLabelBox!.x - heroPlaqueBox!.x).toBeGreaterThanOrEqual(25)
    expect(heroPlaqueBox!.x + heroPlaqueBox!.width - translatedLabelBox!.x - translatedLabelBox!.width).toBeGreaterThanOrEqual(24)
    const plaqueBounds = await heroPlaque.boundingBox()
    expect(plaqueBounds!.x).toBeGreaterThanOrEqual(0)
    expect(plaqueBounds!.x + plaqueBounds!.width).toBeLessThanOrEqual(viewport.width + 1)
    await expect(page.getByRole('navigation', { name: 'Primary navigation' }).getByRole('link', { name: 'Projetos' })).toBeVisible()
    await page.getByRole('navigation', { name: 'Primary navigation' }).getByRole('link', { name: 'Projetos' }).click()
    await expect(page).toHaveURL(/#work$/)
    await expect(page.getByRole('navigation', { name: 'Primary navigation' }).getByRole('link', { name: 'Projetos' })).toHaveAttribute('aria-current', 'location')
    await page.goto('/')
    await page.locator('.hero-primary').click()
    await expect(page).toHaveURL(/#work$/)
  })
}

test('plaque variants appear in the design system', async ({ page }) => {
  await page.goto('/design-system')
  const actionSection = page.locator('#buttons')
  await expect(actionSection.locator('.ornate-button')).toHaveCount(4)
  await expect(actionSection.locator('.parchment-button')).toHaveCount(2)
  await expect(actionSection.getByRole('button', { name: 'Unavailable' })).toBeDisabled()
  await actionSection.scrollIntoViewIfNeeded()
  await actionSection.screenshot({ path: 'test-results/visual-review-01/design-system-buttons.png' })
  const section = page.locator('#plaques')
  await section.scrollIntoViewIfNeeded()
  await expect(section.locator('.victorian-plaque--hero')).toHaveCount(2)
  await expect(section.locator('.victorian-plaque--compact')).toHaveCount(1)
  await section.locator('.victorian-plaque--compact img').scrollIntoViewIfNeeded()
  await expect.poll(() => section.locator('.victorian-plaque--compact img').evaluate((image: HTMLImageElement) => image.complete && image.naturalWidth > 0)).toBe(true)
  const translatedPlaque = section.locator('.victorian-plaque--hero[lang="pt-BR"]')
  const translatedFrame = await translatedPlaque.boundingBox()
  const translatedLabel = await translatedPlaque.locator('.victorian-plaque__label').boundingBox()
  expect(translatedLabel!.x).toBeGreaterThanOrEqual(translatedFrame!.x + 10)
  expect(translatedLabel!.x + translatedLabel!.width).toBeLessThanOrEqual(translatedFrame!.x + translatedFrame!.width - 10)
  await section.screenshot({ path: 'test-results/visual-review-01/design-system-plaques.png' })
})
