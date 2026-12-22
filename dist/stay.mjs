// All amounts are in MAD centimes. The hotel confirms all prices and availability.
export const rates = Object.freeze({double: 55400, twin: 60900})
export const personTax = 1320
export function localNow(now=new Date()){
  const parts=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{
    timeZone:'Africa/Casablanca',year:'numeric',month:'2-digit',day:'2-digit',
    hour:'2-digit', minute:'2-digit',hourCycle:'h23'
  }).formatToParts(now).map(p=>[p.type,p.value]))
  return parts.year+'-'+parts.month+'-'+parts.day+'T'+parts.hour+':'+parts.minute
}
export function validDate(date) {
  return typeof date==='string' && /^\d{4}-\d{2}-\d{2}$/.test(date) && Number.isFinite(Date.parse(date)) &&
    new Date(date).toISOString().slice(0,10)===date
}
export function quote({category,arrival,departure,adults,rooms},now=localNow()) {
  if (!Object.hasOwn(rates,category) || !validDate(arrival) || !validDate(departure) ||
    departure<=arrival || arrival<now.slice(0,10) ||
    !Number.isInteger(adults) || adults<1 || adults>30 ||
    !Number.isInteger(rooms) || rooms<Math.ceil(adults/2) || rooms>adults) return null
  const nights=(Date.parse(departure)-Date.parse(arrival))/86400000
  const roomCost=nights*rates[category]*rooms
  const tax=nights*personTax*adults
  return {nightly:rates[category],nights,roomCost,tax,total:roomCost+tax,currency:'MAD'}
}
export function validTable({date,time,guests},now=localNow()){
  return validDate(date) && typeof time==='string' && /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(time) &&
    date+'T'+time>now && Number.isInteger(guests) && guests>=1 && guests<=100
}
