import {test,expect} from '@playwright/test'
const routes=[['/about','About Robot Chronograf'],['/authors/pasquale-ranieri','Pasquale Ranieri — project originator'],['/research-methodology','Research Methodology'],['/editorial-policy','Editorial Policy'],['/research-status','Research Status']]
for(const viewport of [{width:1440,height:900},{width:390,height:844}]){
 test('Institutional pages, navigation and noindex '+viewport.width,async({page})=>{
  await page.setViewportSize(viewport)
  const errors=[];page.on('pageerror',e=>errors.push(e.message))
  await page.goto('/')
  const footer=page.getByRole('navigation',{name:'Research and editorial information'})
  for(const [path] of routes)await expect(footer.locator('a[href="'+path+'"]')).toHaveCount(1)
  await footer.getByRole('link',{name:'About',exact:true}).click()
  await expect(page.getByRole('heading',{name:'About Robot Chronograf',exact:true})).toBeVisible()
  for(const [path,heading] of routes){
   const response=await page.goto(path)
   expect(response.status()).toBe(200)
   expect(response.headers()['x-robots-tag']).toContain('noindex')
   await expect(page.locator('h1')).toHaveCount(1)
   await expect(page.getByRole('heading',{name:heading,exact:true})).toBeVisible()
   await expect(page.locator('link[rel=canonical]')).toHaveCount(1)
   await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href','https://robotchronograf.org'+path)
   await expect(page.locator('meta[name=robots]').first()).toHaveAttribute('content',/noindex/)
   const schemas=(await page.locator('script[type="application/ld+json"]').allTextContents()).map(JSON.parse)
   expect(schemas.some(s=>s['@type']==='BreadcrumbList')).toBe(true)
   expect(schemas.some(s=>s['@type']==='WebPage'&&s.url==='https://robotchronograf.org'+path)).toBe(true)
   expect(schemas.some(s=>s['@type']==='ProfilePage')).toBe(false)
   expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true)
   await expect(page.getByRole('navigation',{name:'Related research information'}).locator('li')).toHaveCount(4)
   if(path==='/research-status')await page.screenshot({path:'test-results/trust-status-'+viewport.width+'.png',fullPage:true})
  }
  const sitemap=await page.request.get('/sitemap.xml')
  expect(sitemap.status()).toBe(200);expect(await sitemap.text()).not.toContain('<loc>')
  const missing=await page.goto('/authors/unknown');expect(missing.status()).toBe(404)
  expect(errors).toEqual([])
 })
}
