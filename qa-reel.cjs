const assert = require('node:assert/strict');
const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM || '/usr/bin/chromium', args: ['--no-sandbox'] });
  try {
    const context = await browser.newContext({ timezoneId: 'Pacific/Kiritimati', viewport: {width: 375, height: 800} });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.goto(process.env.BASE_URL || 'http://127.0.0.1:8784');
    const search = page.getByRole('searchbox');
    await search.fill('<img src=x>');
    await page.getByText('No matches.').waitFor();
    await search.fill('  MOBILE STICKY  ');
    await page.getByRole('heading',{name:'Mobile Sticky Pod'}).waitFor();
    await context.setOffline(true);
    await page.getByRole('button',{name:'Add to bag'}).dblclick();
    await page.getByRole('button',{name:'Bag (2)',exact:true}).click();
    assert.match(await page.locator('output').innerText(), /100/);
    const remove = page.getByRole('button',{name:'Remove one Mobile Sticky Pod'});
    await remove.focus();
    await page.keyboard.press('Enter');
    assert.equal(await remove.evaluate(el => el === document.activeElement), true);
    await page.keyboard.press('Enter');
    assert.equal(await page.locator('output').innerText(), 'Your bag is empty.');
    assert.equal(await page.locator('#close').evaluate(el => el === document.activeElement), true);
    await context.setOffline(false);
    await page.reload();
    await page.getByRole('button',{name:'Bag (0)',exact:true}).waitFor();
    assert.deepEqual(errors,[]);
    console.log('Afterglow demo reel passed');
  } finally { await browser.close(); }
})().catch(err => { console.error(err); process.exitCode = 1; });
