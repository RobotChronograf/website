import {test,expect} from '@playwright/test'
import {createElement} from 'react'
import {renderToStaticMarkup} from 'react-dom/server'
import ArticleBody from '../components/ArticleBody.mjs'
import {editorialFixtures} from '../tests/editorial-fixtures.mjs'
import {normalizeEditorialV1} from '../lib/cms/editorial-v1.mjs'
const f=editorialFixtures(),listed=f.map(x=>normalizeEditorialV1(x.metadata))
for(const viewport of [{width:1440,height:900},{width:390,height:844}]){
 test('All ten editorial bodies render offline with real built styles '+viewport.width,async({page})=>{
  await page.setViewportSize(viewport)
  // Reuse deployed build CSS, but render test-only fixture HTML in this browser.
  // No fixture is served from an application route or wired to a provider.
  await page.goto('/about')
  const styles=await page.locator('link[rel="stylesheet"]').evaluateAll(els=>els.map(e=>e.href))
  expect(styles.length).toBeGreaterThan(0)
  for(const x of f){
   const a=normalizeEditorialV1(x.detail,{detail:true}),html=renderToStaticMarkup(createElement(ArticleBody,{article:a,listed}))
   await page.setContent('<!doctype html><html lang="en"><head>'+styles.map(href=>'<link rel="stylesheet" href="'+href+'">').join('')+'</head><body><main class="max-w-3xl mx-auto px-6 py-8">'+html+'</main></body></html>',{waitUntil:'load'})
   await expect(page.locator('[data-editorial-renderer]')).toBeVisible()
   await expect(page.locator('table').first()).toBeVisible()
   await expect(page.locator('blockquote').first()).toContainText('Research status:')
   expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true)
   for(const table of await page.locator('table').all())expect(await table.locator('th[scope="col"]').count()).toBeGreaterThan(0)
   if(['A02','A07'].includes(x.id))await expect(page.locator('pre code.language-js')).toBeVisible()
   if(['A03','A07'].includes(x.id))await page.screenshot({path:'test-results/editorial-'+x.id+'-'+viewport.width+'.png',fullPage:true})
  }
 })
}
