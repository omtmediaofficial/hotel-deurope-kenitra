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
  assert.equal(data.photos.length,30)
  assert.equal(new Set(data.photos.map(x=>x.file)).size,30)
  assert.ok(!/d[’']Europe/.test(page),file+' brand')
  assert.equal(hotel.name,'Hôtel D’Europe Centre Ville')
  assert.ok(page.includes('id="to-top"') && page.includes('src="assets/marque.webp"'))
  assert.equal(new Set(data.groups.all).size,30)
  if (['index.html','en.html','ar.html'].includes(file)) {
    assert.equal(data.photos[data.groups.home[0]].file,'facade-diouri')
    assert.ok(/class="slide active"[^>]*><picture><source [^>]*srcset="assets\/avenue-soir\.webp"><img src="assets\/facade-diouri\.webp"/.test(page))
    assert.equal((page.match(/class="slide /g)||[]).length,data.groups.home.length)
    assert.ok(page.includes('class="toggle"') && page.includes('class="scroll" href="#reservation"'))
    assert.equal((page.match(/data-room="/g)||[]).length,2)
    for(const [,targets] of page.matchAll(/aria-controls="([^"]+)"/g)) {
      for (const id of targets.split(' ')) assert.ok(ids.includes(id),file+' controls '+id)
    }
  }
  for(const [,id,group] of page.matchAll(/data-photo="(\d+)" data-group="([^"]+)"/g)){
    const ids=group==='gallery'?data.groups.all:data.groups[group]
    assert.ok(ids.includes(+id),file+' photo '+id+' absent from '+group)
  }
  if (file.startsWith('restaurant')) {
    assert.ok(page.includes('assets/petit-dejeuner.webp'))
    assert.equal((page.match(/data-dish="/g)||[]).length,6)
    for (const [,id] of page.matchAll(/data-dish="(\d+)"/g)) {
      assert.ok(page.includes('data-photo="'+id+'" data-group="dishes"'))
    }
  }
  for (const [,srcset] of page.matchAll(/srcset="([^"]+)"/g)){
    for (const part of srcset.split(',')) exists(part.trim().split(' ')[0])
  }
  for(const [i,photo] of data.photos.entries()){
    exists('assets/'+photo.file+'.webp')
    assert.ok(photo.alt.trim())
    if(file.startsWith('galerie')) assert.ok(page.includes('data-photo="'+i+'" data-group="gallery"'))
  }
}
assert.equal(titles.size,30)
for (const [,src] of read('style.css').matchAll(/url\((assets\/[^)]+)\)/g)) exists(src)
console.log('30 pages, 30 photos, responsive sources, brand, gallery groups, menu, back-to-top and booking links verified.')
