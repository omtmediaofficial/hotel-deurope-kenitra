import assert from 'node:assert/strict'
import { readdirSync,readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
const read = p => readFileSync(join('dist',p),'utf8')
const exists = p => assert.ok(statSync(join('dist',p)).size,p+' should be nonempty')
const pages=readdirSync('dist').filter(f=>f.endsWith('.html'))
assert.equal(pages.length,33)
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
    if(url) exists(url.split('?')[0])
    if(anchor) assert.ok(read(url.split("?")[0]||file).includes('id="'+anchor+'"'),file+' -> '+path)
  }
  const data=JSON.parse(page.match(/<script type="application\/json" id="page-data">(.+?)<\/script>/)[1])
  const hotel=JSON.parse(page.match(/<script type="application\/ld\+json">(.+?)<\/script>/)[1])
  assert.equal(hotel['@type'],'Hotel')
  for (const num of hotel.telephone) assert.ok(page.includes('tel:'+num))
  assert.equal(page.split('rel="alternate"').length-1,3)
  assert.ok(!/booking\.com|paella|بايلا/i.test(page),file+' obsolete content')
  if (/^(reservation|table)/.test(file)) {
    const kind=file.startsWith('table')?'table':'room'
    assert.ok(page.includes('data-request="'+kind+'" method="dialog"'))
    assert.ok(page.includes('class="sample"') && page.includes('class="receipt"'))
    assert.ok(!page.split('data-request=')[1].split('</form>')[0].includes('tel:'))
    if(kind==='room')assert.ok(page.includes('id="total-cost"') && page.includes('id="tax-calc"'))
    else for(const name of ['date','time','guests'])assert.ok(page.includes('name="'+name+'"'))
  }
  if (file.startsWith('restaurant')) assert.ok(page.includes('href="table'+(lang==='fr'?'':'-'+lang)+'.html"'))
  assert.equal(data.photos.length,29)
  assert.equal(new Set(data.photos.map(x=>x.file)).size,29)
  assert.ok(!/d[’']Europe/.test(page),file+' brand')
  assert.equal(hotel.name,'Hôtel D’Europe Centre Ville')
  assert.ok(page.includes('id="to-top"') && page.includes('src="assets/marque.webp"'))
  assert.equal(new Set(data.groups.all).size,29)
  if (['index.html','en.html','ar.html'].includes(file)) {
    assert.equal(data.groups.home.length,4)
    assert.ok(!data.groups.home.some(i=>data.photos[i].file==='petit-dejeuner'))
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
assert.equal(titles.size,33)
for (const [,src] of read('style.css').matchAll(/url\((assets\/[^)]+)\)/g)) exists(src)

import {quote,validTable} from './dist/stay.mjs'
import {normalize, simulate} from './dist/requests.mjs'
const now='2026-12-22T15:45'
const stay={arrival:'2026-12-31',departure:'2027-01-02',category:'twin',adults:2,rooms:1}
assert.deepEqual(quote(stay,now),{nightly:60900,nights:2,roomCost:121800,tax:5280,total:127080,currency:'MAD'})
assert.equal(quote({...stay,category:'double',adults:3,rooms:2},now).total,229520)
assert.equal(quote({...stay,arrival:'2028-02-28',departure:'2028-03-01'},now).nights,2)
for (const bad of [{adults:3},{rooms:3},{rooms:0},{adults:1.5},{category:'x'},{arrival:'2025-01-01'},{arrival:'2027-01-02'},{departure:'2027-02-29'}]) assert.equal(quote({...stay,...bad},now),null)
const dining={date:'2026-12-22',time:'19:30',guests:3}
assert.ok(validTable(dining,now))
for(const bad of [{date:'2026-12-21'},{time:'15:45'},{time:'24:00'},{guests:0},{guests:1.5}]) assert.ok(!validTable({...dining,...bad},now))
const sample={language:'fr',name:'Test Guest',email:'guest@example.com',phone:'+212 600000000',notes:'Test notes'}
const room={kind:'room',...sample,...stay,total:127080}
assert.ok(normalize(room,now))
assert.ok(!normalize({...room,total:0},now))
assert.ok(!normalize({...room,email:'abc'},now))
for(const input of [{...room,arrival:'2099-01-01',departure:'2099-01-03'},{kind:'table',...sample,...dining,date:'2099-01-01'}]){
  const receipt=await simulate(input)
  assert.match(receipt.reference,input.kind==='room'?/^DEMO-HE-/:/^DEMO-TA-/)
  for(const field of ['name','email','phone','notes']) assert.ok(!(field in receipt))
}
assert.ok(!/booking\.com|window\.open\(|fetch\(/i.test(read('main.js')+read('requests.mjs')))
console.log('33 pages, 29 photos, 3 languages, links, room pricing, tax, date and guest validation, and both demo forms verified.')
