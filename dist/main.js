import {simulate} from './requests.mjs';
import {quote,personTax,localNow,validTable} from './stay.mjs';
const $ = (q, el=document) => el.querySelector(q);
const $$ = (q, el=document) => [...el.querySelectorAll(q)];
const chickenImage = 'https://i.ibb.co/fzq57nKj/IMG-7172.jpg';
$('img[src*="poulet-citron.webp"]').forEach(img => { img.removeAttribute('srcset'); img.removeAttribute('sizes'); img.src = chickenImage; });
const strings = JSON.parse($('#page-data').textContent);
const language = document.documentElement.lang;
const tr = (fr, en, ar) => ({fr,en,ar})[language];
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const wide = matchMedia('(min-width: 1001px)');

// Primary navigation
const menu = $('#menu-btn'), nav = $('#main-nav'), languageBtn = $('.language button'), langs = $('#langs');
function setMenu(btn, isOpen) {
  btn.setAttribute('aria-expanded', String(isOpen));
  if (btn === menu) nav.classList.toggle('open', isOpen);
  else langs.hidden = !isOpen;
}
document.addEventListener('click', e => {
  [menu, languageBtn].forEach(btn => {
    const toggle = btn.contains(e.target) && btn.getAttribute('aria-expanded') !== 'true';
    setMenu(btn, toggle);
    if (btn===languageBtn && toggle) {
      $$('a',langs).forEach(link => link.hash = location.hash);
    }
  });
});
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  for (const btn of [menu, languageBtn]) {
    if (btn.getAttribute('aria-expanded')==='true') {
      setMenu(btn,false);
      btn.focus();
    }
  }
});
wide.addEventListener('change',()=>setMenu(menu,false));
if (!motion.matches && 'IntersectionObserver' in window) {
  const observe = new IntersectionObserver(entries=>{
    entries.forEach(e=>{
      if(e.isIntersecting) {
        e.target.classList.remove('will-reveal');
        observe.unobserve(e.target);
      }
    });
  },{rootMargin:'0px 0px 8% 0px'});
  $$('.reveal').forEach(el=>{
    if(el.getBoundingClientRect().top > innerHeight) {
      el.classList.add('will-reveal');
      observe.observe(el);
    }
  });
}
function swipe(el, handler) {
  let start;
  el.addEventListener('touchstart',e=>{ start = e.touches.length===1 ? e.touches[0] : null; },{passive:true});
  el.addEventListener('touchend',e=>{
    if (!start) return;
    const x=e.changedTouches[0].clientX-start.clientX;
    const y=e.changedTouches[0].clientY-start.clientY;
    if (Math.abs(x)>45 && Math.abs(x)>Math.abs(y)*1.3) handler(x<0?1:-1);
    start=null;
  });
}
// Keep the return control out of the reading and keyboard order near the top.
const topBar = $('header');
const toTop = $('#to-top');
let scrollFrame;
function showProgress() {
  scrollFrame = 0;
  topBar.classList.toggle('scrolled',scrollY>32);
  const remaining = document.documentElement.scrollHeight-innerHeight;
  toTop.hidden = scrollY < Math.min(420, Math.max(120, innerHeight*.55),remaining*.75) || remaining<=0;
  if (!toTop.hidden) toTop.style.setProperty('--progress', Math.min(1,scrollY/remaining));
}
function scheduleProgress(){
  if (!scrollFrame) scrollFrame=requestAnimationFrame(showProgress);
}
window.addEventListener('scroll', scheduleProgress, {passive:true});
window.addEventListener('resize', scheduleProgress);
window.addEventListener('pageshow', scheduleProgress);
if ('ResizeObserver' in window) new ResizeObserver(scheduleProgress).observe(document.body);
toTop.onclick=()=>{
  $('header').focus({preventScroll:true});
  window.scrollTo({top:0,behavior:motion.matches?'instant':'smooth'});
};
showProgress();

const show = $('.show'), slides = $$('.slide'), toggle = $('.toggle');
if (show) {
  let paused = motion.matches, slide=0, timer, inView=true;
  const expand=$('.open-slide',show);
  function cycle() {
    clearTimeout(timer);
    toggle.setAttribute('aria-pressed',String(paused));
    toggle.setAttribute('aria-label', paused?strings.play:strings.pause);
    const stop = paused || document.hidden || !inView || !!document.querySelector('dialog[open],nav.open,#langs:not([hidden])') || document.activeElement===expand;
    show.classList.toggle('paused',stop);
    if (!stop) timer=setTimeout(()=>changeSlide(1),9500);
  }
  // Hold the last frame until the outgoing photo is fully transparent.
  slides.forEach(el=>el.addEventListener('transitionend',e=>{
    if (e.propertyName==='opacity' && !el.classList.contains('active')) el.classList.add('ended');
  }));
  function changeSlide(step, manual=false) {
    slide = (slide + step + slides.length)%slides.length;
    slides.forEach((el,i)=>{
      if(i===slide) el.classList.remove('ended');
      el.classList.toggle('active',i===slide);
      el.setAttribute('aria-hidden',String(i!==slide));
    });
    const id=strings.groups.home[slide];
    expand.dataset.photo=id;
    expand.setAttribute('aria-label',strings.photos[id].alt);
    $('#current').textContent=String(slide+1).padStart(2,'0');
    $('.progress i').style.setProperty('--pct',(slide+1)/slides.length);
    if(manual) paused=true;
    cycle();
  }
  $$('[data-step]',show).forEach(btn=>btn.onclick=()=>changeSlide(+btn.dataset.step,true));
  toggle.onclick=()=>{paused=!paused;cycle()};
  swipe(show, d=>changeSlide(d,true));
  show.addEventListener('keydown', e=>{
    if (e.key!=='ArrowLeft' && e.key!=='ArrowRight') return;
    e.preventDefault();
    changeSlide(e.key==='ArrowLeft'?-1:1,true);
  });
  if('IntersectionObserver' in window) {
    new IntersectionObserver(([entry])=>{
      inView=entry.isIntersecting;
      cycle();
    }).observe(show);
  }
  const layers = new MutationObserver(cycle);
  [...$$('dialog'),langs,nav].forEach(el=>layers.observe(el,{attributes:true,attributeFilter:['open','hidden','class']}));
  expand.addEventListener('focus',cycle);
  expand.addEventListener('blur',cycle);
  document.addEventListener('visibilitychange',cycle);
  motion.addEventListener('change',()=>{paused=motion.matches;cycle()});
  cycle();
}

const rooms = $$('[data-room]');
rooms.forEach(btn=>btn.onclick=()=>{
  rooms.forEach(option=>{
    const selected=btn===option;
    option.setAttribute('aria-pressed',String(selected));
    for(const id of option.getAttribute('aria-controls').split(' ')){
      document.getElementById(id).hidden=!selected;
    }
  });
});

// Expose the same caption in the thumbnail and the full-screen viewer.
$$('.grid .photo').forEach(btn=>btn.setAttribute('aria-label',$('img',btn).alt));

// Dialogs stay in the native top layer for expected Escape and keyboard focus behaviour.
$$('dialog').forEach(d=>{
  $$('[data-dismiss]',d).forEach(btn=>btn.onclick=()=>d.close());
  d.addEventListener('click', e=>{
    if (e.target !== d) return;
    const {left,right,top,bottom}=d.getBoundingClientRect();
    if (d.id==='viewer'||e.clientX<left||e.clientX>right||e.clientY<top||e.clientY>bottom) d.close();
  });
});
$('[data-info]').onclick=()=>$('#info').showModal();

// Use the hotel’s local date, then work in whole UTC days to avoid DST errors.
const day = 86400000;
function today() {
  const parts = Object.fromEntries(new Intl.DateTimeFormat('en-GB',{
    timeZone:'Africa/Casablanca',year:'numeric',month:'numeric',day:'numeric'
  }).formatToParts(Date.now()).map(p=>[p.type,p.value]));
  return Date.UTC(+parts.year,parts.month-1,+parts.day);
}
const iso = stamp => new Date(stamp).toISOString().slice(0,10);
const format = (stamp,opts) => new Intl.DateTimeFormat(strings.locale,{timeZone:'UTC',...opts}).format(stamp);
const monthOf = stamp => {
  const d=new Date(stamp);
  return Date.UTC(d.getUTCFullYear(),d.getUTCMonth());
};
const dateText = stamp => format(stamp,{day:'numeric',month:'short',year:'numeric'});
const picker=$('#picker'), calendar=$('#calendar'), requestForm=$('[data-request]');
const kind=requestForm?.dataset.request;
const money=cents=>new Intl.NumberFormat(strings.locale,{minimumFractionDigits:cents%100?2:0,maximumFractionDigits:2}).format(cents/100)+' MAD';
const nightsText=n=>tr(n+(n===1?' nuit':' nuits'),n+(n===1?' night':' nights'),'عدد الليالي '+n);
const selectedRoom=()=>requestForm?.elements.category?.value||'double';
let currentStay,summary;
if(kind==='room'){
  const type=new URLSearchParams(location.search).get('room');
  if(['double','twin'].includes(type))requestForm.elements.category.value=type;
  function preserveSelection(){
    const room='?room='+selectedRoom();
    for(const a of $$('#langs a, header .actions .btn'))a.search=room;
  }
  requestForm.addEventListener('change',preserveSelection);
  preserveSelection();
}
if (picker) {
  const stayKey = 'he.kenitra.dates';
  let arrival = today(), departure=arrival+day, adults=2, rooms=1, field, month;
  function readStay(){
    try {
      const values=JSON.parse(sessionStorage.getItem(stayKey));
      if(!Array.isArray(values) || values.length!==4 || !values.every(Number.isSafeInteger)) return;
      const [start,end,people,count]=values;
      if (start<today() || end<=start || end>today()+day*3660 || start%day || end%day) return;
      if(people>=1 && people<=30 && count>=Math.ceil(people/2) && count<=people) {
        [arrival,departure,adults,rooms]=values;
      }
    } catch { /* Browsing with storage disabled is supported. */ }
  }
  readStay();
  function updateBooking(){
    if (arrival<today()) arrival=today();
    if (departure<=arrival) departure=arrival+day;
    const guestText=tr(
      adults+' adulte'+(adults>1?'s':'')+' · '+rooms+' ch.',
      adults+' adult'+(adults>1?'s':'')+' · '+rooms+' room'+(rooms>1?'s':''),
      'بالغون '+adults+' · غرف '+rooms);
    const values = [dateText(arrival),dateText(departure),guestText];
    $$('[data-value]').forEach(el=>el.textContent=values[el.dataset.value]);
    try {
      sessionStorage.setItem(stayKey,JSON.stringify([arrival,departure,adults,rooms]));
    } catch { /* The date selector remains usable on the reservation page. */ }
    currentStay={arrival:iso(arrival),departure:iso(departure),rooms,adults,category:selectedRoom()};
    const cost=quote(currentStay);
    if(!cost)return;
    const duration=nightsText(cost.nights);
    const totalText=tr('Total estimé','Estimated total','المجموع التقديري');
    const quick=$('#strip-duration');
    if(quick)quick.textContent=totalText+' · '+duration+' · '+tr('taxe incluse','incl. tax','شاملة الضريبة');
    for(const el of $$('[data-price],[data-quick]')){
      const option=quote({...currentStay,category:el.dataset.price||el.dataset.quick});
      el.textContent=el.hasAttribute('data-price')?duration+' · '+guestText+' · '+totalText+' '+money(option.total):money(option.total);
    }
    if(kind==='room'){
      const selected=$('input[name=category]:checked');
      const label=$('strong',selected.closest('label')).textContent;
      $$('.bill-photo img').forEach((img,i)=>img.hidden=i!==(selected.value==='double'?0:1));
      $('#bill-type').textContent=label;
      $('#duration').textContent=values[0]+' – '+values[1]+' · '+duration;
      $('#bill-party').textContent=guestText;
      $('#bill-calc').textContent=money(cost.nightly)+' × '+duration+' × '+rooms+' '+tr(rooms===1?'chambre':'chambres',rooms===1?'room':'rooms','غرفة');
      $('#tax-calc').textContent=money(personTax)+' × '+adults+' '+tr(adults===1?'adulte':'adultes',adults===1?'adult':'adults','بالغ')+' × '+duration;
      $('#room-cost').textContent=money(cost.roomCost);
      $('#tax').textContent=money(cost.tax);
      $('#total-cost').textContent=money(cost.total);
      summary=[label,$('#duration').textContent,guestText,totalText+' '+money(cost.total)].join(' · ');
      currentStay.total=cost.total;
    }
    $$('.stepper').forEach((el,i)=>{
      const v=i?rooms:adults;
      $('output',el).textContent=v;
      $('[data-delta="-1"]',el).disabled=v===(i?Math.ceil(adults/2):1);
      $('[data-delta="1"]',el).disabled=v===(i?Math.min(30,adults):30);
    });
  }

  $$('[data-picker]').forEach(btn=>btn.onclick=()=>openPicker(+btn.dataset.picker));
  function openPicker(i){
    updateBooking();
    field=i;
    $('#picker-title').textContent=strings.fields[i];
    $('#guest-panel').hidden = i!==2;
    $('#date-panel').hidden = i===2;
    if (i!==2) {
      month=monthOf(i===0?arrival:departure);
      renderDates();
    }
    if (!picker.open) picker.showModal();
    const focus = i===2 ? $('.stepper button:enabled') : $('button[aria-pressed=true]',calendar);
    focus?.focus({preventScroll:true});
  }
  function renderDates(){
    const min = field===0?today():arrival+day;
    $('#month').textContent=format(month,{month:'long',year:'numeric'});
    $('#back').disabled=month<=monthOf(min);
    const first = (new Date(month).getUTCDay()+6)%7;
    calendar.replaceChildren();
    for(const dayName of strings.days){
      const el=document.createElement('span');
      el.textContent=dayName;
      calendar.append(el);
    }
    for(let i=0;i<first;i++) calendar.append(document.createElement('div'));
    for(let date=month;monthOf(date)===month;date+=day) {
      const el=document.createElement('button');
      el.type='button';
      el.disabled = date<min;
      el.dataset.date=iso(date);
      el.textContent=new Date(date).getUTCDate();
      el.setAttribute('aria-label',format(date,{weekday:'long',day:'numeric',month:'long',year:'numeric'}));
      el.setAttribute('aria-pressed',String(date===(field?departure:arrival)));
      if(date>=arrival && date<=departure) el.classList.add('included');
      el.onclick=()=>{
        if (field===0) {
          arrival = date;
          if(departure<=arrival) departure=arrival+day;
          openPicker(1);
        } else {
          departure=date;
          updateBooking();
          picker.close();
        }
      };
      calendar.append(el);
    }
  }
  function moveMonth(delta){
    let d=new Date(month);
    month=d.setUTCMonth(d.getUTCMonth()+delta);
    renderDates();
  }
  $('#back').onclick=()=>moveMonth(-1);
  $('#forward').onclick=()=>moveMonth(1);
  $$('.stepper').forEach((el,i)=>{
    $$('button',el).forEach(btn=>btn.onclick=()=>{
      const delta=+btn.dataset.delta;
      if(i) rooms+=delta;
      else {
        adults+=delta;
        rooms=Math.max(Math.ceil(adults/2),Math.min(adults,rooms));
      }
      updateBooking();
    });
  });
  $$('input[name=category]').forEach(input=>input.onchange=updateBooking);
  updateBooking();
  window.addEventListener('pageshow',()=>{readStay();updateBooking()});
}

// Dates are local to the hotel, including when visitors book from abroad.
function tableDetails(){
  const form=requestForm.elements;
  return {date:form.date.value,time:form.time.value,guests:Number(form.guests.value)};
}
if(kind==='table'){
  const {date,time}=requestForm.elements;
  date.min=localNow().slice(0,10);
  date.value=date.min;
  function renderTable(){
    const details=tableDetails();
    const guestLabel=tr('convive'+(details.guests===1?'':'s'),'guest'+(details.guests===1?'':'s'),'أشخاص');
    summary=[details.date&&dateText(Date.parse(details.date)),details.time,details.guests+' '+guestLabel].filter(Boolean).join(' · ');
    $('#table-summary').textContent=summary;
    time.setCustomValidity('');
  }
  requestForm.addEventListener('input',renderTable);
  renderTable();
}
if(requestForm){
  // Keep a click on the current page's booking link from clearing an in-progress form.
  for(const link of $('.booking-tabs a[aria-current],header .actions .btn,.foot-contact a')){
    if(link.pathname===location.pathname)link.addEventListener('click',e=>{
      if(requestForm.hidden||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
      e.preventDefault();
      requestForm.scrollIntoView({block:'start'});
    });
  }
  const error=$('.form-error'),submit=$('.send-request'),phone=requestForm.elements.phone;
  $('.sample').onclick=()=>{
    const f=requestForm.elements;
    f.namedItem('name').value=tr('Camille Martin','Alex Morgan','نور أمين');
    f.email.value='guest@example.com';
    f.phone.value='+212 600 000 000';
    f.phone.setCustomValidity('');
    error.hidden=true;
  };
  phone.oninput=()=>phone.setCustomValidity('');
  requestForm.onsubmit=async event=>{
    event.preventDefault();
    if(submit.disabled)return;
    error.hidden=true;
    const contact=Object.fromEntries(new FormData(requestForm));
    if(!/^\+?[\d ().-]{7,30}$/.test(contact.phone.trim())||contact.phone.replace(/\D/g,'').length<7){
      phone.setCustomValidity(tr('Vérifiez le numéro de téléphone.','Check your phone number.','راجع رقم الهاتف.'));
      phone.reportValidity();
      return;
    }
    const details=kind==='room'?currentStay:tableDetails();
    if(kind==='table'&&!validTable(details)){
      const time=requestForm.elements.time;
      time.setCustomValidity(tr('Choisissez une date et une heure à venir à Kénitra.','Choose a future date and time in Kenitra.','اختر موعدًا مقبلًا بتوقيت القنيطرة.'));
      time.reportValidity();
      return;
    }
    const original=submit.textContent;
    requestForm.inert=true;
    submit.disabled=true;
    submit.textContent=tr('Vérification…','Checking…','جارٍ التحقق…');
    try{
      const data=await simulate({...contact,...details,kind,language});
      $('#receipt-id').textContent=data.reference;
      $('#receipt-summary').textContent=summary;
      requestForm.reset();
      requestForm.hidden=true;
      $('.receipt').hidden=false;
      $('.receipt').focus();
      $('.receipt').scrollIntoView({block:'center'});
    }catch(e){
      error.textContent=e instanceof RangeError?
        tr('Vérifiez les coordonnées et les dates. Actualisez la page si le tarif a changé.','Check your details and dates. Refresh if rates have changed.','راجع معلوماتك والتاريخ وحدّث الصفحة إذا تغير السعر.'):
        tr('Simulation indisponible. Veuillez réessayer.','The simulation is unavailable. Please try again.','المحاكاة غير متوفرة. حاول مرة أخرى.');
      error.hidden=false;
    }finally{
      requestForm.inert=false;
      submit.disabled=false;
      submit.textContent=original;
    }
  };
  submit.disabled=false;
}

// Galleries, room information and the full-viewport viewer.
const groups = strings.groups;
const options = $$('[data-dish]');
const dishImages = $$('#dish-images [data-photo]');
function selectDish(target) {
  options.forEach(btn=>btn.setAttribute('aria-pressed',String(btn===target)));
  dishImages.forEach(btn=>btn.hidden = btn.dataset.photo!==target.dataset.dish);
  const panel=$('#dish-images');
  if (matchMedia('(max-width:760px)').matches && panel.getBoundingClientRect().top < $('header').offsetHeight) {
    panel.scrollIntoView({behavior:motion.matches?'instant':'smooth',block:'start'});
  }
}
options.forEach((btn,i)=>{
  btn.onclick=()=>selectDish(btn);
  btn.onkeydown=e=>{
    if(!['ArrowUp','ArrowDown'].includes(e.key))return;
    e.preventDefault();
    const target=options[(i+(e.key==='ArrowDown'?1:-1)+options.length)%options.length];
    target.focus();
    selectDish(target);
  };
});

const visibleCount=8;
const gallery=$$('#photos button'), more=$('#more'), viewer=$('#viewer');
function filterPhotos(filter=-1,all=false){
  const filtered = gallery.filter(btn=>filter===-1 || strings.photos[btn.dataset.photo].category===filter);
  groups.gallery=filtered.map(btn=>+btn.dataset.photo);
  gallery.forEach(btn=>btn.hidden=!filtered.includes(btn)||(!all && filtered.indexOf(btn)>=visibleCount));
  more.hidden=all||filtered.length<=visibleCount;
  $$('[data-filter]').forEach(btn=>btn.setAttribute('aria-pressed',String(+btn.dataset.filter===filter)));
}
if(more) more.onclick=()=>{
  filterPhotos(+$('.filters [aria-pressed=true]').dataset.filter,true);
  gallery.filter(btn=>!btn.hidden)[visibleCount]?.focus({preventScroll:true});
};
$$('[data-filter]').forEach(btn=>btn.onclick=()=>filterPhotos(+btn.dataset.filter));
if (more) filterPhotos();
function imageFor(i){
  const photo=strings.photos[i], img=new Image();
  img.src=photo.file==='poulet-citron' ? chickenImage : 'assets/'+photo.file+'.webp';
  img.alt=photo.alt;
  img.className='shot-'+i+(photo.category===1?' room-photo':'');
  return img;
}
let currentGroup, currentPhoto;
function movePhoto(delta=0){
  currentPhoto=(currentPhoto+delta+currentGroup.length)%currentGroup.length;
  const img=imageFor(currentGroup[currentPhoto]);
  img.decoding='async';
  $('.viewer-photo').replaceChildren(img);
  $('.viewer-caption span').textContent=img.alt+'  ·  '+(currentPhoto+1)+' / '+currentGroup.length;
}
function viewPhoto(btn){
  currentGroup=groups[btn.dataset.group];
  currentPhoto=currentGroup.indexOf(+btn.dataset.photo);
  movePhoto();
  viewer.showModal();
}
$$('[data-photo]').forEach(btn=>btn.onclick=()=>viewPhoto(btn));
$$('[data-step]',viewer).forEach(btn=>btn.onclick=()=>movePhoto(+btn.dataset.step));
viewer.addEventListener('keydown',e=>{
  if (e.key==='ArrowLeft') movePhoto(-1);
  if (e.key==='ArrowRight') movePhoto(1);
});
swipe($('.viewer-photo'),movePhoto);
