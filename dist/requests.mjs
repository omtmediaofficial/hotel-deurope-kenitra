import {quote,validTable} from './stay.mjs'

const clean = value=>typeof value==='string'?value.trim():''

export function normalize(input,now) {
  if(!input || input.website || !['room','table'].includes(input.kind) ||
     !['fr','ar','en'].includes(input.language)) return null
  const {kind,language}=input
  const name=clean(input.name),email=clean(input.email),phone=clean(input.phone),notes=clean(input.notes)
  if(name.length<2||name.length>100||email.length>180||!/^\S+@[^@\s]+\.[^@\s]+$/.test(email)||
     !/^\+?[\d ().-]{7,30}$/.test(phone)||phone.replace(/\D/g,'').length<7||notes.length>600||
     /[\u0000-\u001f]/.test(name+phone+email))return null
  const contact={kind,language,name,email,phone,notes}
  if(kind==='room'){
    const {arrival,departure,rooms,adults,category}=input
    if(typeof category!=='string')return null
    const stay={arrival,departure,rooms,adults,category}
    const estimate=quote(stay,now)
    if(!estimate||estimate.total!==input.total)return null
    return {...contact,...stay,estimate}
  }
  const {date,time,guests}=input
  return validTable({date,time,guests},now) ? {...contact,date,time,guests} : null
}

// Temporary on-device adapter. Replace this function when the hotel connects its inbox.
// Contact fields are checked in memory and never persisted or sent during a demo.
export async function simulate(input) {
  const detail=normalize(input)
  if(!detail)throw new RangeError('Invalid request')
  const prefix=detail.kind==='room'?'HE':'TA'
  const id=Array.from(crypto.getRandomValues(new Uint8Array(5)),n=>n.toString(16).padStart(2,'0')).join('').toUpperCase()
  const reference='DEMO-'+prefix+'-'+id
  const {kind,arrival,departure,rooms,category,adults,estimate,date,time,guests}=detail
  const receipt={reference,kind,arrival,departure,rooms,category,adults,estimate,date,time,guests,status:'demo'}
  try{sessionStorage.setItem('he.kenitra.demo.'+kind,JSON.stringify(receipt))}catch{}
  return receipt
}
