import assert from 'node:assert/strict'
import { chromium } from 'playwright'
const base = 'http://127.0.0.1:' + Number(process.argv[2] || 3000)
const browser = await chromium.launch({ channel: 'chrome', headless: true })
const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' })
page.setDefaultTimeout(12000)
const errors = []
page.on('pageerror', (e) => errors.push(e.message))
page.on('response', (r) => {
  if (r.status() === 404) errors.push(r.url())
})
async function logo() {
  await page.locator('header:visible img').evaluate((img) => img.decode())
  assert(await page.locator('header:visible img').evaluate((img) => img.naturalWidth > 0))
}
async function go(path) {
  const r = await page.goto(base + path, { waitUntil: 'load' })
  assert.equal(r.status(), 200)
  await logo()
  await page.waitForTimeout(300)
}
try {
  await go('/')
  assert(await page.locator('video').evaluate((v) => v.paused))
  await page.locator('.hero-controls button').click()
  await page.waitForFunction(() => !document.querySelector('video').paused)
  await page.locator('.hero-controls button').click()
  await page.locator('.svc-nav button:visible').click()
  await page.keyboard.press('Escape')
  assert.equal(await page.locator('.mega').isVisible(), false)
  for (const path of ['/about', '/projects', '/services/geophysics']) {
    if (path.startsWith('/services')) await page.locator('.svc-nav button:visible').click()
    await page.locator('header:visible a[href="' + path + '"]').click()
    await page.waitForURL(base + path)
    await logo()
    await page.reload()
    await logo()
    await page.goBack()
    await logo()
  }
  await go('/services/geophysics')
  await page.locator('a[href="/services/geophysics/electrical"]').first().click()
  await page
    .getByText(/АМТЗ · аудиомагнитотеллурическое/)
    .first()
    .waitFor()
  await page.getByRole('button', { name: 'Поляризуемость', exact: true }).click()
  await page.getByText(/Повышенная поляризуемость/).waitFor()
  await go('/services/drilling')
  assert.match(await page.locator('main').innerText(), /колонковое бурение/i)
  await go('/projects')
  await page.selectOption('[name=area]', { label: 'Чукотский автономный округ' })
  await page.waitForFunction(() => document.querySelectorAll('.project-row').length === 7)
  await page.selectOption('[name=work]', 'drilling')
  await page.selectOption('[name=year]', '2025')
  await page.selectOption('[name=client]', 'Polyus')
  await page.selectOption('[name=mineral]', 'gold')
  await page.waitForURL(/mineral=gold/)
  await page.reload()
  await page.locator('#project-1').waitFor()
  await page.locator('#project-1').click()
  await page.waitForURL(/marsianskaya/)
  await page.goBack()
  await page.getByText('Сбросить фильтры').click()
  await page.waitForFunction(() => document.querySelectorAll('.project-row').length === 21)
  await go('/equipment')
  await page.getByRole('button', { name: /Геофизическое/ }).click()
  await page
    .getByText(/станция АМТЗ NORD/)
    .first()
    .waitFor()
  await go('/investors')
  await page.locator('#licenses').waitFor()
  await page.locator('.tools:visible button').last().click()
  await page.locator('.tools:visible button').first().click()
  await page.waitForURL(/en\/investors/)
  await logo()
  assert.equal(await page.locator('html').getAttribute('lang'), 'en')
  assert(await page.locator('html').evaluate((x) => x.classList.contains('dark')))
  await page.setViewportSize({ width: 320, height: 700 })
  await go('/en/projects/marsianskaya')
  await page.locator('.burger:visible').click()
  await page.locator('.svc-nav button:visible').click()
  await page.locator('.mega:visible a[href="/en/services/drilling"]').click()
  await page.waitForURL(/en\/services\/drilling/)
  await page.locator('.tools:visible button').last().click()
  console.log(
    'Navigation, logos, video, AMT, drilling, filters, equipment, investor, dark mode and language passed',
  )
  const pdf = { name: 'example.pdf', mimeType: 'application/pdf', buffer: Buffer.from('%PDF-1.4\n%%EOF') }
  await page.route('**/api/**', async (route) => {
    assert(route.request().postDataBuffer().includes('example.pdf'))
    await route.fulfill({ json: { success: true } })
  })
  await go('/contacts#brief')
  await page.fill('[name=name]', 'Test')
  await page.fill('[name=email]', 'test@example.invalid')
  await page.fill('[name=task]', 'Automated test')
  await page.setInputFiles('[name=brief]', pdf)
  await page.check('[name=consent]')
  await page.locator('form button').click()
  await page.getByText('Заявка отправлена.').waitFor()
  await go('/career')
  for (const [id, value] of Object.entries({
    fullName: 'Test',
    email: 'test@example.invalid',
    position: 'Test',
    phone: '+70000000000',
  }))
    await page.fill('#' + id, value)
  await page.setInputFiles('#resume', pdf)
  await page.check('#resume-consent')
  await page.locator('form button[type=submit]').click()
  await page.locator('#application-form h3').waitFor()
  assert.deepEqual(errors, [])
  console.log('Both forms passed against intercepted responses. No mail sent.')
} finally {
  await browser.close()
}
