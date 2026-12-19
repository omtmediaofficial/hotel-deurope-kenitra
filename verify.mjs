import assert from 'node:assert/strict'
import { readdirSync,readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
const read = p => readFileSync(join('dist',p),'utf8')
const exists = p => assert.ok(statSync(join('dist',p)).size,p+' should be nonempty')
const pages=readdirSync('dist').filter(f=>f.endsWith('.html'))
assert.equal(pages.length,30)
const titles=new Set()
for (const file of pages) {
  const lang = /(^|-)ar\.html$/.test(file)?'ar':/(^|-)en\.html$/.test(file)?'en':'fr'
  const page=read(file)
  assert.ok(page.includes('<html lang="'+lang+'" dir="'+(lang==='ar'?'rtl':'ltr')+'">'))
  assert.equal((page.match(/<h1>/g)||[]).length,1,file)
  const title=page.match(/<title>(.*?)<\/title>/)[1]
  titles.add(title)
  const ids=[...page.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1])
  assert.equal(ids.length,new Set(ids).size)
  for (const [,path] of page.matchAll(/(?:src|href)="([^"]+)"/g)) {
    if (/^(https:|tel:)/.test(path)) continue
    const [url,anchor]=path.split('#')
    if(url) exists(url)
    if(anchor) assert.ok(read(url||file).includes('id="'+anchor+'"'),file+' -> '+path)
  }
  const data=JSON.parse(page.match(/<script type="application\/json" id="page-data">(.+?)<\/script>/)[1])
  const hotel=JSON.parse(page.match(/<script type="application\/ld\+json">(.+?)<\/script>/)[1])
  assert.equal(hotel['@type'],'Hotel')
  for (const num of hotel.telephone) assert.ok(page.includes('tel:'+num))
  assert.equal(page.split('rel="alternate"').length-1,3)
  if(file.startsWith('reservation')) assert.ok(page.includes('https://www.booking.com/hotel/ma/d-europe-centre-ville.'+(lang==='en'?'en-gb':lang)+'.html#availability'))
  assert.equal(data.photos.length,18)
  for(const [i,photo] of data.photos.entries()){
    exists('assets/'+photo.file+'.webp')
    assert.ok(photo.alt.trim())
    if(file.startsWith('galerie')) assert.ok(page.includes('data-photo="'+i+'" data-group="gallery"'))
  }
}
assert.equal(titles.size,30)
for (const [,src] of read('style.css').matchAll(/url\((assets\/[^)]+)\)/g)) exists(src)
console.log('30 unique pages, working local paths, titles, photo references, translations and booking links verified.')
