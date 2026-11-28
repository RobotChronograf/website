import {test,expect} from '@playwright/test'
for(const viewport of [{width:1440,height:900},{width:390,height:844}]){
 test('Homepage and live demo '+viewport.width,async({page})=>{
  await page.setViewportSize(viewport)
  const errors=[];page.on('pageerror',e=>errors.push(e.message))
  const response=await page.goto('/')
  expect(response.headers()['x-robots-tag']).toContain('noindex')
  await expect(page.locator('h1')).toHaveCount(1)
  await expect(page.locator('#rgc-qr-json')).toHaveCount(1)
  await expect(page.locator('#rgc-qr-cert')).toHaveCount(1)
  await expect(page.locator('#rgc-hex-main')).toContainText('RGC-16 Timeword')
  await expect.poll(()=>page.locator('#rgc-qr-json canvas').evaluate(c=>{const x=c.getContext('2d').getImageData(0,0,c.width,c.height).data;return x.some((b,i)=>i%4===3&&b>0)})).toBe(true)
  await expect(page.locator('#ontology')).toBeVisible()
  await expect(page.locator('#contact')).toBeAttached()
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true)
  await page.screenshot({path:'test-results/home-'+viewport.width+'.png',fullPage:true})
  await page.locator('#inspect-snapshot').click()
  await expect(page.getByRole('heading',{name:'RGC snapshot inspection'})).toBeVisible()
  await expect(page.getByText('UNVERIFIED · no certificate')).toBeVisible()
  expect(errors).toEqual([])
 })
}
test('Empty CMS and missing articles fail closed',async({page})=>{
 await page.goto('/articles');await expect(page.getByText('Editorial integration in preparation')).toBeVisible()
 const r=await page.goto('/articles/nonexistent');expect(r.status()).toBe(404)
 const robots=await page.request.get('/robots.txt');expect(await robots.text()).toContain('Disallow: /')
})
