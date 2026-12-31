import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

test('the skip link moves keyboard focus to the main content on every route', async ({
  page,
}) => {
  for (const path of [
    '/',
    '/projects/tradesphere',
    '/resume',
    '/not-a-route',
  ]) {
    await test.step(path, async () => {
      await page.goto(path)
      const main = page.getByRole('main')
      await expect(main).toBeVisible()

      await page.keyboard.press('Tab')
      const skipLink = page.getByRole('link', { name: 'Skip to content' })
      await expect(skipLink).toBeFocused()

      await page.keyboard.press('Enter')
      await expect(main).toBeFocused()
      await expect(page).toHaveURL(/#main$/)
    })
  }
})

test('LumoSense keeps the lamp slider accessible and responds to ambient light', async ({
  page,
}) => {
  await page.goto('/projects/lumosense')
  const slider = page.getByRole('slider', { name: 'Ambient light' })
  await expect(slider).toHaveValue('35')
  await slider.scrollIntoViewIfNeeded()
  await slider.click({ trial: true })
  await slider.press('PageUp')
  await expect(slider).toHaveValue('45')
  await expect(page.getByText('BRIGHT', { exact: true })).toBeVisible()
  await slider.press('ArrowLeft')
  await expect(slider).toHaveValue('44')
  await expect(page.getByText('LOW LIGHT', { exact: true })).toBeVisible()
})

test('Wasantha Hardware links to its case study and source', async ({
  page,
}) => {
  await page.goto('/')
  await page.getByRole('tab', { name: /Wasantha Hardware/ }).click()
  const card = page.getByRole('article', { name: 'Wasantha Hardware' })
  await expect(card).toBeVisible()
  await card.getByRole('link', { name: 'View case study' }).click()
  await expect(page).toHaveURL('/projects/wasantha-hardware')
  await expect(
    page.getByRole('heading', { level: 1, name: 'Wasantha Hardware' }),
  ).toBeVisible()
  await expect(page.getByText(/only lorry/)).toBeVisible()
  await expect(
    page.getByRole('link', { name: 'Explore source on GitHub' }),
  ).toHaveAttribute(
    'href',
    'https://github.com/minuraDinupriya/hardware-quote-and-delivery',
  )
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true)
})

test('project showcase switches tabs with the keyboard and keeps dark/light panels accessible', async ({
  page,
}) => {
  await page.goto('/')
  const work = page.locator('#work')
  await work.scrollIntoViewIfNeeded()

  const tradesphereTab = page.getByRole('tab', { name: /TradeSphere/ })
  await tradesphereTab.focus()
  await page.keyboard.press('ArrowDown')
  const lostFoundTab = page.getByRole('tab', { name: /Lost & Found/ })
  await expect(lostFoundTab).toBeFocused()
  await expect(lostFoundTab).toHaveAttribute('aria-selected', 'true')
  await expect(
    page.getByRole('article', { name: 'Sri Lanka Smart Lost & Found' }),
  ).toBeVisible()

  const { violations } = await new AxeBuilder({ page })
    .include('#work')
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze()
  expect(
    violations.map(({ id, nodes }) => ({
      id,
      targets: nodes.map(({ target }) => target),
    })),
  ).toEqual([])
})

test('opens a case study from the homepage and preserves browser history', async ({
  page,
}) => {
  await page.goto('/')
  await page.locator('a.button-primary[href="#work"]').click()
  await expect(page).toHaveURL(/\/#work$/)
  const projects = page.locator('#work')
  await expect(projects).toBeInViewport()

  await page
    .getByRole('article', { name: 'TradeSphere' })
    .getByRole('link', { name: /^View case study/ })
    .click()
  await expect(page).toHaveURL(/\/projects\/tradesphere$/)
  await expect(page).toHaveTitle('TradeSphere | Minura Ranaweera')
  await expect(
    page.getByRole('heading', { level: 1, name: 'TradeSphere' }),
  ).toBeVisible()
  await expect(
    page.getByRole('link', { name: /Explore source on GitHub/ }),
  ).toHaveAttribute('href', 'https://github.com/minuraDinupriya/tradesphere')

  await page.goBack()
  await expect(projects).toBeFocused()
  await page.goForward()
  await expect(
    page.getByRole('heading', { level: 1, name: 'TradeSphere' }),
  ).toBeVisible()
})

test('loads a case study deep link on refresh', async ({ page }) => {
  await page.goto('/projects/focuspilot')
  const heading = page.getByRole('heading', { level: 1, name: 'FocusPilot' })
  await expect(heading).toBeVisible()
  await page.reload()
  await expect(heading).toBeVisible()
  await expect(page).toHaveTitle('FocusPilot | Minura Ranaweera')
})

test('missing pages set their own metadata and link back to the portfolio', async ({
  page,
}) => {
  for (const path of ['/not-a-route', '/projects/not-a-project']) {
    await test.step(path, async () => {
      await page.goto(path)
      await expect(
        page.getByRole('heading', { name: /This route left/ }),
      ).toBeVisible()
      await expect(page).toHaveTitle('Page not found | Minura Ranaweera')
      await expect(page.locator('meta[name="description"]')).toHaveAttribute(
        'content',
        'This portfolio page is unavailable.',
      )
      await page.getByRole('link', { name: 'Return to portfolio' }).click()
      await expect(page).toHaveTitle(
        'Minura Ranaweera | Software Engineering Portfolio',
      )
    })
  }
})

test('case study section links move focus and support browser history', async ({
  page,
}) => {
  await page.goto('/projects/tradesphere?ref=portfolio#architecture')

  const architecture = page.getByRole('heading', { name: 'Architecture' })
  const testing = page.getByRole('heading', { name: 'Testing & workflows' })
  await expect(architecture).toBeFocused()
  await expect(architecture).toBeInViewport()

  const sectionLinks = page.getByRole('navigation', { name: 'On this page' })
  const testingLink = sectionLinks.getByRole('link', { name: 'Testing' })
  await expect(testingLink).toBeVisible()
  await testingLink.press('Enter')
  await expect(page).toHaveURL('/projects/tradesphere?ref=portfolio#testing')
  await expect(testing).toBeFocused()
  await expect(testing).toBeInViewport()

  await page.goBack()
  await expect(architecture).toBeFocused()
  await page.goForward()
  await expect(testing).toBeFocused()
})

test('reopening the current case study section returns focus to its heading', async ({
  page,
}) => {
  await page.goto('/projects/tradesphere#architecture')

  const heading = page.getByRole('heading', { name: 'Architecture' })
  await expect(heading).toBeFocused()
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
  await expect(heading).not.toBeInViewport()

  const sectionLink = page
    .getByRole('navigation', { name: 'On this page' })
    .getByRole('link', { name: 'Architecture' })
  await sectionLink.press('Enter')

  await expect(heading).toBeFocused()
  await expect(heading).toBeInViewport()
})

test('the résumé is downloadable and contact actions use the correct destinations', async ({
  page,
}) => {
  await page.goto('/resume')
  await expect(
    page.getByRole('heading', { level: 1, name: 'Résumé' }),
  ).toBeVisible()
  await expect(
    page.getByRole('link', { name: 'minuraranaweera@gmail.com' }),
  ).toHaveAttribute('href', 'mailto:minuraranaweera@gmail.com')
  const contact = page.getByRole('region', { name: 'Contact' })
  await expect(contact.getByRole('link', { name: /^GitHub/ })).toHaveAttribute(
    'href',
    'https://github.com/minuraDinupriya',
  )
  const linkedIn = contact.getByRole('link', { name: /^LinkedIn/ })
  await expect(linkedIn).toHaveAttribute(
    'href',
    'https://www.linkedin.com/in/minura-ranaweera',
  )
  await expect(linkedIn).toHaveAttribute('rel', /\bnoopener\b/)

  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('link', { name: 'Download résumé (PDF)' }).click(),
  ])
  expect(download.suggestedFilename()).toBe('minura-ranaweera-resume.pdf')
  expect(await download.failure()).toBeNull()
})

test('the narrow-screen menu opens with the keyboard, closes with Escape, and navigates', async ({
  page,
}, testInfo) => {
  test.skip(
    testInfo.project.name === 'desktop',
    'The desktop navigation stays visible',
  )

  await page.goto('/')
  const menu = page.getByRole('button', { name: 'Open menu', exact: true })
  const close = page.getByRole('button', { name: 'Close menu' })
  const navigation = page.getByRole('navigation', { name: 'Mobile' })
  await expect(navigation).toBeHidden()

  await menu.focus()
  await page.keyboard.press('Enter')
  await expect(menu).toHaveAttribute('aria-expanded', 'true')
  await expect(close).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(menu).toBeFocused()
  await expect(navigation).toBeHidden()

  await page.keyboard.press('Enter')
  await navigation.getByRole('link', { name: /Expertise/ }).click()
  await expect(page).toHaveURL(/\/#expertise$/)
  await expect(navigation).toBeHidden()
  await expect(page.locator('#expertise')).toBeFocused()
})

test('homepage section links move keyboard focus to their destinations', async ({
  page,
}, testInfo) => {
  await page.goto('/resume')
  const isDesktop = testInfo.project.name === 'desktop'
  const navigation = page.getByRole('navigation', {
    name: isDesktop ? 'Primary' : 'Mobile',
  })

  for (const name of ['About', 'Experience', 'Contact']) {
    await test.step(name, async () => {
      if (!isDesktop) {
        await page.getByRole('button', { name: 'Open menu' }).press('Enter')
        await expect(
          page.getByRole('button', { name: 'Close menu' }),
        ).toBeFocused()
      }
      const link = navigation.getByRole('link', { name })
      await link.focus()
      await expect(link).toBeFocused()
      await page.keyboard.press('Enter')

      const hash = `#${name.toLowerCase()}`
      await expect(page).toHaveURL(`/${hash}`)
      await expect(page.locator(`section${hash}`)).toBeFocused()
    })
  }
})

test('the homepage fits the viewport and passes automated accessibility checks', async ({
  page,
}, testInfo) => {
  await page.goto('/')
  await expect(
    page.getByRole('heading', { level: 1, name: /Minura\s*Ranaweera/i }),
  ).toBeVisible()

  const hasHorizontalOverflow = await page.evaluate(() => {
    const root = document.documentElement
    return root.scrollWidth > root.clientWidth
  })
  expect(hasHorizontalOverflow).toBe(false)

  const { violations } = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze()
  expect(
    violations.map(({ id, nodes }) => ({
      id,
      targets: nodes.map(({ target }) => target),
    })),
  ).toEqual([])

  if (process.env.PLAYWRIGHT_CAPTURE === '1') {
    await page.screenshot({
      path: testInfo.outputPath('homepage.png'),
      fullPage: true,
      animations: 'disabled',
    })
  }
})

async function maxChannelDiff(
  page: import('@playwright/test').Page,
  first: Buffer,
  second: Buffer,
): Promise<number> {
  return page.evaluate(
    async ([a, b]) => {
      const load = (src: string) =>
        new Promise<HTMLImageElement>((resolve, reject) => {
          const img = new Image()
          img.onload = () => resolve(img)
          img.onerror = reject
          img.src = src
        })
      const [imgA, imgB] = await Promise.all([load(a), load(b)])
      const canvas = document.createElement('canvas')
      canvas.width = imgA.width
      canvas.height = imgA.height
      const ctx = canvas.getContext('2d')!
      ctx.drawImage(imgA, 0, 0)
      const dataA = ctx.getImageData(0, 0, canvas.width, canvas.height).data
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.drawImage(imgB, 0, 0)
      const dataB = ctx.getImageData(0, 0, canvas.width, canvas.height).data
      let maxDiff = 0
      for (let i = 0; i < dataA.length; i += 4) {
        const dr = Math.abs((dataA[i] ?? 0) - (dataB[i] ?? 0))
        const dg = Math.abs((dataA[i + 1] ?? 0) - (dataB[i + 1] ?? 0))
        const db = Math.abs((dataA[i + 2] ?? 0) - (dataB[i + 2] ?? 0))
        if (dr > maxDiff) maxDiff = dr
        if (dg > maxDiff) maxDiff = dg
        if (db > maxDiff) maxDiff = db
      }
      return maxDiff
    },
    [
      `data:image/png;base64,${first.toString('base64')}`,
      `data:image/png;base64,${second.toString('base64')}`,
    ] as const,
  )
}

test('cursor trail fades and lets clicks through', async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'Mouse interaction')
  await page.goto('/')
  const trail = page.locator('.fluid-cursor')
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await expect(trail).toBeVisible()
  const clip = { x: 520, y: 180, width: 340, height: 220 }
  const snap = () => page.screenshot({ clip, animations: 'disabled' })
  const resting = await snap()

  await page.mouse.move(540, 240)
  await page.mouse.move(790, 310, { steps: 12 })
  await expect
    .poll(async () => maxChannelDiff(page, resting, await snap()), {
      timeout: 6000,
    })
    .toBeGreaterThan(10)
  if (process.env.PLAYWRIGHT_CAPTURE === '1') {
    await page.screenshot({ path: testInfo.outputPath('trail.png') })
  }
  await expect
    .poll(async () => maxChannelDiff(page, resting, await snap()), {
      intervals: [400],
      timeout: 12000,
    })
    .toBeLessThanOrEqual(2)
  await page.mouse.click(700, 260)
  await expect
    .poll(async () => maxChannelDiff(page, resting, await snap()), {
      timeout: 6000,
    })
    .toBeGreaterThan(10)
  await page.getByRole('link', { name: 'Explore my work' }).click()
  await expect(page).toHaveURL(/#work$/)
})

test('cursor stays active with reduced motion and a previous off setting', async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'Mouse interaction')
  await page.goto('/')
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.evaluate(() => localStorage.setItem('portfolio.cursor', 'off'))
  await page.reload()
  await expect(page.getByRole('button', { name: /Cursor FX/ })).toHaveCount(0)
  const trail = page.locator('.fluid-cursor')
  await expect(trail).toBeVisible()
  const clip = { x: 180, y: 220, width: 300, height: 200 }
  const snap = () => page.screenshot({ clip, animations: 'disabled' })
  const resting = await snap()

  await page.mouse.move(240, 300)
  await page.mouse.move(380, 320, { steps: 6 })
  await expect
    .poll(async () => maxChannelDiff(page, resting, await snap()), {
      intervals: [200],
      timeout: 6000,
    })
    .toBeGreaterThan(15)
})

test('touch input does not create a cursor trail', async ({
  page,
  isMobile,
}) => {
  test.skip(!isMobile, 'Touch interaction')
  await page.goto('/')
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  const canvas = page.locator('.fluid-cursor')
  const initial = await canvas.evaluate((el) => (el as HTMLCanvasElement).width)
  await page.touchscreen.tap(120, 280)
  await expect(canvas).toHaveJSProperty('width', initial)
})

test('portrait starts evenly split and respects reduced motion', async ({
  page,
}) => {
  await page.goto('/')
  const canvas = page.locator('.portrait-canvas')
  const frame = page.locator('.portrait-frame')
  const center = 'inset(0px 0px 0px 50%)'
  await expect(
    page.getByRole('img', { name: 'Portrait of Minura Ranaweera' }),
  ).toBeVisible()
  await expect(canvas).toBeVisible()
  await expect(canvas).toHaveCSS('clip-path', center)
  if (process.env.PLAYWRIGHT_CAPTURE === '1') {
    await frame.screenshot({
      path: test.info().outputPath('split.png'),
      animations: 'disabled',
    })
  }
  await frame.hover({ position: { x: 80, y: 150 } })
  await expect(canvas).toHaveCSS('clip-path', center)
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await frame.hover({ position: { x: 90, y: 150 } })
  await expect(canvas).not.toHaveCSS('clip-path', center)
  await page.mouse.move(0, 0)
  await expect(canvas).toHaveCSS('clip-path', center)
})

test('terminal lists and opens project shortcuts', async ({ page }) => {
  const input = page.getByRole('textbox', { name: 'Terminal command' })
  const output = page.locator('.terminal-body')
  await page.goto('/')
  await input.fill('projects')
  await input.press('Enter')
  for (const command of [
    'lumosense',
    'lostfound',
    'hardware',
    'tradesphere',
    'focuspilot',
  ]) {
    await expect(output).toContainText('(' + command + ')')
  }
  await input.fill(' LumoSense ')
  await input.press('Enter')
  await expect(page).toHaveURL('/projects/lumosense')
  await page.goBack()
  await input.fill('lostfound')
  await input.press('Enter')
  await expect(page).toHaveURL('/projects/smart-lost-and-found-sl')
})

test('terminal keeps long output wrapped and the next prompt visible', async ({
  page,
}) => {
  await page.goto('/')
  const terminal = page.locator('.terminal-body')
  const input = page.getByRole('textbox', { name: 'Terminal command' })
  const longCommand = 'x'.repeat(300)
  await input.fill(longCommand)
  await input.press('Enter')
  await expect(terminal).toContainText('Command not found: ' + longCommand)
  expect(
    await terminal.evaluate((el) => el.scrollWidth <= el.clientWidth),
  ).toBe(true)

  for (let i = 0; i < 8; i++) {
    await input.fill('help')
    await input.press('Enter')
  }
  await expect(input).toBeFocused()
  await expect
    .poll(() =>
      terminal.evaluate(
        (el) =>
          el.scrollHeight > el.clientHeight &&
          el.scrollHeight - el.scrollTop - el.clientHeight < 2,
      ),
    )
    .toBe(true)
  await input.fill('clear')
  await input.press('Enter')
  await expect(terminal.locator('.terminal-line')).toHaveCount(0)
  await expect(input).toBeFocused()
})

test('terminal history restores the unfinished command', async ({ page }) => {
  await page.goto('/')
  const command = page.getByRole('textbox', { name: 'Terminal command' })

  for (const value of ['help', 'about']) {
    await command.fill(value)
    await command.press('Enter')
    await expect(command).toHaveValue('')
  }

  await command.fill('pro')
  await command.press('ArrowUp')
  await expect(command).toHaveValue('about')
  await command.press('ArrowUp')
  await expect(command).toHaveValue('help')
  await command.press('ArrowDown')
  await expect(command).toHaveValue('about')
  await command.press('ArrowDown')
  await expect(command).toHaveValue('pro')
})

test('respects reduced motion for reveals and Lost & Found SVG packet motion', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')

  const hiddenReveals = await page.evaluate(() => {
    const nodes = Array.from(document.querySelectorAll('.reveal'))
    return nodes.filter((node) => getComputedStyle(node).opacity !== '1').length
  })
  expect(hiddenReveals).toBe(0)

  await page.getByRole('tab', { name: /Lost & Found/ }).click()
  await expect(page.locator('#work animateMotion')).toHaveCount(0)
})

test('dynamic class updates keep revealed lab and showcase panels visible', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('/')
  const skip = page.getByRole('button', { name: /Skip intro/ })
  if (await skip.isVisible().catch(() => false)) await skip.click()

  const showcase = page.locator('.showcase-shell')
  await showcase.scrollIntoViewIfNeeded()
  await page.getByRole('tab', { name: /Lost & Found/ }).click()
  await expect(showcase).toHaveAttribute('data-revealed', 'true')
  await expect(showcase).toHaveCSS('opacity', '1')

  const lab = page.locator('.lab-console')
  await lab.scrollIntoViewIfNeeded()
  await page.getByRole('button', { name: /Start simulation/ }).click()
  await expect(lab).toHaveAttribute('data-revealed', 'true')
  await expect(lab).toHaveCSS('opacity', '1')
  await page.getByRole('button', { name: /Pause/ }).click()
})

test('steps through the engineering demo and accepts terminal commands', async ({
  page,
}) => {
  await page.goto('/')
  await page.getByRole('button', { name: /Step through/ }).click()
  await expect(page.locator('.lab-result')).toContainText('processing: true')
  await page.getByRole('button', { name: /Reset/ }).click()
  await expect(page.locator('.lab-result')).toContainText('waiting')
  const command = page.getByRole('textbox', { name: 'Terminal command' })
  await command.fill('help')
  await command.press('Enter')
  await expect(page.locator('.terminal-body')).toContainText('Commands:')
})
