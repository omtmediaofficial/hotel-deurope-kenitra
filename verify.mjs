import assert from 'node:assert/strict'
import { readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
const read = p => readFileSync(join('dist',p),'utf8')
const exists = p => assert.ok(statSync(join('dist',p)).size, p+' should be nonempty')
for (const [lang,file] of Object.entries({fr:'index.html', en:'en.html', ar:'ar.html'})) {
  const page=read(file)
  assert.ok(page.includes('<html lang="'+lang+'" dir="'+(lang==='ar'?'rtl':'ltr')+'">'))
  assert.equal((page.match(/<h1>/g)||[]).length,1)
  const ids=[...page.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1])
  assert.equal(ids.length,new Set(ids).size)
  for (const [,path] of page.matchAll(/(?:src|href)="([^"]+)"/g)) {
    if (path.startsWith('#')) assert.ok(ids.includes(path.slice(1)),path)
    else if(!/^(https:|tel:)/.test(path)) exists(path)
  }
  const data=JSON.parse(page.match(/<script type="application\/json" id="page-data">(.+?)<\/script>/)[1])
  const hotel=JSON.parse(page.match(/<script type="application\/ld\+json">(.+?)<\/script>/)[1])
  assert.equal(hotel['@type'],'Hotel')
  for (const num of hotel.telephone) assert.ok(page.includes('tel:'+num))
  assert.ok(page.includes('https://www.booking.com/hotel/ma/d-europe-centre-ville.'+lang+'.html#availability'))
  assert.equal(data.photos.length,18)
  for(const [i,photo] of data.photos.entries()){
    exists('assets/'+photo.file+'.webp')
    assert.ok(photo.alt.trim())
    assert.ok(page.includes('data-photo="'+i+'" data-group="gallery"'))
  }
  console.log(lang,'links, languages, photos, contacts and hotel data OK')
}
for (const [,src] of read('style.css').matchAll(/url\((assets\/[^)]+)\)/g)) exists(src)
