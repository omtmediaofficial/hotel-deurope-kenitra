// Small static renderer. All languages use the same markup and behaviour.
import { writeFileSync } from 'node:fs'

import {rates} from './dist/stay.mjs'
const paths = {fr: 'index.html', en: 'en.html', ar: 'ar.html'}
const photos = [
 ['twin-soir',1,'La chambre à deux lits en soirée','Twin room at dusk','غرفة بسريرين في المساء'],
 ['terrasse',2,'La terrasse sur l’avenue','Terrace overlooking the avenue','التراس المطل على الشارع'],
 ['double-jour',1,'La chambre double','Double room in daylight','غرفة مزدوجة في ضوء النهار'],
 ['enseigne',0,'L’entrée de l’hôtel','Hotel entrance','مدخل الفندق'],
 ['double-soir',1,'La lumière des chevets','Bedside lights','إضاءة الغرفة مساءً'],
 ['twin',1,'Deux lits simples','Two single beds','سريران منفصلان'],
 ['salle',2,'La salle du restaurant','Dining room','قاعة المطعم'],
 ['facade',0,'L’avenue Mohamed Diouri','Avenue Mohamed Diouri','شارع محمد الديوري'],
 ['carte',2,'À la table de l’hôtel','At the hotel restaurant','على مائدة الفندق'],
 ['tajine-legumes',3,'Tajine de légumes aux olives','Vegetable and olive tagine','طاجين الخضر والزيتون'],
 ['poisson',3,'Poisson grillé et légumes','Grilled fish and vegetables','سمك مشوي وخضر'],
 ['bar',2,'Le bar en soirée','The bar in the evening','البار مساءً'],
 ['twin-jour',1,'La chambre Twin de jour','Twin room in daylight','غرفة بسريرين نهارًا'],
 ['bureau',1,'Le coin bureau','Desk by the window','ركن المكتب'],
 ['double-rouge',1,'Une chambre double','Another double room','غرفة مزدوجة أخرى'],
 ['fruits',3,'Assiette de fruits frais','Fresh fruit plate','طبق فواكه طازجة'],
 ['pates',3,'Pâtes aux coquillages','Pasta with shellfish','معكرونة بالمحار'],
 ['riz',3,'Riz, crevettes et coquillages','Rice, prawns and shellfish','أرز مع القمرون والمحار'],
 ['facade-diouri',0,'La façade de l’Hôtel D’Europe','Hôtel D’Europe on Avenue Mohamed Diouri','واجهة فندق أوروبا'],
 ['reception',0,'La réception de l’hôtel','The reception desk','مكتب الاستقبال'],
 ['terrasse-avenue',2,'La terrasse de l’avenue Mohamed Diouri','The terrace on Avenue Mohamed Diouri','تراس شارع محمد الديوري'],
 ['salle-restaurant',2,'La salle côté avenue','Dining room overlooking the avenue','قاعة المطعم المطلة على الشارع'],
 ['petit-dejeuner',3,'Petit-déjeuner au thé marocain','Breakfast with Moroccan tea','فطور مع الشاي المغربي'],
 ['entree-hotel',0,'Du hall à la réception','From the entrance to reception','من بهو الفندق إلى الاستقبال'],
 ['salade-thon',3,'Salade de tomates au thon','Tomato and tuna salad','سلطة الطماطم والتونة'],
 ['tajine-pois-chiches',3,'Tajine aux pois chiches','Tagine with chickpeas','طاجين بالحمص'],
 ['poulet-citron',3,'Poulet au citron et aux olives','Chicken with lemon and olives','دجاج بالحامض والزيتون'],
 ['tajine-pruneaux',3,'Tajine aux pruneaux et aux amandes','Prune and almond tagine','طاجين بالبرقوق واللوز'],
 ['tajine-poivrons',3,'Tajine aux poivrons','Tagine with sweet peppers','طاجين بالفلفل الملوّن']

]
// The same order is used for the visible gallery and its full-screen viewer.
const photoOrder = [18,19,2,22,5,21,20,26,23,7,3,0,4,12,13,14,1,6,8,11,24,25,27,28,9,10,16,17,15]
const moroccan = [24,26,27,25,28,9]
const groups = {
  home:[18,19,0,20], hotel:[18,19,23,7,3], twin:[5,0,12,13], double:[2,4,14],
  dining:[21,20,22,6,1,8,11], dishes:[...moroccan,10,16,17,15], all:photoOrder
}
const icons = {
 bath:'<path d="M2 12h20m-19 0 1 5q0 2 3 2h10q3 0 3-2l1-5M6 19v2m12-2v2M5 12V5q1-5 5-1l1 1m-3 2 5-4"/>',
 monitor:'<rect x="2" y="4" width="20" height="14" rx="2"/><path d="M7 21h10m-5-3v3"/>',
 wardrobe:'<rect x="4" y="2" width="16" height="19" rx="1"/><path d="M12 2v19m-3-11v3m6-3v3"/>',
 towel:'<path d="M2 5h20M6 5v16h12V5M6 17h12M9 5v9"/>',
 door:'<path d="M5 16V5q7-6 14 0v11M12 2v12M2 14h20M3 21h18M5 14v7m4-7v7m6-7v7m4-7v7"/>',
 arrow:'<path d="M2 12h19m-7-7 7 7-7 7"/>',
 descend:'<path d="M12 2v19m-7-7 7 7 7-7"/>',
 up:'<path d="M12 20V4M5 11l7-7 7 7"/>',
 calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18M7 14h1m4 0h1m4 0h.1M7 17h1m4 0h1"/>',
 globe:'<circle cx="12" cy="12" r="9.6"/><ellipse cx="12" cy="12" rx="4.5" ry="9.6"/><path d="M2.5 12h19"/>',
 down:'<path d="m6 9 6 6 6-6"/>',prev:'<path d="m15 5-7 7 7 7"/>',next:'<path d="m9 5 7 7-7 7"/>',
 phone:'<path d="M7.5 3H4C1 4 2 11 8 17s12 6 13 3v-4l-5-2-2.2 2C10 14.5 8.5 12 7.5 10L10 8Z"/>',
 people:'<circle cx="9" cy="8" r="3.75"/><path d="M2 21v-1a7 6 0 0 1 14 0v1M16 5a3.5 3.5 0 0 1 0 6.5M18 15q4 1 4 6"/>',
 bed:'<path d="M2 19v-4q0-3 3-3h14q3 0 3 3v4M2 17h20M4 12V6q0-1 1-1h14q1 0 1 1v6M7 12V9h4v3m2 0V9h4v3"/>',
 area:'<rect x="3" y="3" width="18" height="18" rx="1"/><path d="M7 11V7h4m6 6v4h-4m4 0L7 7"/>',
 pin:'<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="2.7"/>',
 bell:'<path d="M2 20h20M4 16h16M4 16a8 8 0 1 1 16 0M12 8V4m-2 0h4"/>',
 wifi:'<path d="M2 8q10-9 20 0M5 12q7-7 14 0m-11 4q4-4 8 0m-4 4h.1"/>',
 snow:'<path d="M12 2v20M3.34 7l17.32 10M3.34 17 20.66 7M9 4l3 3 3-3m0 16-3-3-3 3M4 11l4-1-1-4m10 12-1-4 4-1M4 13l4 1-1 4m10-12-1 4 4 1"/>',
 coffee:'<path d="M3 9h14v5q0 5-5 5H8q-5 0-5-5ZM17 10h2a3 3 0 0 1 0 6h-2M6 6V3m4 3V3m4 3V3M2 22h17"/>',
 park:'<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M10 17V7h3a3 3 0 1 1 0 6h-3"/>',
 close:'<path d="m5 5 14 14M19 5 5 19"/>',plus:'<path d="M5 12h14m-7-7v14"/>',minus:'<path d="M5 12h14"/>',
 menu:'<path d="M2 8h20M2 16h20"/>',pause:'<path d="M9 6v12m6-12v12" stroke-width="2.2"/>',
 play:'<path d="m8 5 10 7-10 7Z" fill="currentColor"/>',zoom:'<path d="M4 10V4h6M14 4h6v6M4 14v6h6m4 0h6v-6"/>',
 star:'<path fill="currentColor" stroke="none" d="m12 1 3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1Z"/>',
 train:'<rect x="5" y="2" width="14" height="16" rx="3"/><path d="M5 11h14M8 15h1m6 0h1M8 18l-3 4m11-4 3 4M5 6h14"/>',
 plane:'<path d="M3 14v-3l7-4V4a2 2 0 0 1 4 0v3l7 4v3l-7-2v5l2 2v2l-4-1-4 1v-2l2-2v-5Z"/>'
}
const icon = name => `<svg class="icon ${name}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`
const logo = `<img class="logo" src="assets/marque.webp" width="720" height="240" alt="Hôtel D’Europe">`
const phone = (suffix=0) => `<a dir="ltr" href="tel:+21253737145${suffix}">05 37 37 14 5${suffix}</a>`
const categories = ['double','twin']
const map = q => 'https://www.google.com/maps/search/?api=1&amp;query='+encodeURIComponent(q)
const directions = map('Hôtel D’Europe Centre Ville, Avenue Mohamed Diouri, Kénitra, Maroc')
const external = 'target="_blank" rel="noopener noreferrer"'
for (const lang of Object.keys(paths)) {
 const l = ['fr','en','ar'].indexOf(lang)
 const t = (...texts) => texts[l]
 const ph = (id,extra='',sizes='(max-width:760px) 92vw, 44vw') => {
   const {file,category,alt} = data.photos[id]
   const width=({18:854,22:1536,9:1247})[id] || 1600
   const responsive=id<18 && id!==9 ? '' : `srcset="assets/${file}-720.webp 720w, assets/${file}.webp ${width}w" sizes="${sizes}"`
   return `<img src="assets/${file}.webp" ${responsive} alt="${alt}" class="shot-${id} ${category===1?'room-photo':''}" ${extra||'loading="lazy"'}>`
 }
 const openPhoto = (id,group='all',extra='',hidden=false)=>`<button type="button" class="photo"${hidden?' hidden':''} data-photo="${id}" data-group="${group}" aria-haspopup="dialog">${ph(id,extra,group==='gallery'?'(max-width:760px) 44vw, 29vw':undefined)}<span>${icon('zoom')}</span></button>`
 const close = t('Fermer','Close','إغلاق')
 const dismiss = `<button type="button" class="round dismiss" aria-label="${close}" data-dismiss>${icon('close')}</button>`
 const call = t('Réception','Reception','الاستقبال')
 const book = t('Réserver','Book now','احجز الآن')
 const seeRates = t('Choisir ma chambre','Choose my room','اختر غرفتك')
 const stay = t('Votre séjour','Your stay','إقامتك')
 const prev = t('Précédent','Previous','السابق')
 const next = t('Suivant','Next','التالي')
 const names = t(['L’hôtel','Chambres','Restaurant & bar','Kénitra','Galerie','Contact'],['The hotel','Rooms','Restaurant & bar','Kenitra','Gallery','Contact'],['الفندق','الغرف','المطعم والبار','القنيطرة','الصور','اتصل بنا'])
 const route = (key,code=lang)=>key==='home'?paths[code]:key+(code==='fr'?'':'-'+code)+'.html'
 const keys = ['hotel','chambres','restaurant','kenitra','galerie','contact']
 const home = t('Accueil','Home','الرئيسية')
 const link = (key,text,cls='text-link')=>`<a class="${cls}" href="${route(key)}">${text}</a>`
 const bookButton = link('reservation',icon('calendar')+book,'btn')
 const heading = (k,title)=>`<p class="label">${k}</p><h2>${title}</h2>`
 const lead = (k,title)=>`<p class="label">${k}</p><h1>${title}</h1>`
 const navBtns = `<button class="round" aria-label="${prev}" data-step="-1">${icon('prev')}</button><button class="round" aria-label="${next}" data-step="1">${icon('next')}</button>`
 const homeTitle = t('Hôtel D’Europe à Kénitra | Chambres et restaurant au centre-ville','Hôtel D’Europe Kenitra | Rooms and restaurant in the city centre','فندق أوروبا القنيطرة | غرف ومطعم في وسط المدينة')
 const homeDescription = t('Séjournez avenue Mohamed Diouri à Kénitra. Chambres doubles ou à lits jumeaux, terrasse, cuisine marocaine et réception 24 h/24 près de la gare.','Stay on Avenue Mohamed Diouri near Kenitra station. Double and twin rooms, a sunny terrace, Moroccan cooking and a 24-hour reception.','أقم في شارع محمد الديوري قرب محطة القنيطرة. غرف مزدوجة أو بسريرين، وتراس ومطبخ مغربي واستقبال على مدار الساعة.')
 const fields = t(['Arrivée','Départ','Voyageurs'],['Check-in','Check-out','Guests'],['الوصول','المغادرة','النزلاء'])
 const adults = t('Adultes','Adults','البالغون')
 const rooms = names[1]
 const bookFields = (popup=false)=>`<div class="booking-fields ${popup?'popup-fields':''}">
   ${fields.map((label,i)=>`<button type="button" class="field" data-picker="${i}" aria-haspopup="dialog">${icon(i===2?'people':'calendar')}<span><span class="field-label">${label}</span><strong class="value" data-value="${i}"></strong></span>${icon('down')}</button>`).join('')}
   </div>`


 const amenities = [
 ['bell',t('Réception 24h/24','24-hour reception','استقبال 24/24')],
 ['wifi',t('Wi-Fi gratuit','Free Wi-Fi','واي فاي مجاني')],
 ['snow',t('Climatisation','Air conditioning','تكييف')],
 ['coffee',t('Petit-déjeuner','Breakfast','فطور')],
 ['park',t('Parking gratuit','Free parking','موقف مجاني')]
 ]
 const choices = [
  [2,t('Chambre double','Double room','غرفة مزدوجة'),t('Un grand lit','One double bed','سرير مزدوج'),t('Un grand lit entre deux lampes de chevet, une tête de lit en bois et des rideaux à tirer pour prolonger la matinée.','A double bed framed by reading lamps, a wooden headboard and curtains to draw for a slow morning.','سرير مزدوج بين مصباحين، ولوح خشبي خلف الوسائد وستائر تمنحك وقتًا إضافيًا للراحة في الصباح.')],
  [5,t('Chambre twin','Twin room','غرفة بسريرين'),t('Deux lits simples','Two single beds','سريران منفصلان'),t('Deux lits séparés, chacun avec sa lampe de chevet. Une chambre à partager entre amis ou collègues de passage à Kénitra.','Two separate beds, each with its own bedside lamp. A room to share with a friend or colleague while in Kenitra.','سريران منفصلان ومصباح بجانب كل سرير. غرفة مناسبة للأصدقاء أو الزملاء أثناء زيارتهم للقنيطرة.')]
 ]
 const stops = [
  ['Sebou Kenitra Corniche', t('Les rives du Sebou','The Sebou riverbank','ضفاف نهر سبو'),t('Suivez le fleuve le long de la corniche en fin de journée. Prévoyez une halte pour un thé avant de rentrer dîner en ville.','Walk along the riverfront in the late afternoon. Stop for a glass of tea before heading back into town for dinner.','تجوّل على ضفاف النهر آخر النهار وتوقّف لشرب الشاي قبل العودة إلى وسط المدينة لتناول العشاء.')],
  ['Kasbah de Mehdia, Maroc', t('La kasbah de Mehdia','Mehdia Kasbah','قصبة المهدية'),t('Sur les hauteurs de Mehdia, les remparts dominent l’embouchure du Sebou. Faites-y une halte sur le chemin de la plage.','The ramparts above Mehdia overlook the mouth of the Sebou. Stop here on the way to the beach.','من مرتفعات المهدية تطلّ أسوار القصبة على مصب نهر سبو. توقّف هناك في طريقك إلى الشاطئ.')],
  ['Plage Mehdia, Maroc',t('La plage de Mehdia','Mehdia beach','شاطئ المهدية'),t('Rejoignez l’Atlantique pour une marche sur le sable ou installez-vous en bord de mer pour regarder les surfeurs.','Head to the Atlantic for a walk on the sand, or take a seat by the water to watch the surfers.','توجّه إلى المحيط الأطلسي للمشي على الرمال أو الجلوس بجانب البحر لمشاهدة راكبي الأمواج.')],
  ['Lac Sidi Boughaba, Maroc', t('Le lac de Sidi Boughaba','Lake Sidi Boughaba','بحيرة سيدي بوغابة'),t('À deux pas de la côte, changez de rythme au bord du lac. Emportez des jumelles pour observer les oiseaux de la réserve.','A short way inland, slow down by the lake. Bring binoculars to spot birds in the nature reserve.','على مقربة من الساحل، استمتع بهدوء البحيرة. أحضر منظارًا لمشاهدة الطيور في المحمية الطبيعية.')]
 ]
 const mapText = t('Voir sur Google Maps','Open in Google Maps','افتح في خرائط Google')
 const faq = [
  [t('Comment réserver une chambre ?','How can I book a room?','كيف أحجز غرفة؟'),t('Sélectionnez les dates, le nombre de voyageurs et le type de chambre pour voir le montant estimé. Le formulaire est en démonstration. Seule la réception peut confirmer un séjour.','Choose dates, guests and a room type to see the estimated total. The form is in demo mode. Only reception can confirm a stay.','حدد التواريخ وعدد النزلاء ونوع الغرفة لمعرفة التكلفة التقديرية. النموذج تجريبي، والاستقبال وحده يؤكد الحجز.')],
  [t('Comment est calculé le prix ?','How is the price calculated?','كيف تُحسب التكلفة؟'),t('Le tarif de la chambre est multiplié par le nombre de chambres et de nuits. La taxe de séjour estimée est détaillée séparément par adulte et par nuit. Le montant définitif et les conditions vous seront communiqués avant confirmation.','Multiply the nightly rate by rooms and nights. The estimated city tax is shown separately per adult per night. The hotel will confirm the final amount and terms with you.','يُضرب ثمن الليلة في عدد الغرف والليالي. وتُعرض ضريبة الإقامة التقديرية لكل بالغ عن كل ليلة بشكل منفصل. يؤكد الفندق المبلغ النهائي والشروط معك.')],
  [t('Le petit-déjeuner est-il inclus ?','Is breakfast included?','هل الفطور مشمول؟'),t('Le petit-déjeuner est servi à la carte. Sa prise en charge dépend du tarif confirmé par la réception.','Breakfast is served à la carte. Whether it is included depends on the rate confirmed by reception.','يُقدّم الفطور حسب الطلب. يحدد السعر الذي يؤكده الاستقبال ما إذا كان الفطور مشمولاً.')],
  [t('À quelle heure faut-il libérer la chambre ?','What time is check-out?','متى يجب إخلاء الغرفة؟'),t('Le départ se fait avant midi. Pour une arrivée tardive ou matinale, prévenez la réception, ouverte 24h/24.','Check out by noon. Contact our 24-hour reception about an early or late arrival.','يجب إخلاء الغرفة بحلول الظهر. أخبر فريق الاستقبال المتاح على مدار الساعة إذا كنت ستصل مبكرًا أو متأخرًا.')],
  [t('L’hôtel accueille-t-il les enfants ?','Can children stay at the hotel?','هل يمكن للأطفال الإقامة في الفندق؟'),t('Les séjours sont réservés aux adultes de 18 ans et plus. Il n’y a pas de lit d’appoint.','Stays are for guests aged 18 and over. Extra beds are unavailable.','الإقامة مخصّصة للبالغين من سن 18 عامًا. لا تتوفر أسرّة إضافية.')],
  [t('Y a-t-il de la musique le soir ?','Is there music in the evening?','هل توجد موسيقى في المساء؟'),t('Le bar est animé en soirée et la musique peut s’entendre dans certaines chambres. Si vous avez le sommeil léger, demandez à la réception une chambre plus éloignée du bar, selon disponibilité.','The bar is lively in the evening and music can carry to some rooms. Light sleeper? Ask reception about a room farther from the bar, subject to availability.','قد يصل صوت الموسيقى من البار إلى بعض الغرف مساءً. إذا كان نومك خفيفًا، اطلب من الاستقبال غرفة أبعد عن البار حسب التوافر.')],
  [t('Où peut-on stationner ?','Where can I park?','أين يمكنني ركن السيارة؟'),t('Un stationnement gratuit est proposé à proximité. Appelez la réception à votre arrivée pour connaître les places disponibles.','Free parking is available nearby. Call reception when you arrive for help finding a space.','يمكن ركن السيارة مجانًا في محيط الفندق. اتصل بالاستقبال عند الوصول للاستفسار عن الأماكن المتاحة.')]
 ]
 const questions = items=>items.map(([q,a,link],i)=>`<details ${link&&i===0?'open':''} name="${link?'tour':'faq'}"><summary>${q}${icon('plus')}</summary><div><p>${a}</p>${link?`<a class="text-link" href="${link}" ${external}>${icon('pin')}${mapText}</a>`:''}</div></details>`).join('')
 const data = {groups,photos: photos.map(([file,category,...alt])=>({file,category,alt:alt[l]})),fields,adults,rooms,prev,next,locale:t('fr-FR','en-GB','ar-MA'),pause:t('Mettre en pause','Pause slideshow','إيقاف مؤقت'),play:t('Relancer le diaporama','Play slideshow','عرض تلقائي'),days:t(['Lu','Ma','Me','Je','Ve','Sa','Di'],['Mo','Tu','We','Th','Fr','Sa','Su'],['ن','ث','ر','خ','ج','س','ح'])}
 const bookTable = t('Réserver une table','Reserve a table','احجز طاولة')
 const tableLink = (cls='text-link')=>link('table',bookTable,cls)
 const roomLink = (i,cls='btn')=>`<a class="${cls}" href="${route('reservation')}?room=${categories[i]}">${book}</a>`
 const nightly = i=>`<div class="nightly"><bdi>${rates[categories[i]]/100} MAD</bdi> <span>${t('par nuit · tarif indicatif','per night · estimated','لليلة · سعر تقديري')}</span></div>`
 const liveTotal = i=>`<p class="live-cost" data-price="${categories[i]}"></p>`
 const comforts = [
   ['wifi',amenities[1][1]],['snow',amenities[2][1]],['bath',t('Salle de bains privative','Private bathroom','حمّام خاص')],
   ['monitor',t('Télévision à écran plat','Flat-screen TV','تلفاز بشاشة مسطحة')],
   ['wardrobe',t('Armoire et penderie','Wardrobe','خزانة ملابس')],
   ['towel',t('Serviettes et produits de toilette','Towels and toiletries','مناشف ولوازم الاستحمام')],
   ['door',t('Balcon selon disponibilité','Balcony on request','شرفة حسب التوفر')],
   ['bell',t('Ménage quotidien','Daily housekeeping','تنظيف يومي')]
 ]
 const featureList = (items=comforts)=>`<ul class="comforts">${items.map(([symbol,label])=>`<li>${icon(symbol)}${label}</li>`).join('')}</ul>`

 const hotel = { '@context':'https://schema.org','@type':'Hotel',name:'Hôtel D’Europe Centre Ville',address:{'@type':'PostalAddress',streetAddress:'Avenue Mohamed Diouri',addressLocality:'Kénitra',postalCode:'14000',addressCountry:'MA'},telephone:['+212537371450','+212537371451'],starRating:{'@type':'Rating',ratingValue:2},availableLanguage:['fr','en','ar'],checkOutTime:'12:00'}

 const reserve = `<div class="quote-strip"><div class="booking" id="reservation">
   ${bookFields()}
   ${link('reservation',seeRates,'btn large')}
 </div><div class="strip-quotes" aria-live="polite"><span id="strip-duration"></span>${choices.map(([,label],i)=>`<a href="${route('reservation')}?room=${categories[i]}">${label} <bdi data-quick="${categories[i]}"></bdi></a>`).join('')}</div></div>`
 const amenityStrip = ` <ul class="wrap amenities">${amenities.map(([key,item])=>`<li>${icon(key)}${item}</li>`).join('')}</ul>`
 const bookStay = t('Réserver mon séjour','Book my stay','احجز إقامتك')
 const visitRooms = t('Découvrir les chambres','Explore the rooms','اكتشف الغرف')
 const city = t('Kénitra','Kenitra','القنيطرة')
 const avenue = t('Avenue Mohamed Diouri','Avenue Mohamed Diouri','شارع محمد الديوري')
 const stars = `<div class="stars" aria-hidden="true">${icon('star')}${icon('star')}</div>`
 const goldLink = (key,label)=>link(key,label+icon('arrow'),'btn gilt')
 const locationLink = `<a class="address" href="${route('contact')}">${icon('pin')}${avenue}, ${city}</a>`
 const homeSlide = (id,i) => {
   const image = ph(id,i?'fetchpriority="low" decoding="async"':'fetchpriority="high"','100vw')
   const wide = '<source media="(min-aspect-ratio: 1/1)" srcset="assets/avenue-soir.webp">'
   return `<div class="slide ${i?'':'active'}" aria-hidden="${!!i}">${i?image:'<picture>'+wide+image+'</picture>'}</div>`
 }
 const hero = `<section class="hero show" aria-label="${t('Photos de l’hôtel','Hotel photos','صور الفندق')}">
    <div class="views">
     ${groups.home.map(homeSlide).join('')}
     <button type="button" class="open-slide" data-photo="18" data-group="home" aria-haspopup="dialog" aria-label="${data.photos[18].alt}"></button>
    </div>
    <div class="copy">
      ${stars}
      <h1>${t('Hôtel','Hôtel','فندق')} <em>${t('D’Europe','D’Europe','أوروبا')}</em></h1>
      <p class="place">${city}<span></span>${t('Maroc','Morocco','المغرب')}</p>
      <div class="hero-links">
        ${goldLink('reservation',bookStay)}
        ${link('chambres',visitRooms,'btn ghost')}
      </div>
    </div>
    <div class="hero-base">
      ${locationLink}
      <a class="scroll" href="#reservation" aria-label="${t('Choisir mes dates','Choose dates','اختيار التواريخ')}">${icon('descend')}</a>
      <div class="slide-foot" dir="ltr">
        <button class="toggle" aria-label="${data.pause}">${icon('pause')}${icon('play')}</button>
        <button class="round" aria-label="${prev}" data-step="-1">${icon('arrow')}</button>
        <div class="progress"><span id="current" aria-live="off">01</span><div><i></i></div>${String(groups.home.length).padStart(2,'0')}</div>
        <button class="round" aria-label="${next}" data-step="1">${icon('arrow')}</button>
      </div>
    </div>
  </section>${reserve}`

 // Interior chapters share the navigation and masthead, with their own image and actions.
 const chapter = (photo,eyebrow,title,actions='')=>`<section class="mast">
   ${ph(photo,'fetchpriority="high"','100vw')}
   <div class="mast-title">${lead(eyebrow,title)}${actions}</div>
 </section>`
 const hotelCover = chapter(19, names[0], t('L’Hôtel <em>D’Europe</em>','Hôtel <em>D’Europe</em>','فندق <em>أوروبا</em>'))
 const roomsCover = chapter(0, t('Séjourner','Stay','الإقامة'), t('Nos <em>chambres</em>','Our <em>rooms</em>','<em>غرفنا</em>'))
 const diningCover = chapter(27, names[2], t('À la <em>table</em> de l’hôtel','At the <em>hotel table</em>','على <em>مائدة الفندق</em>'),
   `<div class="hero-links">${tableLink('btn gilt')}
   <a class="btn ghost" href="#carte">${t('Nos assiettes','Our dishes','أطباقنا')}</a></div>`)
 const contactCover = chapter(20, t('Contact & accès','Contact & directions','الاتصال والوصول'),t('Nous <em>rejoindre</em>','Getting <em>here</em>','كيف <em>تصل إلينا</em>'))
 // The hotel seal echoes the two stars and balcony rails on Avenue Mohamed Diouri.
 const seal = `<svg class="seal" viewBox="0 0 150 150" aria-hidden="true" fill="none" stroke="currentColor">
   <defs><path id="top-arc" d="M19 75a56 56 0 0 1 112 0"/><path id="lower-arc" d="M10 75a65 65 0 0 0 130 0"/></defs>
   <circle cx="75" cy="75" r="73"/><circle cx="75" cy="75" r="68" stroke-width=".5"/><circle cx="75" cy="75" r="51"/>
   <g stroke="none" fill="currentColor" text-anchor="middle" letter-spacing="2.6" font-family="DM,Arial,sans-serif" font-weight="700" font-size="10">
    <text><textPath href="#top-arc" startOffset="50%">HÔTEL D’EUROPE</textPath></text>
    <text><textPath href="#lower-arc" startOffset="50%">KÉNITRA · MAROC</textPath></text>
    <path d="M15 71l3 4-3 4-3-4zm120 0 3 4-3 4-3-4zM68 30l1.5 4 4 .2-3.3 2.6 1.3 4-3.5-2.5-3.5 2.5 1.3-4-3.3-2.6 4-.2zm14 0 1.5 4 4 .2-3.3 2.6 1.3 4-3.5-2.5-3.5 2.5 1.3-4-3.3-2.6 4-.2z"/>
   </g>
   <path d="M38 106h74m-65 4h56m-61-4V51h19v-5h28v5h19v55M61 51h28M66 46v-3h18v3M42 94h66m-66 3h66m-42 9v-7h18v7m-9-7v7m-28 0v-7h14v7m28 0v-7h14v7"/>
   ${[54,64,74,84].map(y=>`<path transform="translate(0 ${y})" d="M42 8h66M46 7V0h12v7M66 6V0h18v6H66m9 0V0m17 7V0h12v7M44 4h16M44 6h16m30-2h16M90 6h16"/>`).join('')}
 </svg>`
 const story = ` <section class="wrap section story layout" id="hotel">
  <div class="story-art reveal">${seal}${openPhoto(18,'hotel','fetchpriority="high"')}${openPhoto(23,'hotel')}</div>
  <div class="reveal">
   ${heading(city,t('Sur l’avenue <em>Mohamed Diouri</em>','On <em>Avenue Mohamed Diouri</em>','على <em>شارع محمد الديوري</em>'))}
   <p>${t('Les stores rouges de la terrasse, les lettres de l’enseigne, les balcons qui donnent sur l’avenue… C’est ici, en plein centre de Kénitra, que vous trouverez l’Hôtel D’Europe.','Look for the red awnings over the terrace, the lettering above the door and the balconies facing the avenue. This is Hôtel D’Europe, right in the centre of Kenitra.','ستتعرّف على فندق أوروبا في وسط القنيطرة من المظلّات الحمراء فوق التراس، وحروف اللافتة عند المدخل والشرفات المطلّة على الشارع.')}</p>
   <p>${t('Le nom de l’hôtel figure déjà sur d’anciennes cartes postales de la ville. Aujourd’hui, la réception vous accueille de jour comme de nuit, en français, en arabe et en anglais.','The hotel’s name appears on vintage postcards of Kenitra. Today, the reception team welcomes you around the clock in French, Arabic and English.','يظهر اسم الفندق على بطاقات بريدية قديمة للمدينة. واليوم نستقبلك على مدار الساعة بالعربية والفرنسية والإنجليزية.')}</p>
   <a class="text-link" href="${route('contact')}">${icon('pin')}${t('Comment venir','Getting here','كيفية الوصول')}</a>
  </div>
 </section>`
 const roomList = ` <section class="section wrap" id="chambres">
  <div class="room-grid">
  ${choices.map(([id,label,bed,copy],i)=>`<article class="reveal">
   ${openPhoto(id,i?'twin':'double')}
   <h2><span class="ordinal">0${i+1}</span>${label}</h2>
   <ul class="spec"><li>${icon('area')}${t('20 m²','20 m²','20 م²')}</li><li>${icon('people')}${t('2 adultes','2 adults','شخصان')}</li><li>${icon('bed')}${bed}</li></ul>
   <p>${copy}</p>${featureList(comforts.slice(0,4))}${nightly(i)}${liveTotal(i)}
   <div class="links">
    <a class="text-link" href="${route(i?'chambre-twin':'chambre-double')}">${t('Voir la chambre','View room','تفاصيل الغرفة')}</a>
    ${roomLink(i,'text-link')}
   </div>
  </article>`).join('')}
  </div>
 </section>`
 const restaurant = ` <section class="dining" id="restaurant">
  <div class="wrap section layout">
   <div class="reveal">
    ${heading(t('Le restaurant','The restaurant','المطعم'),t('Côté <em>avenue</em>','Along the <em>avenue</em>','على <em>الشارع</em>'))}
    <p>${t('Le matin, prenez le temps d’un petit-déjeuner à la carte sur la terrasse. À midi et le soir, retrouvez la cuisine marocaine et les saveurs de l’Atlantique dans nos deux restaurants.','Start the morning with an à la carte breakfast on the terrace. At lunch and dinner, explore Moroccan cooking and flavours from the Atlantic in our two restaurants.','ابدأ صباحك بفطور حسب الطلب على التراس. وفي الغداء والعشاء، اكتشف المطبخ المغربي ونكهات المحيط الأطلسي في مطعمَي الفندق.')}</p>
    <p>${t('En salle, les tables longent les fenêtres ouvertes sur l’avenue Mohamed Diouri. Le soir, retrouvez-vous au bar autour d’un verre.','Tables in the dining room line the windows facing Avenue Mohamed Diouri. In the evening, meet for a drink at the bar.','تصطف الطاولات بمحاذاة النوافذ المطلة على شارع محمد الديوري. وفي المساء يمكنكم الاستمتاع بمشروب في البار.')}</p>
    <div class="links"><button class="text-link" data-photo="20" data-group="dining">${t('Voir la terrasse','See the terrace','شاهد التراس')}${icon('arrow')}</button></div>
   </div>
   <div class="food-art reveal">${openPhoto(21,'dining','fetchpriority="high"')}${openPhoto(26,'dishes')}</div>
  </div>
 </section>`
 const gallery = ` <section class="gallery section" id="galerie">
  <div class="wrap">
   <div class="section-title">${lead(names[4],t('L’hôtel <em>en images</em>','A closer <em>look</em>','الفندق <em>بالصور</em>'))}</div>
   <div class="filters">${[t('Tout','All','الكل'),names[0],names[1],names[2],t('Cuisine','Food','المطبخ')].map((label,i)=>`<button aria-pressed="${!i}" data-filter="${i-1}">${label}</button>`).join('')}</div>
   <div class="grid" id="photos">${photoOrder.map(i=>openPhoto(i,'gallery',i===18?'fetchpriority="high"':'')).join('')}</div>
   <button class="text-link" id="more" aria-controls="photos">${t('Voir toutes les photos','Show all photos','عرض جميع الصور')}${icon('plus')}</button>
  </div>
 </section>`
 const faqSection = ` <section class="wrap section layout faq" id="questions">
  <div>${heading(t('Infos pratiques','Useful information','معلومات عملية'),t('Avant votre <em>arrivée</em>','Before you <em>arrive</em>','قبل <em>الوصول</em>'))}</div>
  <div>${questions(faq)}</div>
 </section>`
 const contacts = ` <section class="contact" id="contact">
  <div class="wrap section layout">
   <div>
    ${heading(t('Adresse','Address','العنوان'),t('Au cœur de <em>Kénitra</em>','Central <em>Kenitra</em>','في قلب <em>القنيطرة</em>'))}
    <address>${t('Avenue Mohamed Diouri, centre-ville<br>14000 Kénitra, Maroc','Avenue Mohamed Diouri, city centre<br>14000 Kenitra, Morocco','شارع محمد الديوري، وسط المدينة<br>القنيطرة 14000، المغرب')}</address>
    <a class="text-link" href="${directions}" ${external}>${icon('pin')}${mapText}</a>
   </div>
   <div class="travel">
    <p>${icon('train')}${t('Gare de Kénitra','Kenitra train station','محطة القنيطرة')}<span>${t('≈ 11 min à pied','≈ 11 min on foot','نحو 11 دقيقة مشيًا')}</span></p>
    <p>${icon('plane')}${t('Aéroport Rabat-Salé','Rabat–Salé airport','مطار الرباط سلا')}<span>${t('≈ 35 min en voiture','≈ 35 min by car','نحو 35 دقيقة بالسيارة')}</span></p>
    <p>${icon('phone')}${phone()}<span>${phone(1)}</span></p>
    <div class="links">${bookButton}${tableLink()}</div>
   </div>
  </div>
 </section>`

 const arrival = `<section class="wrap reception section layout">
  <div>${openPhoto(19,'hotel')}${openPhoto(23,'hotel')}</div>
  <div>
   ${heading(t('Votre arrivée','Your arrival','عند الوصول'),t('À la <em>réception</em>','At <em>reception</em>','في <em>الاستقبال</em>'))}
   <p>${t('Depuis l’avenue, repérez la façade rouge et blanche. L’entrée de l’hôtel se trouve à côté de la terrasse. Une fois dans le hall, la réception est juste en face de vous, ouverte jour et nuit.','Look for the red and white façade on the avenue. The hotel entrance is beside the terrace. The reception desk is straight ahead as you step inside, open day and night.','ابحث عن الواجهة الحمراء والبيضاء على الشارع. يقع مدخل الفندق بجانب التراس، ومكتب الاستقبال أمامك عند الدخول، على مدار الساعة.')}</p>
   <button class="text-link" data-photo="18" data-group="hotel">${t('Repérer la façade','See the building','شاهد الواجهة')}</button>
  </div>
 </section>`
 const guideArt = `<img loading="lazy" src="assets/mehdia.webp" alt="${t('Illustration de la côte de Mehdia au coucher du soleil','Illustration of the Mehdia coast at sunset','رسم لساحل المهدية عند الغروب')}" width="1024" height="1280">`
 const previewStory = `<section class="wrap section story layout">
   <div class="story-art reveal">${seal}${openPhoto(18,'hotel')}${openPhoto(19,'hotel')}</div>
   <div class="reveal">
    ${heading(names[0],t('Bienvenue à <em>Kénitra</em>','Welcome to <em>Kenitra</em>','أهلًا بكم في <em>القنيطرة</em>'))}
    <p>${t('Sur l’avenue Mohamed Diouri, poussez la porte de l’Hôtel D’Europe. La réception vous accueille à toute heure. Le matin, la terrasse offre une place au premier rang sur la vie du quartier.','Step inside Hôtel D’Europe on Avenue Mohamed Diouri. Our reception team is here around the clock. In the morning, pull up a chair on the terrace and watch the neighbourhood come to life.','ادخل فندق أوروبا في شارع محمد الديوري، حيث يستقبلك فريقنا على مدار الساعة. وفي الصباح، استمتع من التراس بمشاهدة الحي وهو يستيقظ.')}</p>
    ${link('hotel',t('Découvrir l’hôtel','Discover the hotel','اكتشف الفندق'))}
   </div>
 </section>`
 const roomPreview = `<section class="room-preview">
    <div class="room-scene">
     ${choices.map(([id],i)=>`<div id="look-${i}" ${i?'hidden':''}>${openPhoto(id,i?'twin':'double')}</div>`).join('')}
    </div>
    <div class="room-summary">
      <p class="label">${t('Nos chambres','Our rooms','غرفنا')}</p>
      <div class="room-switch" role="group" aria-label="${rooms}">
       ${choices.map(([,label],i)=>`<button type="button" aria-pressed="${!i}" data-room="${i}" aria-controls="look-${i} room-${i}"><span class="ordinal">0${i+1}</span>${label}${icon('arrow')}</button>`).join('')}
      </div>
      ${choices.map(([,label,bed,copy],i)=>`<div id="room-${i}" class="room-taster" ${i?'hidden':''}>
        <p>${copy}</p>${nightly(i)}${liveTotal(i)}
        ${goldLink(i?'chambre-twin':'chambre-double',t('Voir la chambre','View room','شاهد الغرفة'))}
      </div>`).join('')}
    </div>
   </section>`
 const tasting = `<section class="wrap section layout tasting">
    <div class="reveal">
      ${heading(names[2],t('Du thé du matin <em>au dîner</em>','From morning tea <em>to dinner</em>','من شاي الصباح <em>إلى العشاء</em>'))}
      <p>${t('Un petit-déjeuner en terrasse, un poulet au citron et aux olives ou un poisson grillé à partager. La table de l’hôtel fait la part belle aux saveurs du Maroc et de l’Atlantique.','Start the day with breakfast on the terrace. Come back for chicken with lemon and olives or grilled fish to share, inspired by the Moroccan coast.','ابدأ يومك بفطور على التراس وعد لتذوق الدجاج بالحامض والزيتون أو السمك المشوي، من نكهات المطبخ المغربي والساحل الأطلسي.')}</p>
      ${link('restaurant',t('Explorer le restaurant','Explore the restaurant','اكتشف المطعم')+icon('arrow'))}
    </div>
    <div class="tableau reveal">${openPhoto(26,'dishes')}${openPhoto(22,'dining')}</div>
 </section>`
 const local = `<section class="local">
   ${guideArt}
   <div class="wrap reveal">
     ${heading(t('Carnet de voyage','Local guide','دليل المدينة'),t('De Kénitra <em>à l’océan</em>','Kenitra <em>to the coast</em>','من القنيطرة <em>إلى المحيط</em>'))}
     ${link('kenitra',t('Explorer Kénitra','Explore Kenitra','اكتشف القنيطرة')+icon('arrow'),'btn ghost')}
   </div>
 </section>`
 const photoStrip = `<section class="wrap section photo-strip">
    <div class="strip-title">${heading(names[4],t('Instants <em>D’Europe</em>','Moments at <em>Hôtel D’Europe</em>','لحظات من <em>فندق أوروبا</em>'))}
     ${link('galerie',t('Toute la galerie','Full gallery','كل الصور')+icon('arrow'))}</div>
    <div class="frames">${[20,4,24,21].map(id=>openPhoto(id)).join('')}</div>
 </section>`
 const stayStrip = `<section class="endnote"><div class="wrap">
  <h2>${t('Votre séjour <em>à Kénitra</em>','Your stay <em>in Kenitra</em>','إقامتك <em>بالقنيطرة</em>')}</h2>
  <div class="links">${bookButton}${tableLink()}</div>
 </div></section>`
 const hotelDetails = `<section class="layout wrap section hotel-details">
    <div class="reveal">
     ${heading(t('À votre rythme','Your schedule','حسب توقيتك'),t('De la gare à <em>la terrasse</em>','From the station <em>to the terrace</em>','من المحطة <em>إلى التراس</em>'))}
     <p>${t('La gare de Kénitra est à environ onze minutes à pied. Si vous arrivez avant que votre chambre soit prête, confiez vos bagages à la réception et profitez de la terrasse.','Kenitra station is about eleven minutes away on foot. If you arrive before your room is ready, leave your bags at reception and settle in on the terrace.','تبعد محطة القنيطرة حوالي إحدى عشرة دقيقة مشيًا. إذا وصلت قبل تجهيز غرفتك، اترك أمتعتك عند الاستقبال واستمتع بالجلوس في التراس.')}</p>
     <p>${t('Un ascenseur dessert les étages. Le jour du départ, libérez votre chambre avant midi. Pour un départ tôt le matin, notre équipe est présente toute la nuit.','A lift serves the upper floors. Check out by noon on departure day. If you have an early train, our team is on duty through the night.','يوجد مصعد للطوابق العليا. نرجو إخلاء الغرفة بحلول الظهر يوم المغادرة، وفريقنا متاح طوال الليل لمن لديه قطار في الصباح الباكر.')}</p>
     <div class="links">${link('chambres',names[1])}${link('galerie',names[4])}</div>
    </div>
    ${openPhoto(20,'dining')}
 </section>`
 const roomPage = i=>{
  const [photo,label,bed,copy]=choices[i]
  const group=i?'twin':'double'
  const groupIds=i?[0,12,13]:[4,14]
  const title = i?t('Chambre <em>twin</em>','Twin <em>room</em>','غرفة <em>بسريرين</em>'):t('Chambre <em>double</em>','Double <em>room</em>','غرفة <em>مزدوجة</em>')
  return `<section class="suite">
   <div class="suite-photo">${openPhoto(photo,group,'fetchpriority="high"')}<div class="room-index" dir="ltr">0${i+1} / 02</div></div>
   <div class="suite-copy">
    ${lead(link('chambres',names[1],'back-link'),title)}
    <ul class="spec"><li>${icon('area')}${t('20 m²','20 m²','20 م²')}</li><li>${icon('people')}${t('2 adultes','2 adults','شخصان')}</li><li>${icon('bed')}${bed}</li></ul>
    <p>${copy}</p>
    ${featureList(comforts.slice(0,4))}
    ${nightly(i)}
    ${liveTotal(i)}
    <div class="links">${roomLink(i)}<button class="text-link" data-photo="${photo}" data-group="${group}">${t('Voir les photos','See photos','عرض الصور')}</button></div>
   </div>
  </section>
  <section class="room-calendar"><div class="booking" id="reservation">${bookFields()}${roomLink(i,'btn large')}</div><div class="strip-quotes" aria-live="polite">${liveTotal(i)}</div></section>
  <section class="suite-specs wrap"><div>${heading(t('À disposition','Included','في الغرفة'),t('Les <em>équipements</em>','Room <em>amenities</em>','<em>التجهيزات</em>'))}</div>${featureList()}</section>
  <section class="section wrap room-album">
    <div class="mini-heading"><div>${heading(t('Détails','Details','التفاصيل'),t('Dans <em>la chambre</em>','Inside <em>the room</em>','داخل <em>الغرفة</em>'))}</div>
    <p>${t('La disposition et la décoration varient selon la chambre. Précisez dans votre demande si vous souhaitez un balcon ou une chambre à l’écart du bar.','Layouts and décor vary. Tell us if you would prefer a balcony or a room away from the bar.','تختلف التفاصيل والديكورات بين الغرف. أخبرنا إذا كنت تفضّل شرفة أو غرفة بعيدة عن البار.')}</p></div>
    <div class="album">${groupIds.map(id=>openPhoto(id,group)).join('')}</div>
    <div class="next-room">${link(i?'chambre-double':'chambre-twin',t('Découvrir aussi · ','Also explore · ','اكتشف أيضًا · ')+choices[1-i][1])}</div>
  </section>`
 }
 const breakfast = `<section class="breakfast wrap layout section">
   <div class="reveal">${openPhoto(22,'dining')}</div>
   <div class="reveal">
    ${heading(t('Petit-déjeuner','Breakfast','الفطور'),t('Le thé <em>du matin</em>','Tea in the <em>morning</em>','شاي <em>الصباح</em>'))}
    <p>${t('Un verre de thé marocain, du pain à tremper dans l’huile d’olive, des œufs servis dans leur poêlon. Installez-vous en terrasse pour regarder l’avenue s’éveiller.','A glass of Moroccan tea, bread to dip in olive oil and eggs served straight from the pan. Take a seat on the terrace as the avenue wakes up.','كأس شاي مغربي، وخبز مع زيت الزيتون، وبيض يُقدّم في المقلاة. اجلس على التراس وشاهد بداية يوم جديد في شارع محمد الديوري.')}</p>
    <button class="text-link" data-photo="20" data-group="dining">${t('Voir la terrasse','See the terrace','شاهد التراس')}</button>
   </div>
 </section>`
 const table = `<section class="specialties" id="carte">
  <div class="wrap layout section">
   <div>
    ${heading(t('Cuisine marocaine','Moroccan cooking','المطبخ المغربي'),t('À la <em>marocaine</em>','Moroccan <em>favourites</em>','أطباق <em>مغربية</em>'))}
    <p>${t('Quelques plats de la maison. La sélection varie selon le marché.','A few dishes from our kitchen. The selection changes with the market.','مختارات من أطباقنا التي تتغيّر حسب ما يتوفر في السوق.')}</p>
    <div class="dish-options" role="group" aria-label="${t('Choisir un plat','Choose a dish','اختر طبقًا')}">
     ${moroccan.map((id,i)=>`<button type="button" data-dish="${id}" aria-controls="dish-images" aria-pressed="${i===0}"><span dir="ltr">0${i+1}</span>${data.photos[id].alt}${icon('next')}</button>`).join('')}
    </div>
   </div>
   <div id="dish-images">
    ${moroccan.map((id,i)=>openPhoto(id,'dishes','',i!==0)).join('')}
   </div>
  </div>
 </section>`
 const dishes = `<section class="section wrap cuisine">
   <div class="mini-heading"><div>${heading(t('En cuisine','In the kitchen','من المطبخ'),t('Saveurs de <em>l’Atlantique</em>','Flavours of <em>the Atlantic</em>','نكهات <em>الأطلسي</em>'))}</div>
   <p>${t('Du poisson grillé aux pâtes aux coquillages, les arrivages de la côte inspirent les assiettes du jour.','From grilled fish to pasta with shellfish, the day’s catch inspires our kitchen.','من السمك المشوي إلى المعكرونة بالمحار، يلهم صيد اليوم أطباق مطبخنا.')}</p></div>
   <div class="dish-list">${[10,16,15].map(i=>`<figure class="reveal">${openPhoto(i,'dishes')}<figcaption>${photos[i][l+2]}</figcaption></figure>`).join('')}</div>
  </section>
  <section class="evening"><div class="wrap section layout">
   <div>${openPhoto(11,'dining')}</div>
   <div>${heading(t('Après dîner','After dinner','بعد العشاء'),t('Le bar, <em>le soir</em>','An evening <em>at the bar</em>','أمسية <em>في البار</em>'))}
   <p>${t('À l’heure de l’apéritif, retrouvez-vous au comptoir. La musique accompagne la soirée et peut s’entendre dans certaines chambres. Pour les horaires du soir, appelez la réception.','Meet at the bar for an aperitif. Music plays into the evening and may be audible in some rooms. Call reception for opening hours.','يمكنك الاستمتاع بمشروب على وقع الموسيقى في المساء. قد يصل الصوت إلى بعض الغرف. اتصل بالاستقبال لمعرفة مواعيد العمل.')}</p>
   <div class="links">${tableLink('btn gilt')}<button class="text-link" data-photo="21" data-group="dining">${t('Voir la salle','View the dining room','قاعة المطعم')}</button></div></div>
  </div></section>`
 const guide = `<section class="wrap section layout journal">
   <figure>${guideArt}<figcaption>${t('La côte de Mehdia · Illustration','Mehdia coast · Illustration','ساحل المهدية · رسم فني')}</figcaption></figure>
   <div>
    ${lead(t('Carnet de voyage','Local guide','دليل المدينة'),t('Une journée à <em>Kénitra</em>','A day in <em>Kenitra</em>','يوم في <em>القنيطرة</em>'))}
    <p>${t('De la ville à l’océan, composez votre itinéraire à partir de quatre escales au départ de l’hôtel.','From the city to the ocean, plan your day around four stops within reach of the hotel.','من المدينة إلى المحيط، رتّب يومك حول أربع محطات انطلاقًا من الفندق.')}</p>
    <div class="guide">${questions(stops.map(([query,q,a])=>[q,a,map(query)]))}</div>
   </div>
  </section>`
 const estimateTitle = t('Total estimé','Estimated total','المجموع التقديري')
 const notesLabel = t('Demandes particulières (facultatif)','Special requests (optional)','طلبات خاصة (اختياري)')
 const contactFields = kind=>`<fieldset class="personal">
   <legend>${t('Vos coordonnées','Contact information','معلومات الاتصال')}</legend>
   <div class="demo-note">
    <p>${t('Mode démo · Utilisez des coordonnées fictives. Aucune demande ne sera envoyée à l’hôtel.','Demo mode · Use sample contact details. Nothing will be sent to the hotel.','وضع تجريبي · استعمل معلومات افتراضية. لن يُرسل الطلب إلى الفندق.')}</p>
    <button type="button" class="sample">${t('Utiliser un exemple','Use sample details','استخدم مثالًا')}</button>
   </div>
   <div class="form-grid">
    <label class="full">${t('Nom et prénom','Full name','الاسم الكامل')}<input required name="name" autocomplete="off" minlength="2" maxlength="100"></label>
    <label>${t('E-mail','Email','البريد الإلكتروني')}<input name="email" dir="ltr" type="email" autocomplete="off" required maxlength="180" pattern=".+@.+[.].+"></label>
    <label>${t('Téléphone','Phone','رقم الهاتف')}<input name="phone" dir="ltr" type="tel" inputmode="tel" autocomplete="off" required minlength="7" maxlength="30" placeholder="+212 …"></label>
    <label class="full">${notesLabel}<textarea name="notes" rows="2" maxlength="600" placeholder="${kind==='room'?t('Heure d’arrivée, balcon, chambre calme…','Arrival time, balcony, quiet room…','وقت الوصول، شرفة، غرفة هادئة…'):t('Terrasse, occasion particulière…','Terrace, special occasion…','التراس، مناسبة خاصة…')}"></textarea></label>
    <input name="website" autocomplete="off" tabindex="-1" aria-hidden="true" hidden>
   </div>
   <p class="terms">${kind==='room'?t('La réservation nécessite la confirmation du tarif et de la disponibilité par la réception. Aucun paiement en ligne.','Rates and availability require confirmation from reception. No payment is taken online.','يؤكد الاستقبال السعر والتوفر. لا يلزم دفع أي مبلغ عبر الموقع.'):t('La réservation d’une table nécessite la confirmation du restaurant.','Table reservations require confirmation from the restaurant.','يتطلب الحجز تأكيدًا من المطعم.')}</p>
   <p class="form-error" role="alert" hidden></p>
   <button type="submit" class="btn large send-request" disabled>${t('Simuler ma demande','Simulate request','محاكاة الطلب')}</button>
 </fieldset>`
 const receipt = `<section class="receipt" tabindex="-1" hidden><div class="tick">${icon('bell')}</div>
    ${heading(t('Mode démo','Demo mode','وضع تجريبي'),t('Demande <em>simulée</em>','Request <em>simulated</em>','تمت <em>المحاكاة</em>'))}
    <p>${t('Ceci est un aperçu. Aucune demande n’a été envoyée à l’hôtel et aucune réservation n’a été effectuée.','This is a preview. Nothing was sent to the hotel and no reservation has been made.','هذه معاينة فقط. لم يُرسل الطلب إلى الفندق ولم يتم أي حجز.')}</p>
    <strong dir="ltr" id="receipt-id"></strong>
    <p id="receipt-summary"></p>
    ${link('home',home,'btn')}
 </section>`
 const switcher = tab=>`<div class="booking-tabs"><a ${tab==='room'?'aria-current="page"':''} href="${route('reservation')}">${icon('bed')}${t('Séjour','Stay','الإقامة')}</a><a ${tab==='table'?'aria-current="page"':''} href="${route('table')}">${icon('coffee')}${t('Restaurant','Restaurant','المطعم')}</a></div>`
 const bookingPage = `<div class="request wrap">
   ${switcher('room')}
   <form data-request="room" method="dialog" autocomplete="off">
    <section class="request-heading">
     ${lead(t('Réservation directe · Démo','Direct booking · Demo','حجز مباشر · تجريبي'),t('Votre <em>séjour</em>','Your <em>stay</em>','<em>إقامتك</em>'))}
     ${bookFields()}
    </section>
    <fieldset class="room-selection">
     <legend>${t('Choisissez votre chambre','Choose your room','اختر غرفتك')}</legend>
     ${choices.map(([id,label,bed],i)=>`<label class="select-room">
       <input type="radio" name="category" value="${categories[i]}" ${i?'':'checked'} required>
       <span class="option-photo">${ph(id,'fetchpriority="high"')}</span>
       <span class="choice"><strong>${label}</strong>
        <span>${bed} · 20 m²</span>
        <span>${t('2 adultes maximum','Up to 2 adults','شخصان كحد أقصى')}</span>
        <span class="from-rate"><bdi>${rates[categories[i]]/100} MAD</bdi> / ${t('nuit','night','ليلة')}</span>
       </span>
     </label>`).join('')}
     <p class="terms">${t('Tarifs indicatifs par chambre. Wi-Fi, climatisation et salle de bains privative.','Estimated room rates. Wi-Fi, air conditioning and a private bathroom in each room.','أسعار تقديرية لكل غرفة. واي فاي وتكييف وحمام خاص في كل غرفة.')}</p>
    </fieldset>
    <aside class="bill" aria-live="polite">
      <div class="bill-photo">${[2,5].map((id,i)=>ph(id,i?'hidden':'fetchpriority="high"')).join('')}</div>
      <div class="bill-content">
       <p class="label">${t('Récapitulatif','Stay summary','ملخص الإقامة')}</p>
       <h2 id="bill-type"></h2>
       <p id="duration"></p>
       <p id="bill-party"></p>
       <div class="amount"><span id="bill-calc"></span><bdi id="room-cost"></bdi></div>
       <div class="amount"><span>${t('Taxe de séjour estimée','Estimated city tax','ضريبة الإقامة التقديرية')}<small id="tax-calc"></small></span><bdi id="tax"></bdi></div>
       <div class="amount total"><strong>${estimateTitle}</strong><bdi id="total-cost"></bdi></div>
       <p class="terms">${t('Montant à confirmer par l’hôtel.','Subject to confirmation by the hotel.','المبلغ رهن بتأكيد الفندق.')}</p>
      </div>
    </aside>
    ${contactFields('room')}
   </form>${receipt}
 </div>`
 const tablePage = `<div class="request wrap">
   ${switcher('table')}
   <form data-request="table" method="dialog" autocomplete="off">
    <section class="request-heading">
     ${lead(t('Restaurant · Démo','Restaurant · Demo','المطعم · تجريبي'),t('Votre <em>table</em>','Your <em>table</em>','<em>طاولتك</em>'))}
     <div class="table-fields form-grid">
       <label>${t('Date','Date','التاريخ')}<input name="date" type="date" required></label>
       <label>${t('Heure souhaitée','Preferred time','الوقت المطلوب')}<input name="time" type="time" required></label>
       <label>${t('Convives','Guests','عدد الأشخاص')}<input type="number" inputmode="numeric" name="guests" min="1" max="100" value="2" required></label>
     </div>
    </section>
    <aside class="bill table-bill">
     <div class="bill-photo">${ph(20,'fetchpriority="high"')}</div>
     <div class="bill-content">
      <p class="label">${t('Restaurant','Restaurant','المطعم')}</p>
      <h2>Hôtel D’Europe</h2><p>${avenue}, ${city}</p>
      <p id="table-summary" aria-live="polite"></p>
      <p class="terms">${t('Horaires indiqués en heure locale de Kénitra.','All times are local to Kenitra.','كل الأوقات بتوقيت القنيطرة.')}</p>
     </div>
    </aside>
    ${contactFields('table')}
   </form>${receipt}
 </div>`
 const bookingFaq = `<section class="wrap section layout faq" id="questions">
    <div>${heading(t('Conditions','Terms','الشروط'),t('Bon à <em>savoir</em>','Good to <em>know</em>','قبل <em>الحجز</em>'))}</div>
    <div>${questions(faq.slice(1,6))}</div>
 </section>`

 const pages = {
  home: [home,hero+previewStory+roomPreview+amenityStrip+tasting+local+photoStrip,'facade-diouri',homeDescription],
  hotel: [names[0],hotelCover+story+amenityStrip+hotelDetails+stayStrip,'facade-diouri',t('Retrouvez les stores rouges de l’Hôtel D’Europe sur l’avenue Mohamed Diouri et découvrez les services de la réception.','Find the red awnings on Avenue Mohamed Diouri and discover our hotel services.','اكتشف خدمات الفندق على شارع محمد الديوري في قلب القنيطرة.')],
  chambres: [rooms,roomsCover+reserve+roomList+bookingFaq,'double-jour',t('Comparez les chambres doubles et twin de 20 m² au centre de Kénitra. Photos, lits, équipements et tarifs indicatifs.','Compare double and twin rooms in central Kenitra. Photos, amenities and guide prices.','قارن الغرف المزدوجة والغرف بسريرين في وسط القنيطرة واستعرض صورها.')],
  'chambre-double': [choices[0][1],roomPage(0),'double-jour',choices[0][3]],
  'chambre-twin': [choices[1][1],roomPage(1),'twin',choices[1][3]],
  restaurant: [names[2],diningCover+restaurant+breakfast+table+dishes,'salle-restaurant',t('Petit-déjeuner en terrasse, cuisine marocaine, poisson et bar en soirée. Découvrez la table de l’Hôtel D’Europe à Kénitra.','Explore our terrace, Moroccan cooking, seafood dishes and evening bar in Kenitra.','تعرّف على تراس الفندق والمطبخ المغربي وأطباق البحر والبار في القنيطرة.')],
  kenitra: [t('Découvrir Kénitra','Explore Kenitra','اكتشف القنيطرة'),guide+stayStrip,'mehdia',t('Du Sebou au lac de Sidi Boughaba en passant par la plage et la kasbah de Mehdia, quatre idées de visite depuis l’hôtel.','A guide to the Sebou river, Mehdia beach, the kasbah and Sidi Boughaba.','دليل نهر سبو وشاطئ المهدية والقصبة وبحيرة سيدي بوغابة.')],
  galerie: [names[4],gallery+stayStrip,'facade-diouri',t('Les photos des chambres, de la terrasse, des restaurants et des plats de l’Hôtel D’Europe à Kénitra.','Explore photos of the rooms, terrace, restaurants and food at Hôtel D’Europe Kenitra.','صور الغرف والتراس والمطاعم والأطباق في فندق أوروبا القنيطرة.')],
  contact: [names[5],contactCover+contacts+arrival+faqSection,'',t('Adresse, téléphones, itinéraire depuis la gare et informations pratiques pour votre arrivée à Kénitra.','Phone numbers, directions from the station and information for your arrival in Kenitra.','أرقام الهاتف والمسار من المحطة ومعلومات عملية قبل الوصول إلى القنيطرة.')],
  reservation: [t('Réservation','Reservations','الحجز'),bookingPage+bookingFaq,'',t('Comparez les chambres et estimez le prix de votre séjour pour les dates de votre choix.','Compare rooms and estimate the cost of your stay for your chosen dates.','قارن الغرف واحسب التكلفة التقديرية لإقامتك حسب التواريخ التي تختارها.')],
  table: [bookTable,tablePage,'terrasse-avenue',t('Choisissez une date, une heure et le nombre de convives pour votre table à Kénitra.','Choose a date, time and party size for your table in Kenitra.','اختر يومًا ووقتًا وعدد الضيوف لطاولتك في القنيطرة.')]
 }
 for(const [key,[name,body,cover,desc]] of Object.entries(pages)){
  const path=route(key)
  const title=key==='home'?homeTitle:name+' | '+t('Hôtel D’Europe Kénitra','Hôtel D’Europe Kenitra','فندق أوروبا القنيطرة')
  const active=key.startsWith('chambre-')?'chambres':key==='table'?'restaurant':key
  const nav = keys.map((id,i)=>`<a href="${route(id)}" ${id===active?'aria-current="page" class="active"':''}>${names[i]}</a>`).join('')
  const langLinks = Object.keys(paths).map((code,i)=>`<a href="${route(key,code)}" lang="${code}" hreflang="${code}" ${code===lang?'aria-current="page"':''}>${['Français','English','العربية'][i]}</a>`).join('')
 const output = `<!doctype html>
<html lang="${lang}" dir="${lang==='ar'?'rtl':'ltr'}">
<head>
 <meta charset="utf-8">
 <meta name="viewport" content="width=device-width,initial-scale=1">
 <title>${title}</title>
 <meta name="description" content="${desc}">
 <meta name="theme-color" content="#faf8f3">
 <meta property="og:title" content="${title}">
 <meta property="og:description" content="${desc}">
 <meta property="og:type" content="website">
 <link rel="icon" href="assets/icon.svg">
 ${Object.entries(paths).map(([code,url])=>`<link rel="alternate" hreflang="${code}" href="${route(key,code)}">`).join('\n ')}
 ${cover&&!photos.slice(18).some(p=>p[0]===cover)?`<link rel="preload" as="image" href="assets/${cover}.webp">`:''}
 <link rel="preload" as="font" type="font/woff" crossorigin href="assets/${lang==='ar'?'NotoNaskhArabic':'CormorantGaramond_400Regular'}.woff">
 <link rel="stylesheet" href="style.css">
 <script type="application/ld+json">${JSON.stringify(hotel)}</script>
 <script type="application/json" id="page-data">${JSON.stringify(data)}</script>
 <script type="module" src="main.js"></script>
</head>
<body class="page-${key}${['home','hotel','chambres','restaurant','contact'].includes(key)?' over-photo':''}">
<a class="skip" href="#main">${t('Aller au contenu','Skip to content','انتقل للمحتوى')}</a>
<header tabindex="-1">
 <a href="${route('home')}" class="brand">${logo}</a>
 <nav id="main-nav" aria-label="${t('Navigation principale','Main navigation','القائمة الرئيسية')}"><a class="mobile-home" href="${route('home')}">${home}</a>${nav}</nav>
 <div class="actions">
  <div class="language">
   <button aria-expanded="false" aria-controls="langs" aria-label="${t('Langue','Language','اللغة')}">${icon('globe')}${lang==='ar'?'عربي':lang.toUpperCase()}${icon('down')}</button>
   <div id="langs" hidden>${langLinks}</div>
  </div>
  ${active==='restaurant'?tableLink('btn table-action'):key.startsWith('chambre-')?roomLink(+(key==='chambre-twin')):bookButton}
  <button id="menu-btn" aria-controls="main-nav" aria-expanded="false" aria-label="${t('Menu','Menu','القائمة')}">${icon('menu')}${icon('close')}</button>
 </div>
</header>
<main id="main">
 ${body}
</main>
<footer>
 <div class="wrap footer-top">
  <div><a class="brand" href="${route('home')}">${logo}</a><p>${t('Avenue Mohamed Diouri · Kénitra','Avenue Mohamed Diouri · Kenitra','شارع محمد الديوري · القنيطرة')}</p></div>
  <div class="foot-nav">${nav}</div>
  <div class="foot-contact"><span>${call}</span>${phone()}${phone(1)}${tableLink()}</div>
 </div>
 <div class="wrap footer-bottom"><span>© Hôtel D’Europe · Kénitra</span>
 <a href="${route('contact')}#questions">${t('Questions fréquentes','FAQ','الأسئلة الشائعة')}</a><button data-info>${t('Confidentialité','Privacy','الخصوصية')}</button></div>
</footer>
<button id="to-top" type="button" aria-label="${t('Retour en haut','Back to top','العودة إلى الأعلى')}" hidden>
 <svg viewBox="0 0 44 44" class="scroll-ring" aria-hidden="true"><circle cx="22" cy="22" r="20" pathLength="1"/></svg>${icon('up')}
</button>
${key==='reservation'||key==='home'||key.startsWith('chambre')?`
<dialog id="picker" aria-labelledby="picker-title"><div class="dialog-inner">
 ${dismiss}<h3 id="picker-title"></h3>
 <div id="date-panel">
  <div class="month-bar"><button class="round" id="back" aria-label="${prev}">${icon('prev')}</button><strong id="month" aria-live="polite"></strong><button class="round" id="forward" aria-label="${next}">${icon('next')}</button></div>
  <div id="calendar"></div>
 </div>
 <div id="guest-panel" hidden>
 ${[adults,rooms].map((w,i)=>`<div class="stepper">${w}<button class="round" data-delta="-1" aria-label="${w} −1">${icon('minus')}</button><output></output><button class="round" data-delta="1" aria-label="${w} +1">${icon('plus')}</button></div>`).join('')}
 <p class="small">${t('18 ans et plus. Deux adultes maximum par chambre.','Ages 18 and up. Up to two adults per room.','من سن 18 عامًا. شخصان بالغان كحد أقصى لكل غرفة.')}</p>
 <button class="btn large" data-dismiss>${t('Valider','Done','تأكيد')}</button>
 </div>
</div></dialog>`:``}
<dialog id="viewer" aria-label="${names[4]}">${dismiss}
 <div class="viewer-photo"></div>
 <div class="viewer-caption" dir="ltr"><span aria-live="polite" dir="auto"></span>${navBtns}</div>
</dialog>
<dialog id="info"><div class="dialog-inner">${dismiss}<h3>${t('Confidentialité','Privacy','الخصوصية')}</h3>
 <p>${t('Vos dates, le nombre de voyageurs et le dernier récapitulatif de démonstration restent dans cet onglet. Vos coordonnées ne sont ni enregistrées ni transmises. Les liens de localisation ouvrent Google Maps.','The tab remembers your dates, guest count and latest demo summary. Contact details are never stored or transmitted. Location links open Google Maps.','تُحفظ التواريخ وعدد النزلاء وآخر ملخص تجريبي في علامة التبويب فقط. لا يتم حفظ أو إرسال بيانات الاتصال. تفتح روابط الموقع خرائط Google.')}</p>
</div></dialog>
</body>
</html>`
 writeFileSync('dist/'+path, output.replace(/[ \t]+$/gm,''))
}
}
