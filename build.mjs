// Small static renderer. All languages use the same markup and behaviour.
import { writeFileSync } from 'node:fs'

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
 ['paella',2,'Paella aux fruits de mer','Seafood paella','بايلا بفواكه البحر'],
 ['poisson',2,'Poisson grillé et légumes','Grilled fish and vegetables','سمك مشوي وخضر'],
 ['bar',2,'Le bar en soirée','The bar in the evening','البار مساءً'],
 ['twin-jour',1,'La chambre Twin de jour','Twin room in daylight','غرفة بسريرين نهارًا'],
 ['bureau',1,'Le coin bureau','Desk by the window','ركن المكتب'],
 ['double-rouge',1,'Une chambre double','Another double room','غرفة مزدوجة أخرى'],
 ['fruits',2,'Assiette de fruits frais','Fresh fruit plate','طبق فواكه طازجة'],
 ['pates',2,'Pâtes aux coquillages','Pasta with shellfish','معكرونة بالمحار'],
 ['riz',2,'Riz, crevettes et coquillages','Rice, prawns and shellfish','أرز مع القمرون والمحار']
]
const icons = {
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
const logo = `<img class="logo" src="assets/hotel-deurope.png" width="2172" height="724" alt="Hôtel d’Europe">`
const phone = (suffix=0) => `<a dir="ltr" href="tel:+21253737145${suffix}">05 37 37 14 5${suffix}</a>`
const bookingURL = 'https://www.booking.com/hotel/ma/d-europe-centre-ville'
const map = q => 'https://www.google.com/maps/search/?api=1&amp;query='+encodeURIComponent(q)
const directions = map('Hôtel d’Europe Centre Ville, Avenue Mohamed Diouri, Kénitra, Maroc')
const external = 'target="_blank" rel="noopener noreferrer"'
for (const lang of Object.keys(paths)) {
 const l = ['fr','en','ar'].indexOf(lang)
 const t = (...texts) => texts[l]
 const ph = (id,extra='') => `<img src="assets/${photos[id][0]}.webp" alt="${photos[id][l+2]}" class="${photos[id][1]===1?'room-photo':''}" ${extra||'loading="lazy"'}>`
 const openPhoto = (id,group='all')=>`<button class="photo" data-photo="${id}" data-group="${group}">${ph(id)}<span>${icon('zoom')}</span></button>`
 const close = t('Fermer','Close','إغلاق')
 const dismiss = `<button type="button" class="round dismiss" aria-label="${close}" data-dismiss>${icon('close')}</button>`
 const call = t('Appeler la réception','Call reception','الاتصال بالاستقبال')
 const book = t('Réserver','Book now','احجز الآن')
 const seeRates = t('Voir les disponibilités','Check availability','عرض التوافر')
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
 const homeTitle = t('Hôtel d’Europe à Kénitra | Chambres et restaurant au centre-ville','Hôtel d’Europe Kenitra | Rooms and restaurant in the city centre','فندق أوروبا القنيطرة | غرف ومطعم في وسط المدينة')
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
  [t('Comment réserver une chambre ?','How can I book a room?','كيف أحجز غرفة؟'),t('Appelez la réception ou choisissez vos dates sur ce site, puis terminez votre réservation sur Booking.com. Pour une literie précise, contactez-nous avant de réserver.','Call reception or select your dates here and finish booking on Booking.com. For a specific bed arrangement please call us before booking.','اتصل بالاستقبال أو اختر تواريخك هنا وأكمل الحجز على Booking.com. إذا كنت تفضّل نوع سرير محدّدًا، فاتصل بنا قبل الحجز.')],
  [t('Quel est le tarif pour deux personnes ?','What is the rate for two guests?','ما هو سعر الإقامة لشخصين؟'),t('Comptez environ 554 à 629 MAD par nuit pour deux adultes, à titre indicatif. Les tarifs, taxes, conditions d’annulation et prestations incluses varient selon la date et l’offre choisie.','A guide price is 554–629 MAD per night for two adults. Rates, taxes, cancellation terms and inclusions vary by date and plan.','تتراوح الأسعار التقريبية بين 554 و629 درهمًا لليلة لشخصين بالغين. تختلف الأسعار والضرائب وشروط الإلغاء والخدمات المشمولة بحسب التواريخ والعرض.')],
  [t('Le petit-déjeuner est-il inclus ?','Is breakfast included?','هل الفطور مشمول؟'),t('Le petit-déjeuner est servi à la carte. Certains tarifs l’incluent. Vérifiez la formule au moment de réserver.','Breakfast is served à la carte. Some rates include it, so please check your booking details.','نقدّم الفطور حسب الطلب، وتشمله بعض العروض. تحقّق من تفاصيل عرضك عند الحجز.')],
  [t('À quelle heure faut-il libérer la chambre ?','What time is check-out?','متى يجب إخلاء الغرفة؟'),t('Le départ se fait avant midi. Pour une arrivée tardive ou matinale, prévenez la réception, ouverte 24h/24.','Check out by noon. Contact our 24-hour reception about an early or late arrival.','يجب إخلاء الغرفة بحلول الظهر. أخبر فريق الاستقبال المتاح على مدار الساعة إذا كنت ستصل مبكرًا أو متأخرًا.')],
  [t('L’hôtel accueille-t-il les enfants ?','Can children stay at the hotel?','هل يمكن للأطفال الإقامة في الفندق؟'),t('Les séjours sont réservés aux adultes de 18 ans et plus. Il n’y a pas de lit d’appoint.','Stays are for guests aged 18 and over. Extra beds are unavailable.','الإقامة مخصّصة للبالغين من سن 18 عامًا. لا تتوفر أسرّة إضافية.')],
  [t('Y a-t-il de la musique le soir ?','Is there music in the evening?','هل توجد موسيقى في المساء؟'),t('Le bar est animé en soirée et la musique peut s’entendre dans certaines chambres. Si vous avez le sommeil léger, demandez à la réception une chambre plus éloignée du bar, selon disponibilité.','The bar is lively in the evening and music can carry to some rooms. Light sleeper? Ask reception about a room farther from the bar, subject to availability.','قد يصل صوت الموسيقى من البار إلى بعض الغرف مساءً. إذا كان نومك خفيفًا، اطلب من الاستقبال غرفة أبعد عن البار حسب التوافر.')],
  [t('Où peut-on stationner ?','Where can I park?','أين يمكنني ركن السيارة؟'),t('Un stationnement gratuit est proposé à proximité. Appelez la réception à votre arrivée pour connaître les places disponibles.','Free parking is available nearby. Call reception when you arrive for help finding a space.','يمكن ركن السيارة مجانًا في محيط الفندق. اتصل بالاستقبال عند الوصول للاستفسار عن الأماكن المتاحة.')]
 ]
 const questions = items=>items.map(([q,a,link],i)=>`<details ${link&&i===0?'open':''} name="${link?'tour':'faq'}"><summary>${q}${icon('plus')}</summary><div><p>${a}</p>${link?`<a class="text-link" href="${link}" ${external}>${icon('pin')}${mapText}</a>`:''}</div></details>`).join('')
 const data = {photos: photos.map(([file,category,...alt])=>({file,category,alt:alt[l]})),fields,adults,rooms,prev,next,locale:t('fr-FR','en-GB','ar-MA'),pause:t('Mettre en pause','Pause slideshow','إيقاف مؤقت'),play:t('Relancer le diaporama','Play slideshow','عرض تلقائي'),days:t(['Lu','Ma','Me','Je','Ve','Sa','Di'],['Mo','Tu','We','Th','Fr','Sa','Su'],['ن','ث','ر','خ','ج','س','ح'])}
 const note = t('La réservation se finalise sur Booking.com.','Complete your reservation on Booking.com.','أكمل حجزك على Booking.com.')
 const hotel = { '@context':'https://schema.org','@type':'Hotel',name:'Hôtel d’Europe Centre Ville',address:{'@type':'PostalAddress',streetAddress:'Avenue Mohamed Diouri',addressLocality:'Kénitra',postalCode:'14000',addressCountry:'MA'},telephone:['+212537371450','+212537371451'],starRating:{'@type':'Rating',ratingValue:2},availableLanguage:['fr','en','ar'],checkOutTime:'12:00'}

 const reserve = `<div class="booking" id="reservation">
   ${bookFields()}
   ${link('reservation',seeRates,'btn large')}
 </div>`
 const amenityStrip = ` <ul class="wrap amenities">${amenities.map(([key,item])=>`<li>${icon(key)}${item}</li>`).join('')}</ul>`
 const hero = ` <div class="intro">
  <section class="hero">
   <div class="copy">
    <div class="location"><span>${icon('star')}${icon('star')}</span>${t('Kénitra, Maroc','Kenitra, Morocco','القنيطرة، المغرب')}</div>
    <h1>${t('Hôtel','Hôtel','فندق')} <em>${t('d’Europe','d’Europe','أوروبا')}</em></h1>
    <p>${t('Une adresse au cœur de Kénitra, à quelques pas de la gare et des rives du Sebou.','Stay in the heart of Kenitra, a short walk from the station and the banks of the Sebou.','في قلب القنيطرة، على بُعد خطوات من محطة القطار وضفاف نهر سبو.')}</p>
    <a class="text-link" href="${route('chambres')}">${t('Découvrir les chambres','Explore our rooms','اكتشف الغرف')}</a>
   </div>
   <div class="show" aria-label="${t('Photos de l’hôtel','Hotel photos','صور الفندق')}">
    ${[0,1,2,8].map((id,i)=>`<div class="slide ${i?'':'active'}" aria-hidden="${!!i}">${ph(id,i?'fetchpriority="low"':'fetchpriority="high"')}</div>`).join('')}
    <div class="slide-foot" dir="ltr">
      <div class="progress"><span id="current">01</span><div><i></i></div>04</div>
      <button class="toggle" aria-label="${data.pause}">${icon('pause')}${icon('play')}</button>
      ${navBtns}
    </div>
   </div>
  </section>
 ${reserve}
 </div>`
 const story = ` <section class="wrap section story layout" id="hotel">
  <div class="story-art reveal">${openPhoto(7)}${openPhoto(3)}</div>
  <div class="reveal">
   ${lead(names[0],t('Sur l’avenue <em>Mohamed Diouri</em>','On <em>Avenue Mohamed Diouri</em>','على <em>شارع محمد الديوري</em>'))}
   <p>${t('Les stores rouges de la terrasse, les lettres de l’enseigne, les balcons qui donnent sur l’avenue… C’est ici, en plein centre de Kénitra, que vous trouverez l’Hôtel d’Europe.','Look for the red awnings over the terrace, the lettering above the door and the balconies facing the avenue. This is Hôtel d’Europe, right in the centre of Kenitra.','ستتعرّف على فندق أوروبا في وسط القنيطرة من المظلّات الحمراء فوق التراس، وحروف اللافتة عند المدخل والشرفات المطلّة على الشارع.')}</p>
   <p>${t('Le nom de l’hôtel figure déjà sur d’anciennes cartes postales de la ville. Aujourd’hui, la réception vous accueille de jour comme de nuit, en français, en arabe et en anglais.','The hotel’s name appears on vintage postcards of Kenitra. Today, the reception team welcomes you around the clock in French, Arabic and English.','يظهر اسم الفندق على بطاقات بريدية قديمة للمدينة. واليوم نستقبلك على مدار الساعة بالعربية والفرنسية والإنجليزية.')}</p>
   <a class="text-link" href="${route('contact')}">${icon('pin')}${t('Comment venir','Getting here','كيفية الوصول')}</a>
  </div>
 </section>`
 const roomList = ` <section class="section wrap" id="chambres">
  <div class="section-title reveal">
   ${lead(t('Séjourner','Stay','الإقامة'),t('Nos <em>chambres</em>','Our <em>rooms</em>','<em>غرفنا</em>'))}
  </div>
  <div class="room-grid">
  ${choices.map(([id,label,bed,copy],i)=>`<article class="reveal">
   ${openPhoto(id,i?'twin':'double')}
   <h3>${label}</h3>
   <ul class="spec"><li>${icon('area')}${t('20 m²','20 m²','20 م²')}</li><li>${icon('people')}${t('2 adultes','2 adults','شخصان')}</li><li>${icon('bed')}${bed}</li></ul>
   <p>${copy}</p>
   <div class="links">
    <a class="text-link" href="${route(i?'chambre-twin':'chambre-double')}">${t('Voir la chambre','View room','تفاصيل الغرفة')}</a>
    ${link('reservation',book)}
   </div>
  </article>`).join('')}
  </div>
 </section>`
 const restaurant = ` <section class="dining" id="restaurant">
  <div class="wrap section layout">
   <div class="reveal">
    ${lead(names[2],t('À la <em>table</em> de l’hôtel','At the <em>hotel table</em>','على <em>مائدة الفندق</em>'))}
    <p>${t('Le matin, prenez le temps d’un petit-déjeuner à la carte sur la terrasse. À midi et le soir, retrouvez la cuisine marocaine et les saveurs de l’Atlantique dans nos deux restaurants.','Start the morning with an à la carte breakfast on the terrace. At lunch and dinner, explore Moroccan cooking and flavours from the Atlantic in our two restaurants.','ابدأ صباحك بفطور حسب الطلب على التراس. وفي الغداء والعشاء، اكتشف المطبخ المغربي ونكهات المحيط الأطلسي في مطعمَي الفندق.')}</p>
    <p>${t('Au fil de la journée, l’ambiance change. Quand la musique commence au bar, la soirée se prolonge autour d’un verre.','The atmosphere changes as the day goes on. Once the music starts at the bar, stay a little longer over a drink.','تتغيّر الأجواء مع حلول المساء. ومع بدء الموسيقى في البار، يمكنك الاستمتاع بمشروب في أجواء حيوية.')}</p>
    <div class="links"><a class="btn" href="tel:+212537371450">${icon('phone')}${t('Réserver une table','Call to book a table','حجز طاولة')}</a>
    <button class="text-link" data-photo="9" data-group="dishes">${t('Nos assiettes','Our dishes','أطباقنا')}</button></div>
   </div>
   <div class="food-art reveal">${openPhoto(1,'dining')}${openPhoto(9,'dishes')}</div>
  </div>
 </section>`
 const gallery = ` <section class="gallery section" id="galerie">
  <div class="wrap">
   <div class="section-title">${lead(names[4],t('L’hôtel <em>en images</em>','A closer <em>look</em>','الفندق <em>بالصور</em>'))}</div>
   <div class="filters">${[t('Tout','All','الكل'),names[0],names[1],names[2]].map((label,i)=>`<button aria-pressed="${!i}" data-filter="${i-1}">${label}</button>`).join('')}</div>
   <div class="grid" id="photos">${[3,4,6,8,5,1,7,0,11,9,13,15,14,10,2,16,12,17].map(i=>openPhoto(i,'gallery')).join('')}</div>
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
    ${lead(t('Contact & accès','Contact & directions','الاتصال والوصول'),t('Nous <em>rejoindre</em>','Getting <em>here</em>','كيفية <em>الوصول</em>'))}
    <address>${t('Avenue Mohamed Diouri, centre-ville<br>14000 Kénitra, Maroc','Avenue Mohamed Diouri, city centre<br>14000 Kenitra, Morocco','شارع محمد الديوري، وسط المدينة<br>القنيطرة 14000، المغرب')}</address>
    <a class="text-link" href="${directions}" ${external}>${icon('pin')}${mapText}</a>
   </div>
   <div class="travel">
    <p>${icon('train')}${t('Gare de Kénitra','Kenitra train station','محطة القنيطرة')}<span>${t('≈ 11 min à pied','≈ 11 min on foot','نحو 11 دقيقة مشيًا')}</span></p>
    <p>${icon('plane')}${t('Aéroport Rabat-Salé','Rabat–Salé airport','مطار الرباط سلا')}<span>${t('≈ 35 min en voiture','≈ 35 min by car','نحو 35 دقيقة بالسيارة')}</span></p>
    <p>${icon('phone')}${phone()}<span>${phone(1)}</span></p>
    <div class="links">${bookButton}<a class="text-link" href="tel:+212537371450">${call}</a></div>
   </div>
  </div>
 </section>`

 const guideArt = `<img src="assets/mehdia.webp" alt="${t('Illustration de la côte de Mehdia au coucher du soleil','Illustration of the Mehdia coast at sunset','رسم لساحل المهدية عند الغروب')}" width="1024" height="1280">`
 const previewStory = `<section class="wrap section story layout">
   <div class="story-art reveal">${openPhoto(7)}${openPhoto(3)}</div>
   <div class="reveal">
    ${heading(names[0],t('Sous les stores <em>rouges</em>','Under the <em>red awnings</em>','تحت المظلّات <em>الحمراء</em>'))}
    <p>${t('Sur l’avenue Mohamed Diouri, le café du matin se prend en terrasse. À l’étage, derrière les balcons rouges et blancs, les chambres s’ouvrent sur la ville.','On Avenue Mohamed Diouri, mornings start with coffee on the terrace. Upstairs, behind the red and white balconies, our rooms look out over the city.','على شارع محمد الديوري، يبدأ الصباح بفنجان قهوة على التراس. وفي الطابق العلوي، تطلّ الغرف من خلف الشرفات الحمراء والبيضاء على المدينة.')}</p>
    ${link('hotel',t('Découvrir l’hôtel','Discover the hotel','اكتشف الفندق'))}
   </div>
 </section>`
 const highlights = `<section class="wrap section features">
   ${[ ['chambres',2,names[1]],['restaurant',1,names[2]],['kenitra',null,t('Explorer Kénitra','Explore Kenitra','اكتشف القنيطرة')] ].map(([id,p,name])=>`<a href="${route(id)}" class="chapter reveal"><div>${p==null?guideArt:ph(p)}</div><h2>${name}</h2></a>`).join('')}
 </section>`
 const stayStrip = `<section class="endnote"><div class="wrap">
  <h2>${t('Votre séjour <em>à Kénitra</em>','Your stay <em>in Kenitra</em>','إقامتك <em>بالقنيطرة</em>')}</h2>
  <div class="links">${bookButton}<a class="text-link" href="tel:+212537371450">${icon('phone')}${call}</a></div>
 </div></section>`
 const hotelDetails = `<section class="layout wrap section hotel-details">
    <div class="reveal">
     ${heading(t('À votre rythme','Your schedule','حسب توقيتك'),t('De la gare à <em>la terrasse</em>','From the station <em>to the terrace</em>','من المحطة <em>إلى التراس</em>'))}
     <p>${t('La gare de Kénitra est à environ onze minutes à pied. Si vous arrivez avant que votre chambre soit prête, confiez vos bagages à la réception et profitez de la terrasse.','Kenitra station is about eleven minutes away on foot. If you arrive before your room is ready, leave your bags at reception and settle in on the terrace.','تبعد محطة القنيطرة حوالي إحدى عشرة دقيقة مشيًا. إذا وصلت قبل تجهيز غرفتك، اترك أمتعتك عند الاستقبال واستمتع بالجلوس في التراس.')}</p>
     <p>${t('Un ascenseur dessert les étages. Le jour du départ, libérez votre chambre avant midi. Pour un départ tôt le matin, notre équipe est présente toute la nuit.','A lift serves the upper floors. Check out by noon on departure day. If you have an early train, our team is on duty through the night.','يوجد مصعد للطوابق العليا. نرجو إخلاء الغرفة بحلول الظهر يوم المغادرة، وفريقنا متاح طوال الليل لمن لديه قطار في الصباح الباكر.')}</p>
     <div class="links">${link('chambres',names[1])}${link('galerie',names[4])}</div>
    </div>
    ${openPhoto(1,'dining')}
 </section>`
 const roomPage = i=>{
  const [photo,label,bed,copy]=choices[i]
  const group=i?'twin':'double'
  const groupIds=i?[0,12,13]:[4,14]
  const title = i?t('Chambre <em>twin</em>','Twin <em>room</em>','غرفة <em>بسريرين</em>'):t('Chambre <em>double</em>','Double <em>room</em>','غرفة <em>مزدوجة</em>')
  return `<section class="suite">
   <div class="suite-photo">${openPhoto(photo,group)}</div>
   <div class="suite-copy">
    ${lead(link('chambres',names[1],'back-link'),title)}
    <ul class="spec"><li>${icon('area')}${t('20 m²','20 m²','20 م²')}</li><li>${icon('people')}${t('2 adultes','2 adults','شخصان')}</li><li>${icon('bed')}${bed}</li></ul>
    <p>${copy}</p>
    <p>${t('Wi-Fi gratuit, climatisation, télévision à écran plat, linge de toilette et articles de toilette.','Free Wi-Fi, air conditioning, flat-screen TV, towels and toiletries.','واي فاي مجاني، مكيّف هواء، تلفاز بشاشة مسطّحة، مناشف ومستلزمات الاستحمام.')}</p>
    <div class="links">${bookButton}<button class="text-link" data-photo="${photo}" data-group="${group}">${t('Voir les photos','See photos','عرض الصور')}</button></div>
   </div>
  </section>
  <section class="section wrap room-album">
    <div class="mini-heading">${heading(t('Détails','Details','التفاصيل'),t('Dans <em>la chambre</em>','Inside <em>the room</em>','داخل <em>الغرفة</em>'))}
    <p>${t('La décoration varie d’une chambre à l’autre. Pour confirmer le type de lit et la disponibilité d’un balcon, appelez la réception.','Décor varies by room. Call reception to confirm the bed arrangement and balcony availability.','يختلف الديكور حسب الغرفة. لتأكيد نوع السرير وتوافر الشرفة، اتصل بالاستقبال.')}</p></div>
    <div class="album">${groupIds.map(id=>openPhoto(id,group)).join('')}</div>
    <div class="next-room">${link(i?'chambre-double':'chambre-twin',t('Découvrir aussi · ','Also explore · ','اكتشف أيضًا · ')+choices[1-i][1])}</div>
  </section>`
 }
 const dishes = `<section class="section wrap cuisine">
   <div class="mini-heading">${heading(t('En cuisine','In the kitchen','من المطبخ'),t('Saveurs de <em>l’Atlantique</em>','Flavours of <em>the Atlantic</em>','نكهات <em>الأطلسي</em>'))}
   <p>${t('Du poisson grillé, une paella à partager ou des pâtes aux coquillages… Voici quelques assiettes de la maison. Appelez-nous pour connaître les plats du jour.','From grilled fish to seafood paella and pasta with shellfish, these are some of the dishes our kitchen has prepared. Call for today’s selection.','من السمك المشوي إلى البايلا والمعكرونة بالمحار، هذه بعض أطباق مطبخنا. اتصل بنا لمعرفة أطباق اليوم.')}</p></div>
   <div class="dish-list">${[10,9,16,15].map(i=>`<figure class="reveal">${openPhoto(i,'dishes')}<figcaption>${photos[i][l+2]}</figcaption></figure>`).join('')}</div>
  </section>
  <section class="evening"><div class="wrap section layout">
   <div>${openPhoto(11,'dining')}</div>
   <div>${heading(t('Après dîner','After dinner','بعد العشاء'),t('Le bar, <em>le soir</em>','An evening <em>at the bar</em>','أمسية <em>في البار</em>'))}
   <p>${t('À l’heure de l’apéritif, retrouvez-vous au comptoir. La musique accompagne la soirée et peut s’entendre dans certaines chambres. Pour les horaires du soir, appelez la réception.','Meet at the bar for an aperitif. Music plays into the evening and may be audible in some rooms. Call reception for opening hours.','يمكنك الاستمتاع بمشروب على وقع الموسيقى في المساء. قد يصل الصوت إلى بعض الغرف. اتصل بالاستقبال لمعرفة مواعيد العمل.')}</p>
   <div class="links">${phone()}<button class="text-link" data-photo="6" data-group="dining">${t('Voir la salle','View the dining room','قاعة المطعم')}</button></div></div>
  </div></section>`
 const guide = `<section class="wrap section layout journal">
   <figure>${guideArt}<figcaption>${t('La côte de Mehdia · Illustration','Mehdia coast · Illustration','ساحل المهدية · رسم فني')}</figcaption></figure>
   <div>
    ${lead(t('Carnet de voyage','Local guide','دليل المدينة'),t('Une journée à <em>Kénitra</em>','A day in <em>Kenitra</em>','يوم في <em>القنيطرة</em>'))}
    <p>${t('De la ville à l’océan, composez votre itinéraire à partir de quatre escales au départ de l’hôtel.','From the city to the ocean, plan your day around four stops within reach of the hotel.','من المدينة إلى المحيط، رتّب يومك حول أربع محطات انطلاقًا من الفندق.')}</p>
    <div class="guide">${questions(stops.map(([query,q,a])=>[q,a,map(query)]))}</div>
   </div>
  </section>`
 const bookingPage = `<div class="book-page">
   <section class="stay-details">
     ${lead(t('Réservation','Reservations','الحجز'),stay)}
     ${bookFields(true)}
     <p id="duration" class="small" aria-live="polite"></p>
     <a class="btn large" id="availability" href="${bookingURL}.${lang==='en'?'en-gb':lang}.html#availability" ${external}>${seeRates}</a>
     <p class="small">${note}</p>
     <p class="direct">${t('Réservation par téléphone','Book by phone','الحجز عبر الهاتف')}</p>
     <div class="phone-row">${icon('phone')}${phone()}${phone(1)}</div>
   </section>
   <div class="booking-image">${ph(4,'fetchpriority="high"')}</div>
 </div>`
 const bookingFaq = `<section class="wrap section layout faq" id="questions">
    <div>${heading(t('Conditions','Terms','الشروط'),t('Bon à <em>savoir</em>','Good to <em>know</em>','قبل <em>الحجز</em>'))}</div>
    <div>${questions(faq.slice(1,6))}</div>
 </section>`

 const pages = {
  home: [home,hero+previewStory+amenityStrip+highlights,'twin-soir',homeDescription],
  hotel: [names[0],story+amenityStrip+hotelDetails+stayStrip,'facade',t('Retrouvez les stores rouges de l’Hôtel d’Europe sur l’avenue Mohamed Diouri et découvrez les services de la réception.','Find the red awnings on Avenue Mohamed Diouri and discover our hotel services.','اكتشف خدمات الفندق على شارع محمد الديوري في قلب القنيطرة.')],
  chambres: [rooms,roomList+reserve+bookingFaq,'double-jour',t('Comparez les chambres doubles et twin de 20 m² au centre de Kénitra. Photos, lits, équipements et tarifs indicatifs.','Compare double and twin rooms in central Kenitra. Photos, amenities and guide prices.','قارن الغرف المزدوجة والغرف بسريرين في وسط القنيطرة واستعرض صورها.')],
  'chambre-double': [choices[0][1],roomPage(0),'double-jour',choices[0][3]],
  'chambre-twin': [choices[1][1],roomPage(1),'twin',choices[1][3]],
  restaurant: [names[2],restaurant+dishes,'terrasse',t('Petit-déjeuner en terrasse, cuisine marocaine, poisson, paella et bar en soirée. Découvrez la table de l’Hôtel d’Europe à Kénitra.','Explore our terrace, Moroccan cooking, seafood dishes and evening bar in Kenitra.','تعرّف على تراس الفندق والمطبخ المغربي وأطباق البحر والبار في القنيطرة.')],
  kenitra: [t('Découvrir Kénitra','Explore Kenitra','اكتشف القنيطرة'),guide+stayStrip,'mehdia',t('Du Sebou au lac de Sidi Boughaba en passant par la plage et la kasbah de Mehdia, quatre idées de visite depuis l’hôtel.','A guide to the Sebou river, Mehdia beach, the kasbah and Sidi Boughaba.','دليل نهر سبو وشاطئ المهدية والقصبة وبحيرة سيدي بوغابة.')],
  galerie: [names[4],gallery+stayStrip,'enseigne',t('Les photos des chambres, de la terrasse, des restaurants et des plats de l’Hôtel d’Europe à Kénitra.','Explore photos of the rooms, terrace, restaurants and food at Hôtel d’Europe Kenitra.','صور الغرف والتراس والمطاعم والأطباق في فندق أوروبا القنيطرة.')],
  contact: [names[5],contacts+faqSection,'',t('Adresse, téléphones, itinéraire depuis la gare et informations pratiques pour votre arrivée à Kénitra.','Phone numbers, directions from the station and information for your arrival in Kenitra.','أرقام الهاتف والمسار من المحطة ومعلومات عملية قبل الوصول إلى القنيطرة.')],
  reservation: [t('Réservation','Reservations','الحجز'),bookingPage+bookingFaq,'double-soir',t('Préparez votre séjour à Kénitra. Vérifiez les disponibilités sur Booking.com ou appelez la réception.','Plan your stay in Kenitra. Check availability on Booking.com or call reception.','اختر تواريخ إقامتك وتحقّق من التوفر على Booking.com أو اتصل بالاستقبال.')]
 }
 for(const [key,[name,body,cover,desc]] of Object.entries(pages)){
  const path=route(key)
  const title=key==='home'?homeTitle:name+' | '+t('Hôtel d’Europe Kénitra','Hôtel d’Europe Kenitra','فندق أوروبا القنيطرة')
  const active=key.startsWith('chambre-')?'chambres':key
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
 ${cover?`<link rel="preload" as="image" href="assets/${cover}.webp">`:''}
 <link rel="preload" as="font" type="font/woff" crossorigin href="assets/${lang==='ar'?'NotoNaskhArabic':'CormorantGaramond_400Regular'}.woff">
 <link rel="stylesheet" href="style.css">
 <script type="application/ld+json">${JSON.stringify(hotel)}</script>
 <script type="application/json" id="page-data">${JSON.stringify(data)}</script>
 <script src="main.js" defer></script>
</head>
<body class="page-${key}">
<a class="skip" href="#main">${t('Aller au contenu','Skip to content','انتقل للمحتوى')}</a>
<header>
 <a href="${route('home')}" class="brand">${logo}</a>
 <nav id="main-nav" aria-label="${t('Navigation principale','Main navigation','القائمة الرئيسية')}"><a class="mobile-home" href="${route('home')}">${home}</a>${nav}</nav>
 <div class="actions">
  <div class="language">
   <button aria-expanded="false" aria-controls="langs" aria-label="${t('Langue','Language','اللغة')}">${icon('globe')}${lang==='ar'?'عربي':lang.toUpperCase()}${icon('down')}</button>
   <div id="langs" hidden>${langLinks}</div>
  </div>
  ${bookButton}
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
  <div class="foot-contact"><span>${call}</span>${phone()}${phone(1)}</div>
 </div>
 <div class="wrap footer-bottom"><span>© Hôtel d’Europe · Kénitra</span>
 <a href="${route('contact')}#questions">${t('Questions fréquentes','FAQ','الأسئلة الشائعة')}</a><button data-info>${t('Confidentialité','Privacy','الخصوصية')}</button></div>
</footer>
${key==='reservation'||key==='home'||key==='chambres'?`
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
 <p>${t('Vos dates et le nombre de voyageurs restent en mémoire dans cet onglet. Lorsque vous ouvrez les disponibilités, ces informations sont transmises à Booking.com. Les liens de localisation ouvrent Google Maps. Les règles de confidentialité de ces services s’appliquent sur leurs sites.','Dates and guest counts are held in this tab. Opening availability passes them to Booking.com. Location links open Google Maps. Each service applies its own privacy policy on its website.','تُحفظ التواريخ وأعداد النزلاء في هذه الصفحة مؤقتًا وتُرسل إلى Booking.com عند عرض التوافر. تفتح روابط المواقع خرائط Google. تنطبق سياسات الخصوصية لكل خدمة على موقعها.')}</p>
</div></dialog>
</body>
</html>`
 writeFileSync('dist/'+path, output)
}
}
