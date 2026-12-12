
const BASE="";
const IMGSRC=u=>String(u||"");
document.addEventListener("error",e=>{const t=e.target;if(t&&t.tagName==="IMG"&&!t.dataset.fb){t.dataset.fb="1";const s=t.getAttribute("src")||"";if(s.startsWith("/"))t.src=SF_API+s}},true);
(()=>{const f=window.fetch.bind(window);window.fetch=(u,o)=>{o=o||{};if(o.signal)return f(u,o);const c=new AbortController(),t=setTimeout(()=>c.abort(),45000);return f(u,{...o,signal:c.signal}).catch(e=>{if(e&&e.name==="AbortError")throw new Error("Server javob bermadi (uyg‘onayotgan bo‘lishi mumkin). Qayta urinib ko‘ring.");throw e}).finally(()=>clearTimeout(t))}})();

let S;try{S=JSON.parse(document.getElementById("data").textContent)}catch(e){S={}}
S.items=S.items||[];S.tg=S.tg||"";S.addr=S.addr||"Chorsu bozori, Beruniy koʻchasi, Shayxontohur tumani, Toshkent";S.hours=S.hours||"09:00–20:00";

// Telegram Mini App bootstrap
const tgApp = window.Telegram && window.Telegram.WebApp ? window.Telegram.WebApp : null;
if (tgApp) { try { tgApp.ready(); tgApp.expand(); tgApp.setHeaderColor('#F8F2EA'); tgApp.setBackgroundColor('#F8F2EA'); if (typeof tgApp.setBottomBarColor === 'function') tgApp.setBottomBarColor('#F8F2EA'); } catch(e) {} }

let cart={};try{cart=JSON.parse(localStorage.getItem("sf_cart")||"{}")}catch(e){};
let admin=false,canEdit=false,view="",F={},sel=-1,flt="",flash=-1,tab="home",ft=0,qs="",sr=false,fav={};try{fav=JSON.parse(localStorage.getItem("sf_fav")||"{}")}catch(e){}
function persistCart(){try{localStorage.setItem("sf_cart",JSON.stringify(cart))}catch(e){}}
for(const k of Object.keys(cart)){if(!S.items[+k]||!Number.isInteger(cart[k])||cart[k]<1)delete cart[k]}
const $=s=>document.querySelector(s);
const fmt=n=>Number(n||0).toLocaleString("ru-RU")+" soʻm";
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const total=()=>Object.keys(cart).reduce((a,i)=>a+S.items[i].price*cart[i],0);
function toast(m){const t=$("#t");t.textContent=m;t.style.display="block";setTimeout(()=>t.style.display="none",2800)}
const CATS=["Gulli","Orxideya","Bargli","Palma","Sukkulent"];let sfDeliveryFees={standard:20000,express:30000,bts:43750},sfDeliveryLabels={standard:"Standard",express:"Tezkor",bts:"BTS pochta"};
const IMG=x=>x.img?'<img src="'+esc(IMGSRC(x.img))+'" alt="'+esc(x.name)+'" loading="lazy" decoding="async">':'<div class="ph">🌿</div>';
const P={search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',bag:'<path d="M6 8h12l-1 12H7z"/><path d="M9 8a3 3 0 0 1 6 0"/>',pin:'<path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',heart:'<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',check:'<path d="m5 12.5 4.5 4.5L19 7.5"/>',leaf:'<path d="M5 19c0-8 5-13 14-14 0 9-5 14-13 14z"/><path d="M5 19c3-5 6-7 9-8"/>',home:'<path d="M4 11l8-7 8 7v9H4z"/>',cart:'<path d="M3 4h2l2.2 11.2a2 2 0 0 0 2 1.6h8.9a2 2 0 0 0 1.9-1.4L22 8H6"/><circle cx="10" cy="21" r="1"/><circle cx="18" cy="21" r="1"/>',plus:'<path d="M12 5v14M5 12h14"/>'};
const ic=n=>'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+P[n]+'</svg>';
function card(x,i,n){const q=cart[i]||0,ok=x.price&&!x.out&&!canEdit,dn=flash===i;
 return '<article class="card'+(x.out?' out':'')+'" data-a="open" data-i="'+i+'" style="animation-delay:'+Math.min(n*.05,.4)+'s"><div class="im">'+IMG(x)+(x.out?'<i class="tag">Tugagan</i>':'')+(canEdit?'<span class="ed2">✎</span>':'<button class="hr'+(fav[i]?' on':'')+'" data-a="h" data-i="'+i+'" aria-label="Sevimli">'+ic('heart')+'</button>')+'</div><div class="in"><h3>'+esc(x.name||'Yangi gul')+'</h3><small>'+esc(x.cat||'')+'</small><div class="ft"><span class="pr">'+(x.price?fmt(x.price):'<span class="mu">Narxi tez orada</span>')+'</span>'+(ok?'<button class="add'+(dn?' done':'')+'" data-a="p" data-i="'+i+'" aria-label="Savatga">'+(dn?ic('check'):q?q:ic('plus'))+'</button>':'')+'</div></div></article>'}
function vis(){const k=qs.toLowerCase();return S.items.map((x,i)=>[x,i]).filter(a=>(canEdit||a[0].name)&&(!flt||(flt==="♥"?fav[a[1]]:a[0].cat===flt))&&(!k||(a[0].name||"").toLowerCase().includes(k)))}
function gridH(){const L=vis();return L.length?'<div class="grid">'+L.map((a,n)=>card(a[0],a[1],n)).join("")+'</div>':'<p class="empty">Hech narsa topilmadi</p>'}
function go(t){if(t==="top")scrollTo({top:0,behavior:"smooth"});else{const e=t==="info"?$(".info"):$("#cat");if(e)e.scrollIntoView({behavior:"smooth",block:"start"})}}
const act=()=>view==="co"?"cart":flt==="♥"?"fav":tab,on=k=>act()===k?' class="on"':'';
const dockOriginal=n=>'<nav class="dock"><button'+on("home")+' data-a="home">'+ic('home')+'<small>Bosh menyu</small></button><button'+on("cat")+' data-a="go" data-t="cat">'+ic('leaf')+'<small>Katalog</small></button><button'+on("fav")+' data-a="f" data-c="♥">'+ic('heart')+'<small>Sevimli</small></button><button'+on("cart")+' data-a="co">'+ic('bag')+(n?'<b>'+n+'</b>':'')+'<small>Savatcha</small></button></nav>';
function sheetEdit(x,i){const k=' data-i="'+i+'" data-k=',L=t=>'<label class="lb" style="margin-top:12px">'+t+'</label>';
 const sl=(f,arr,v)=>'<select'+k+'"'+f+'"><option value="">—</option>'+arr.map((l,j)=>'<option value="'+(j+1)+'"'+(+v===j+1?' selected':'')+'>'+l+'</option>').join("")+'</select>';
 return '<div class="ov" data-a="close"></div><section class="sh"><div class="sim">'+IMG(x)+'</div><div class="sb"><div class="top"><label class="pick" style="margin:0">Rasmni almashtirish<input type="file" accept="image/*" data-p="'+i+'" hidden></label><button class="x" data-a="close" aria-label="Yopish">✕</button></div>'
 +L('Gul nomi')+'<input'+k+'"name" value="'+esc(x.name)+'">'
 +L('Narxi (soʻm)')+'<input'+k+'"price" type="number" inputmode="numeric" value="'+(x.price||"")+'">'
 +L('Tuvak oʻlchami (masalan: 20 sm)')+'<input'+k+'"size" value="'+esc(x.size)+'">'
 +L('Turkum')+'<select'+k+'"cat"><option value="">—</option>'+CATS.map(c=>'<option'+(x.cat===c?' selected':'')+'>'+c+'</option>').join("")+'</select>'
 +L('Sugʻorish: necha kunda bir marta (masalan: 7–10 kun)')+'<input'+k+'"wt" value="'+esc(x.wt)+'">'
 +L('Harorat (masalan: 18–25°C)')+'<input'+k+'"tp" value="'+esc(x.tp)+'">'
 +L('Yorugʻlik talabi')+sl('lt',LT,x.lt)
 +L('Parvarish qiyinligi')+sl('df',DF,x.df)
 +'<label class="ck" style="margin:12px 0 0"><input type="checkbox"'+k+'"tx"'+(x.tx?' checked':'')+'> Zaharli (bolalar va hayvonlar uchun ehtiyot boʻling)</label>'
 +L('Qisqa sharh')+'<textarea'+k+'"desc" rows="4">'+esc(x.desc)+'</textarea>'
 +'<div class="ar" style="margin:10px 0 12px"><label class="ck"><input type="checkbox"'+k+'"out"'+(x.out?' checked':'')+'> Tugagan</label><button class="lnk" data-a="del" data-i="'+i+'">Oʻchirish</button></div><button class="pri big" style="margin:0" data-a="close">Tayyor</button></div></section>'}
const LT=["Soya","Yarim soya","Sochilgan nur","Yorugʻ joy","Toʻgʻri quyosh"],DF=["Oson","Oʻrta","Murakkab"];
const sp=s=>{const m=String(s||"").trim().match(/^([\d–\-.,]+)\s*(.*)$/);return m?[m[1],m[2]]:[String(s||""),""]};
const dots=(n,m,c)=>'<div class="dots '+(c||'')+'">'+Array.from({length:m},(_,k)=>'<i class="'+(k<n?'on':'')+'"></i>').join("")+'</div>';
function page(x,i){const q=cart[i]||0,ok=x.price&&!x.out,lt=+x.lt||0,df=+x.df||0,w=sp(x.wt),t=sp(x.tp),wn=parseInt(x.wt)||0,dr=wn?(wn<=5?4:wn<=7?3:wn<=10?2:1):0,s0=' style="min-height:0"';
 let pics=Array.isArray(x.gallery)?x.gallery.filter(Boolean):[];let visual=pics.length>1?'<div class="photo-grid">'+pics.map((p,j)=>'<img src="'+esc(IMGSRC(p))+'" alt="'+esc(x.name)+' — '+(j+1)+'" loading="lazy">').join('')+'</div>':IMG(x);let b='<div class="b hero w2"><div class="promo-head"><b>SORA FLOWERS</b><span>Tabiat go‘zalligi sizning uyingizda</span></div>'+visual+'<div class="promo-foot">SIFATLI GULLAR SIZ UCHUN · @sora_flowers</div></div>'; 
 if(x.desc)b+='<div class="b w2"'+s0+'><span class="kk">Tavsif</span><p style="margin:4px 0 0;line-height:1.5;opacity:.88">'+esc(x.desc)+'</p></div>';
 if(x.wt)b+='<div class="b"><span class="kk">Sugʻorish</span><div class="bg">'+esc(w[0])+'<small>'+esc(w[1])+'</small></div>'+dots(dr,4,'pe')+'<span class="cp">Tuproq yuzasi qurigach</span></div>';
 if(lt)b+='<div class="b"><span class="kk">Yorugʻlik</span><div class="bg" style="font-size:30px;line-height:1.1">'+LT[lt-1]+'</div>'+dots(lt,5)+'<span class="cp">'+esc(x.light_text||(''+lt+' / 5'))+'</span></div>';
 if(x.tp)b+='<div class="b"><span class="kk">Harorat</span><div class="bg">'+esc(t[0])+'<small>'+esc(t[1])+'</small></div><span class="cp">Xona haroratida yaxshi oʻsadi</span></div>';
 if(df)b+='<div class="b"><span class="kk">Parvarish</span><div class="bg" style="font-size:34px">'+DF[df-1]+'</div>'+dots(df,3,'pe')+'<span class="cp">Qiyinlik darajasi</span></div>';
 if(x.tx!==undefined)b+='<div class="b w2"'+s0+'><span class="kk">Xavfsizlik</span><div class="bg" style="font-size:28px">'+(x.tx?'Ehtiyot boʻling':'Xavfsiz')+'</div><span class="cp" style="margin-top:2px">'+(x.tx?'Sharbati zaharli boʻlishi mumkin: bolalar va uy hayvonlaridan uzoqroq tuting.':'Odatda bolalar va uy hayvonlari uchun xavfsiz hisoblanadi.')+'</span></div>';
 if(x.size)b+='<div class="b w2"'+s0+'><span class="kk">Tuvak oʻlchami</span><div class="bg" style="font-size:28px">'+esc(x.size)+'</div></div>';
 return '<div class="pg"><div class="pgt"><button class="gb" data-a="close" aria-label="Orqaga">←</button><button class="gb'+(fav[i]?' on':'')+'" data-a="h" data-i="'+i+'" aria-label="Sevimli">'+ic('heart')+'</button></div><span class="kk">Sora Flowers'+(x.cat?' · '+esc(x.cat):'')+'</span><h1 class="pn">'+esc(x.name)+'<em>.</em></h1><div class="bn">'+b+'</div><div class="pgb"><b>'+(x.price?fmt(x.price):'Narxi tez orada')+'</b>'+(ok?(q?'<div class="qty"><button data-a="m" data-i="'+i+'">−</button><b>'+q+'</b><button data-a="p" data-i="'+i+'">+</button></div>':'<button class="pri" data-a="p" data-i="'+i+'">Savatga qoʻshish</button>'):'')+'</div></div>'}
function sheet(){const x=S.items[sel];if(!x)return"";return canEdit?sheetEdit(x,sel):page(x,sel)}
function shop(){
 if(view==="co")return checkout();
 const all=S.items.map((x,i)=>[x,i]).filter(a=>canEdit||a[0].name);
 if(!all.length)return '<p class="empty">Tez orada gullar qoʻshiladi</p>'+info();
 const n=Object.values(cart).reduce((a,b)=>a+b,0),cs=CATS.filter(c=>all.some(a=>a[0].cat===c));
 let h='';
 if(!canEdit)h+='<div class="qa"><button data-a="go" data-t="cat">'+ic('leaf')+'<span>Katalog</span></button><button data-a="co">'+ic('bag')+'<span>Savat'+(n?' · '+n:'')+'</span></button><button data-a="go" data-t="info">'+ic('pin')+'<span>Manzil</span></button><button data-a="go" data-t="info">'+ic('clock')+'<span>'+esc(S.hours)+'</span></button></div>';
 if(sr)h+='<div class="srch">'+ic('search')+'<input data-q="" id="qi" placeholder="Gul nomini qidiring" value="'+esc(qs)+'"></div>';
 if(canEdit)h+='<p class="hint" style="text-align:center;margin:6px 0 0">Gulni bosib nom, narx va sharhini oʻzgartiring</p>';
 const feat=all.filter(a=>a[0].name&&!a[0].out&&a[0].img).slice(0,6);
 if(!canEdit&&!qs&&!flt&&feat.length)h+='<div class="sec"><h2>Yangi va mashhur</h2></div><div class="sf-featured-grid">'+feat.map((a,k)=>card(a[0],a[1],k)).join("")+'</div>';
 h+='<div class="sec" id="cat"><h2>Barcha gullar</h2></div><div class="seg">'+['',...cs,'♥'].map(c=>'<button class="'+(flt===c?'on':'')+'" data-a="f" data-c="'+c+'">'+(c===''?'Barchasi':c==='♥'?'♥ Sevimli':c)+'</button>').join("")+'</div><div id="gw">'+gridH()+'</div>';
 if(canEdit)h+='<div style="text-align:center"><button class="ghost" data-a="new">+ Yangi gul</button></div>';
 h+=info();
 if(sel<0)h+=canEdit?'<div class="bar"><span>Oʻzgarishlar</span><button class="pri" data-a="save">'+(window.claude?'Saqlash va eʼlon qilish':'Yangi faylni yuklab olish')+'</button></div>':dock(n);
 return h+sheet()}
function info(){
 if(canEdit)return '<section class="info"><h3>Manzil va ish vaqti</h3><label class="lb">Manzil</label><input data-s="addr" value="'+esc(S.addr)+'"><label class="lb">Ish vaqti</label><input data-s="hours" value="'+esc(S.hours)+'"><label class="lb">Buyurtmalar keladigan Telegram (@username)</label><input data-s="tg" placeholder="@username" value="'+esc(S.tg)+'"></section>';
 return '<section class="info"><h3>Manzil va ish vaqti</h3><p>📍 '+esc(S.addr)+'</p><p>🕘 '+esc(S.hours)+'</p><div class="maps"><a class="pri" href="https://www.google.com/maps?q=41.32667,69.235" target="_blank" rel="noopener">Google Xarita</a><a class="ghost" href="https://yandex.com/maps/?pt=69.235,41.32667&amp;z=17&amp;l=map" target="_blank" rel="noopener">Yandex Xarita</a></div></section>'}
function checkout(){
 const ks=Object.keys(cart),n=ks.reduce((a,k)=>a+cart[k],0);
 let h='<div class="pad" style="padding-top:calc(16px + env(safe-area-inset-top,0px))"><h2>Savatcha</h2>';
 if(!ks.length)return h+'<p class="empty" style="padding:30px 0">Savatchangiz hozircha boʻsh</p><div style="text-align:center"><button class="pri" data-a="home">Katalogga oʻtish</button></div></div>'+dock(0);
 ks.forEach(i=>{const x=S.items[i];h+='<div class="ci"><div class="cim">'+IMG(x)+'</div><div class="cin"><b>'+esc(x.name)+'</b><span class="mu">'+fmt(x.price)+'</span></div><div class="qty"><button data-a="m" data-i="'+i+'">−</button><b>'+cart[i]+'</b><button data-a="p" data-i="'+i+'">+</button></div></div>'});
 h+='<div class="row"><span>Jami</span><b>'+fmt(total())+'</b></div><div style="height:10px"></div>';
 h+=[["n","Ismingiz","text"],["p","Telefon raqam","tel"],["a","Manzil (Toshkent)","text"],["t","Yetkazish vaqti (ixtiyoriy)","text"]].map(f=>'<input data-f="'+f[0]+'" placeholder="'+f[1]+'" type="'+f[2]+'" value="'+esc(F[f[0]])+'" '+(f[0]==="n"||f[0]==="p"||f[0]==="a"?'required':'')+'>').join("");
 h+='<label class="lb" style="display:block;margin:14px 0 7px">Toʻlov usuli</label><select data-f="pay" style="width:100%;padding:14px;border:1px solid var(--bd);border-radius:14px;background:var(--cd);color:var(--tx);font:inherit"><option value="cash"'+((F.pay||"cash")==="cash"?' selected':'')+'>Naqd pul — yetkazilganda</option><option value="payme" disabled>Payme — tez orada ulanadi</option><option value="click" disabled>Click — tez orada ulanadi</option></select>';
 return h+'<button class="pri big" data-a="send">Buyurtmani yuborish</button><p class="mu" style="font-size:13px;text-align:center">Hozircha buyurtma Telegram orqali yuboriladi. Payme va Click xavfsiz server integratsiyasi tayyor boʻlgach faollashtiriladi.</p></div>'+dock(n)}

/* Geocoding adapter: isolated so Nominatim can later be swapped for another provider. */
const SoraGeocoder = (() => {
 let lastRequestAt = 0, queue = Promise.resolve();
 const BASE = 'https://nominatim.openstreetmap.org/';
 const waitTurn = async () => {
   const delay = Math.max(0, 1100 - (Date.now() - lastRequestAt));
   if (delay) await new Promise(resolve => setTimeout(resolve, delay));
   lastRequestAt = Date.now();
 };
 const request = (url) => {
   const task = queue.then(async () => { await waitTurn(); const r = await fetch(url, {headers:{'Accept':'application/json'}}); if(!r.ok) throw new Error('Geokodlash xizmati vaqtincha ishlamayapti'); return r.json(); });
   queue = task.catch(()=>{}); return task;
 };
 function cleanAddress(data){
   const a=data&&data.address||{};
   const parts=[a.city||a.town||a.village||a.municipality||'Toshkent',a.city_district||a.suburb||a.district||a.county,a.road||a.pedestrian||a.residential||a.neighbourhood,a.house_number?('uy '+a.house_number):''];
   return [...new Set(parts.filter(Boolean).map(x=>String(x).trim()))].join(', ') || data?.display_name || '';
 }
 async function reverse(lat,lon){
   const u=BASE+'reverse?format=jsonv2&lat='+encodeURIComponent(lat)+'&lon='+encodeURIComponent(lon)+'&accept-language=uz,ru&zoom=18&addressdetails=1';
   return cleanAddress(await request(u));
 }
 async function search(query){
   const viewbox='69.15,41.45,69.45,41.15';
   const u=BASE+'search?format=jsonv2&q='+encodeURIComponent(query+', Toshkent, Uzbekistan')+'&accept-language=uz,ru&countrycodes=uz&viewbox='+viewbox+'&bounded=1&limit=5';
   return request(u);
 }
 return {reverse,search};
})();
const SF_TASHKENT_BOUNDS = [[41.15,69.15],[41.45,69.45]];
function sfSetAddress(address, lat, lng, containerId){
 if(address){F.a=address;sfProfile.address=address;const f=document.querySelector('[data-f="a"]');if(f)f.value=address;const p=document.getElementById('sf-address');if(p)p.value=address;}
 F.lat=Number(lat);F.lng=Number(lng);
 const status=document.getElementById(containerId==='sf-address-map'?'sf-address-status':'sf-check-status');
 if(status)status.textContent=address?'Manzil aniqlandi':'Koordinata saqlandi';
}
function sfInitMap(containerId){
 const el=document.getElementById(containerId); if(!el||!window.L||el.dataset.ready==="1")return;
 el.dataset.ready="1";
 const center=[Number(F.lat)||41.3111,Number(F.lng)||69.2797];
 const map=L.map(el,{maxBounds:SF_TASHKENT_BOUNDS,maxBoundsViscosity:.85,minZoom:10,maxZoom:19}).setView(center,Number(F.lat)&&Number(F.lng)?16:12);
 map.setMaxBounds(SF_TASHKENT_BOUNDS);
 L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:19,attribution:"© OpenStreetMap"}).addTo(map);
 let marker=null, reverseTimer=null, lastPoint='';
 const status=document.getElementById(containerId==='sf-address-map'?'sf-address-status':'sf-check-status');
 const put=async(lat,lng,doGeocode=true)=>{
   if(marker)marker.setLatLng([lat,lng]);else {marker=L.marker([lat,lng],{draggable:true,keyboard:true}).addTo(map);marker.on('dragend',()=>{const p=marker.getLatLng();schedule(p.lat,p.lng);});}
   F.lat=lat;F.lng=lng;
   const key=lat.toFixed(6)+','+lng.toFixed(6); if(!doGeocode||key===lastPoint)return; lastPoint=key;
   if(status)status.textContent='Manzil aniqlanmoqda…';
   try{const address=await SoraGeocoder.reverse(lat,lng);if(address)sfSetAddress(address,lat,lng,containerId);else if(status)status.textContent='Manzil topilmadi — qo‘lda kiriting';}
   catch(err){if(status)status.textContent='Manzil aniqlanmadi — manzilni qo‘lda kiriting';}
 };
 const schedule=(lat,lng)=>{clearTimeout(reverseTimer);reverseTimer=setTimeout(()=>put(lat,lng,true),350);};
 if(Number(F.lat)&&Number(F.lng)){put(Number(F.lat),Number(F.lng),false);}
 map.on('click',e=>{put(e.latlng.lat,e.latlng.lng,true);});
 map.on('moveend',()=>{});
 map.on('layeradd',()=>{});
 map.whenReady(()=>{if(marker)marker.on('dragend',()=>{const p=marker.getLatLng();schedule(p.lat,p.lng);});});
 // Bind drag event once marker exists, including markers restored from saved addresses.
 if(marker)marker.on('dragend',()=>{const p=marker.getLatLng();schedule(p.lat,p.lng);});
 el._sfMap=map;el._sfPut=put;
 setTimeout(()=>map.invalidateSize(),180);
}
async function sfMapSearch(containerId){
 const prefix=containerId==='sf-address-map'?'sf-address':'sf-check';
 const input=document.getElementById(prefix+'-search'),status=document.getElementById(prefix+'-status'),el=document.getElementById(containerId);
 if(!input||!input.value.trim()){toast('Qidirish uchun manzil yozing');return;}
 if(status)status.textContent='Manzil qidirilmoqda…';
 try{const results=await SoraGeocoder.search(input.value.trim());if(!results.length)throw new Error('Manzil topilmadi');const p=results[0],lat=Number(p.lat),lon=Number(p.lon);if(el&&el._sfMap){el._sfMap.setView([lat,lon],17);await el._sfPut(lat,lon,true);} }
 catch(err){if(status)status.textContent='Topilmadi. Boshqa manzil yozing yoki xaritadan belgilang.';}
}
async function sfMapLocate(containerId){
 const prefix=containerId==='sf-address-map'?'sf-address':'sf-check';const status=document.getElementById(prefix+'-status');const el=document.getElementById(containerId);
 if(!navigator.geolocation){if(status)status.textContent='Bu qurilmada joylashuv mavjud emas';return;}
 if(status)status.textContent='Joylashuv aniqlanmoqda…';
 navigator.geolocation.getCurrentPosition(async pos=>{const lat=pos.coords.latitude,lng=pos.coords.longitude;if(el&&el._sfMap){el._sfMap.setView([lat,lng],17);await el._sfPut(lat,lng,true);}},()=>{if(status)status.textContent='Joylashuvga ruxsat berilmadi. Xaritadan belgilang.';},{enableHighAccuracy:true,timeout:12000,maximumAge:30000});
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-sf-map-action]');if(!b)return;const id=b.dataset.map;if(b.dataset.sfMapAction==='search')sfMapSearch(id);if(b.dataset.sfMapAction==='locate')sfMapLocate(id);});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.matches('#sf-address-search,#sf-check-search')){e.preventDefault();sfMapSearch(e.target.id==='sf-address-search'?'sf-address-map':'sf-check-map');}});

function render(){
 const y=scrollY,c=$(".car"),sl=c?c.scrollLeft:0;
 $("#app").innerHTML=(view==="co"?'':'<header><div class="top2"><div class="who"><b>'+ic('leaf')+'</b><div><strong>Sora Flowers</strong><a class="loc" href="https://www.google.com/maps?q=41.32667,69.235" target="_blank" rel="noopener">'+ic('pin')+esc(S.addr)+'</a></div></div><button class="sf-profile-shortcut" data-a="profile" aria-label="Profil">'+ic('user')+'</button></div><div class="hh"><h1>Oʻzingizga mos <i>jonli</i> gulni toping</h1><button class="rb" data-a="sr" aria-label="Qidirish">'+ic('search')+'</button></div></header>') +shop();
 if(document.getElementById("sf-check-map")&&document.getElementById("sf-check-map").style.display!=="none")sfInitMap("sf-check-map");
 if(document.getElementById("sf-address-map")&&document.getElementById("sf-address-map").style.display!=="none")sfInitMap("sf-address-map");
 const c2=$(".car");if(c2)c2.scrollLeft=sl;scrollTo(0,y)}
function shrink(file){return new Promise((ok,no)=>{const im=new Image(),u=URL.createObjectURL(file);im.onload=()=>{const r=Math.min(1,640/Math.max(im.width,im.height)),c=document.createElement("canvas");c.width=Math.round(im.width*r);c.height=Math.round(im.height*r);c.getContext("2d").drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);ok(c.toDataURL("image/jpeg",.72))};im.onerror=no;im.src=u})}
async function send(){
 if(!Object.keys(cart).length){toast("Savatcha boʻsh");return}
 // Visible inputs may already contain profile defaults while F has not been edited yet.
 const checkoutName=$('[data-f="n"]')?.value.trim()||"";
 const checkoutPhone=$('[data-f="p"]')?.value.trim()||"";
 const checkoutAddress=$('[data-f="a"]')?.value.trim()||"";
 const selectedAddress=$("#sf-check-address")?.value||"";
 const savedAddresses=Array.isArray(sfProfile.addresses)?sfProfile.addresses:[];
 const pickedAddress=selectedAddress!==""?(savedAddresses[Number(selectedAddress)]?.address||""):"";
 F.n=checkoutName||F.n||sfProfile.name||"";
 F.p=checkoutPhone||F.p||sfProfile.phone||"";
 F.a=checkoutAddress||pickedAddress||F.a||sfProfile.address||"";
 if(!F.n||!F.p||!F.a){toast("Ism, telefon va manzilni toʻldiring");return}
 const digits=String(F.p).replace(/\D/g,"");if(digits.length<9||digits.length>15){toast("Telefon raqamni toʻgʻri kiriting");return}
 const lines=Object.keys(cart).map(i=>{const x=S.items[i];return x?{name:x.name,qty:cart[i],price:Number(x.price)||0}:null}).filter(Boolean);
 if((F.pay||"cash")==="card_transfer"&&!F.proof){toast("Avval to‘lov skrinshotini biriktiring");return}  const deliveryMethod=F.delivery_method||"standard";const order={customer:{name:F.n,phone:F.p,address:F.a,delivery_time:F.t||"",note:F.note||"",latitude:Number.isFinite(Number(F.lat))?Number(F.lat):null,longitude:Number.isFinite(Number(F.lng))?Number(F.lng):null},delivery_method:deliveryMethod,payment_method:F.pay||"cash",payment_proof:((F.pay||"cash")==="card_transfer"?(F.proof||""):""),items:lines,total:total()+(sfDeliveryFees[deliveryMethod]||sfDeliveryFees.standard)};
 if(tgApp && tgApp.initData){
   try {
     const resp=await fetch('https://sora-flowers-bot.onrender.com/api/orders',{method:'POST',headers:{'Content-Type':'application/json','X-Telegram-Init-Data':tgApp.initData},body:JSON.stringify(order)});
     const contentType=resp.headers.get('content-type')||'';
     if(!contentType.includes('application/json')){const body=await resp.text();throw new Error('Render serveridan JSON javob kelmadi (HTTP '+resp.status+'). Render deploy va API manzilini tekshiring.');}
     const data=await resp.json();
     if(!resp.ok)throw new Error(data.detail||'Buyurtma yuborilmadi');
     cart={};persistCart();sfPushState();F={};view='';render();toast('Buyurtma qabul qilindi! №'+data.order_id);try{tgApp.HapticFeedback.notificationOccurred('success')}catch(e){};return;
   } catch(err){toast(err.message||'Server bilan aloqa yoʻq');return;}
 }
 // Browser preview fallback: opens Telegram chat; real Mini App orders use the verified server endpoint above.
 if(!S.tg){toast("Telegram buyurtma manzili sozlanmagan");return}
 let m="Yangi buyurtma (Sora Flowers)\n";
 lines.forEach(x=>{m+="• "+x.name+" × "+x.qty+" = "+fmt(x.price*x.qty)+"\n"});
 const fee=(sfDeliveryFees[F.delivery_method||"standard"]||sfDeliveryFees.standard);m+="Mahsulotlar: "+fmt(total())+"\nYetkazib berish: "+fmt(fee)+"\nJami: "+fmt(total()+fee)+"\nYetkazish turi: "+(F.delivery_method||"standard")+"\nIsm: "+F.n+"\nTelefon: "+F.p+"\nManzil: "+F.a+(F.t?"\nYetkazish vaqti: "+F.t:"")+"\nToʻlov: "+(F.pay==="card_transfer"?"Karta o‘tkazmasi — operator bilan":"Naqd — yetkazilganda");
 const url="https://t.me/"+S.tg.replace(/^@/,"")+"?text="+encodeURIComponent(m);
 try{if(tgApp&&tgApp.openTelegramLink)tgApp.openTelegramLink(url);else window.open(url,"_blank","noopener");}catch(e){toast("Telegramni ochib boʻlmadi. Qayta urinib koʻring.")}
}
function buildHtml(){const j=JSON.stringify(S).replace(/</g,"\\u003c");return BASE.replace(/(<script id="data" type="application\/json">)[\s\S]*?(<\/script>)/,(m,a,b)=>a+j+b)}
async function save(){
 if(!window.claude){const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([buildHtml()],{type:"text/html"}));a.download="index.html";document.body.appendChild(a);a.click();a.remove();toast("Yangi index.html yuklab olindi");return}
 try{const art=await claude.use("artifact");if(!art){toast("Saqlab boʻlmadi");return}
  const j=JSON.stringify(S).replace(/</g,"\\u003c");
  await art.publish(BASE.replace(/(<script id="data" type="application\/json">)[\s\S]*?(<\/script>)/,(m,a,b)=>a+j+b))
 }catch(e){toast("Xatolik: "+((e&&(e.code||e.message))||"noma’lum"))}}
document.addEventListener("click",async e=>{
 const b=e.target.closest("[data-a]");if(!b)return;const a=b.dataset.a,i=b.dataset.i;
 if(a==="open")sel=+i;else if(a==="close")sel=-1;else if(a==="f"){flt=b.dataset.c||"";view="";if(flt!=="♥")tab="cat"}else if(a==="p"){cart[i]=(cart[i]||0)+1;persistCart();sfPushState();flash=+i;clearTimeout(ft);ft=setTimeout(()=>{flash=-1;render()},1100)}else if(a==="h"){fav[i]=!fav[i];try{localStorage.setItem("sf_fav",JSON.stringify(fav))}catch(e){}sfPushState();}
 else if(a==="m"){cart[i]=(cart[i]||1)-1;if(cart[i]<=0)delete cart[i];persistCart();sfPushState()}
 else if(a==="co"){view="co";sel=-1}else if(a==="home"){view="";sel=-1;flt="";tab="home";render();scrollTo(0,0);return}else if(a==="back")view="";
 else if(a==="send"){send();return}
 else if(a==="new"){S.items.push({name:"",size:"",price:0,img:"",out:false,cat:"",desc:""});sel=S.items.length-1}
 else if(a==="del"){S.items.splice(i,1);delete cart[i];persistCart();sel=-1}
 else if(a==="adm"){admin=!admin;cart={};view=""}
 else if(a==="save"){await save();return}else if(a==="go"){const t=b.dataset.t;if(t==="cat"){view="";if(flt==="♥")flt="";tab="cat"}else if(view==="co")view="";render();go(t);return}else if(a==="sr"){sr=!sr;if(!sr)qs="";render();const q=$("#qi");if(q)q.focus();return}
 if(["profile","favorites","myorders","addresses","reviews","support","saveprofile","editprofile","saveaddress","pickaddress","usemap","checkoutmap","savecheckoutaddress","remove","applypromo","loadorders","faq","sendreview"].includes(a))return;
 render()});
function onEdit(e){const t=e.target,d=t.dataset;
 if(d.q!==undefined){qs=t.value;const g=$("#gw");if(g)g.innerHTML=gridH()}else if(d.f){F[d.f]=t.type==="radio"?(t.checked?t.value:F[d.f]):t.value; if(d.f==="delivery_method"||d.f==="pay")render();}
 else if(d.s)S[d.s]=t.value;
 else if(d.k){const v=t.type==="checkbox"?t.checked:d.k==="price"?Number(t.value):t.value;S.items[d.i][d.k]=v}}
document.addEventListener("input",onEdit);document.addEventListener("change",async e=>{
 onEdit(e);const p=e.target.dataset.p;
 if(p!==undefined&&e.target.files[0]){try{S.items[p].img=await shrink(e.target.files[0]);render()}catch(x){toast("Rasm ochilmadi")}}});

/* ===== SORA FLOWERS UPGRADE: profile, addresses, promo, favorites, reviews, help ===== */
let sfProfile = {};
try { sfProfile = JSON.parse(localStorage.getItem("sf_profile") || "{}"); } catch(e) {}
let sfPromo = "";
let sfReview = "";
let sfProfileEditing = !(sfProfile && sfProfile.name && sfProfile.phone && sfProfile.address);
const SF_API = "https://sora-flowers-bot.onrender.com";
const sfAuthHeaders = () => tgApp && tgApp.initData ? {"Content-Type":"application/json","X-Telegram-Init-Data":tgApp.initData} : null;
async function sfApiState(method="GET", payload=null){
 const headers=sfAuthHeaders(); if(!headers) return null;
 const res=await fetch(SF_API+"/api/state",{method,headers,body:payload?JSON.stringify(payload):undefined,cache:"no-store"});
 const data=await res.json().catch(()=>({})); if(!res.ok) throw new Error(data.detail||"Ma’lumotlarni sinxronlab bo‘lmadi"); return data;
}
function sfCartByName(){const out={};Object.entries(cart).forEach(([i,q])=>{const x=S.items[Number(i)];if(x&&q>0)out[x.name]=Math.max(Number(out[x.name]||0),Number(q)||0)});return out}
function sfFavByName(){const out=[];Object.entries(fav).forEach(([i,on])=>{const x=S.items[Number(i)];if(on&&x)out.push(x.name)});return [...new Set(out)]}
async function sfPushState(){try{await sfApiState("PUT",{profile:sfProfile,cart:sfCartByName(),favorites:sfFavByName()});try{localStorage.removeItem("sf_sync_pending")}catch(e){}return true}catch(e){try{localStorage.setItem("sf_sync_pending","1")}catch(x){}console.warn("Sora sync:",e);return false}}
async function sfLoadState(){if(!tgApp||!tgApp.initData)return;try{const remote=await sfApiState();if(!remote)return;
 const localCart=sfCartByName(),remoteCart=remote.cart||{},pending=localStorage.getItem("sf_sync_pending")==="1";
 const mergeLocal=!remote.state_initialized||pending||(!remote.profile||!Object.keys(remote.profile).length)&&!!(sfProfile.name||sfProfile.phone||sfProfile.address);
 const mergedCart={...remoteCart};if(mergeLocal)Object.entries(localCart).forEach(([k,v])=>mergedCart[k]=Math.max(Number(mergedCart[k]||0),Number(v)||0));
 const remoteFav=Array.isArray(remote.favorites)?remote.favorites:[];const mergedFav=mergeLocal?[...new Set([...remoteFav,...sfFavByName()])]:remoteFav;
 if(remote.profile&&Object.keys(remote.profile).length){const nonEmpty=Object.fromEntries(Object.entries(remote.profile).filter(([k,v])=>v!==null&&v!==undefined&&String(v).trim()!==""));sfProfile={...sfProfile,...nonEmpty};sfProfileEditing=!(sfProfile.name&&sfProfile.phone&&sfProfile.address);sfSaveProfile();}
 cart={};Object.entries(mergedCart).forEach(([name,q])=>{const idx=S.items.findIndex(x=>x.name===name);if(idx>=0&&q>0)cart[idx]=Number(q)});persistCart();
 fav={};mergedFav.forEach(name=>{const idx=S.items.findIndex(x=>x.name===name);if(idx>=0)fav[idx]=true});try{localStorage.setItem("sf_fav",JSON.stringify(fav))}catch(e){}
 if(mergeLocal)await sfPushState();
 if(view==="profile")render();
 }catch(e){console.warn("Sora backend sync unavailable; local data retained:",e)}}
let sfHelpOpen = false;
const sfSaveProfile = () => { try { localStorage.setItem("sf_profile", JSON.stringify(sfProfile)); } catch(e) {} };
const sfEsc = esc;
P.user='<circle cx="12" cy="8" r="3.5"/><path d="M5 20c.8-3.4 3.1-5.2 7-5.2s6.2 1.8 7 5.2"/>';P.phone='<path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 11.2 19a19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7l.5 2.8a2 2 0 0 1-.6 1.7L7.7 9.5a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 1.7-.6l2.8.5a2 2 0 0 1 1.5 2.8z"/>';
function dock(n){
  const activeKey = view==="co" ? "cart" : view==="favorites" ? "fav" : view==="myorders" ? "orders" : ["profile","addresses","reviews","support"].includes(view) ? "profile" : (view==="" && tab==="cat") ? "cat" : "home";
  const items=[
    {key:"home",label:"Bosh",icon:"home",action:' data-a="home"'},
    {key:"cat",label:"Katalog",icon:"leaf",action:' data-a="go" data-t="cat"'},
    {key:"fav",label:"Sevimli",icon:"heart",action:' data-a="favorites"'},
    {key:"orders",label:"Buyurtma",icon:"clock",action:' data-a="myorders"'},
    {key:"cart",label:"Savatcha",icon:"cart",action:' data-a="co"',count:n},
    {key:"profile",label:"Kabinet",icon:"user",action:' data-a="profile"'}
  ];
  return '<nav class="dock sf-dock" aria-label="Asosiy navigatsiya">'+items.map(x=>
    '<button type="button" class="sf-tab'+(activeKey===x.key?' is-active':'')+(x.key==="profile"?' sf-profile-tab':'')+'"'+x.action+(activeKey===x.key?' aria-current="page"':'')+' aria-label="'+x.label+'">'+
    '<span class="sf-tab-icon">'+ic(x.icon)+(x.key==="cart"&&x.count?'<b class="sf-cart-badge">'+(x.count>99?'99+':x.count)+'</b>':'')+'</span>'+ 
    '<span class="sf-tab-label">'+x.label+'</span></button>'
  ).join('')+'</nav>';
}
function sfProfilePage(){
 const n=Object.values(cart).reduce((a,b)=>a+b,0);
 const favCount=Object.values(fav).filter(Boolean).length;
 return '<main class="sf-profile">'+
 '<div class="sf-profile-head"><span class="sf-eyebrow">SORA FLOWERS</span><h1>Shaxsiy kabinet</h1><p>Buyurtmalaringiz va ma’lumotlaringiz bir joyda</p></div>'+
 (sfProfileEditing ? '<section class="sf-card"><h3>Shaxsiy ma’lumotlar</h3>'+ 
 '<label>Ism va familiya</label><input data-sfp="name" placeholder="Ismingiz" value="'+esc(sfProfile.name||"")+'">'+
 '<label>Telefon raqami</label><input data-sfp="phone" type="tel" placeholder="+998 XX XXX XX XX" value="'+esc(sfProfile.phone||"")+'">'+
 '<label>Asosiy manzil</label><textarea data-sfp="address" rows="2" placeholder="Yetkazib berish manzili">'+esc(sfProfile.address||"")+'</textarea>'+
 '<button class="pri" data-a="saveprofile">Ma’lumotlarni saqlash</button></section>' : '<section class="sf-card sf-profile-summary"><div class="sf-profile-avatar">'+ic("user")+'</div><h3>'+esc(sfProfile.name)+'</h3><div class="sf-profile-row"><span>'+ic("user")+'</span><div><small>Ism va familiya</small><b>'+esc(sfProfile.name)+'</b></div></div><div class="sf-profile-row"><span>'+ic("phone")+'</span><div><small>Telefon raqami</small><b>'+esc(sfProfile.phone)+'</b></div></div><div class="sf-profile-row"><span>'+ic("pin")+'</span><div><small>Asosiy manzil</small><b>'+esc(sfProfile.address)+'</b></div></div><button class="pri" data-a="editprofile">Tahrirlash</button></section>')+
 '<section class="sf-menu">'+
 '<button data-a="myorders"><span>🧾</span><b>Mening buyurtmalarim</b><small>Buyurtma holatini ko‘rish</small><i>›</i></button>'+
 '<button data-a="favorites"><span>♡</span><b>Sevimlilar</b><small>'+favCount+' ta saqlangan gul</small><i>›</i></button>'+
 '<button data-a="addresses"><span>📍</span><b>Manzillarim</b><small>Yetkazish manzillarini boshqarish</small><i>›</i></button>'+
 '<button data-a="reviews"><span>☆</span><b>Sharhlar</b><small>Gullarimiz haqida fikr qoldiring</small><i>›</i></button>'+
 '<button data-a="support"><span>☏</span><b>Yordam va operator</b><small>Telegram orqali bog‘lanish</small><i>›</i></button>'+
 '</section><section class="sf-card sf-about"><h3>SORA FLOWERS</h3><p>📍 '+esc(S.addr)+'</p><p>🕘 '+esc(S.hours)+'</p><a href="https://t.me/sora_flowers_bot" target="_blank">Telegram botga o‘tish ↗</a><p class="sf-muted">Tabiat go‘zalligi sizning uyingizda.</p></section>'+
 '</main>'+dock(n);
}
function sfFavoritesPage(){
 const rows=Object.keys(fav).filter(k=>fav[k]&&S.items[+k]).map(k=>card(S.items[+k],+k,0)).join("");
 return '<main class="sf-subpage"><button class="ghost" data-a="profile">← Profil</button><h2>Sevimlilar</h2>'+(rows?'<div class="grid">'+rows+'</div>':'<p class="empty">Hozircha sevimlilarga gul qo‘shilmagan.</p>')+'</main>'+dock(Object.values(cart).reduce((a,b)=>a+b,0));
}
function sfOrdersPage(){
 return '<main class="sf-subpage"><button class="ghost" data-a="profile">← Profil</button><h2>Mening buyurtmalarim</h2><p class="sf-muted">Telegram orqali tasdiqlangan buyurtmalaringiz shu bo‘limda ko‘rinadi.</p><div id="sf-orders"><button class="pri" data-a="loadorders">Buyurtmalarni yuklash</button></div></main>'+dock(Object.values(cart).reduce((a,b)=>a+b,0));
}
function sfAddressesPage(){
 const addresses=Array.isArray(sfProfile.addresses)?sfProfile.addresses:[];
 return '<main class="sf-subpage"><button class="ghost" data-a="profile">← Profil</button><h2>Manzillarim</h2><label>Yangi manzil</label><input id="sf-address-title" placeholder="Masalan: Uyim yoki Ishxonam"><textarea id="sf-address" rows="3" placeholder="Tuman, ko‘cha, uy, xonadon">'+esc(sfProfile.address||"")+'</textarea><div class="sf-address-actions"><button class="pri" data-a="saveaddress">Manzilni saqlash</button><button class="ghost" data-a="usemap">Xaritada tanlash</button></div><div class="sf-map-tools" id="sf-address-tools" style="display:none"><div class="sf-map-search"><input id="sf-address-search" type="text" placeholder="Toshkent bo‘yicha manzil qidirish"><button type="button" data-sf-map-action="search" data-map="sf-address-map">Qidirish</button></div><div class="sf-map-row"><button type="button" data-sf-map-action="locate" data-map="sf-address-map">◎ Mening joylashuvim</button><span id="sf-address-status" aria-live="polite"></span></div></div><div id="sf-address-map" class="sf-map" style="display:none"></div><div class="sf-menu">'+addresses.map((a,i)=>'<button data-a="pickaddress" data-i="'+i+'"><span>📍</span><b>'+esc(a.title||("Manzil "+(i+1)))+'</b><small>'+esc(a.address)+'</small><i>›</i></button>').join("")+'</div><p class="sf-muted">Manzillar ushbu qurilmada saqlanadi.</p></main>'+dock(Object.values(cart).reduce((a,b)=>a+b,0));
}
function sfReviewsPage(){
 return '<main class="sf-subpage"><button class="ghost" data-a="profile">← Profil</button><h2>Fikr va takliflar</h2><p>Buyurtma tajribangiz haqida yozib qoldiring.</p><textarea id="sf-review" rows="5" placeholder="Fikringiz...">'+esc(sfReview)+'</textarea><button class="pri" data-a="sendreview">Fikrni yuborish</button><p class="sf-muted">Sharh yuborish Telegram operatoriga yo‘naltiriladi.</p></main>'+dock(Object.values(cart).reduce((a,b)=>a+b,0));
}
function sfSupportPage(){
 return '<main class="sf-subpage"><button class="ghost" data-a="profile">← Profil</button><h2>Yordam markazi</h2><div class="sf-menu">'+
 '<button data-a="faq" data-q="order"><span>📦</span><b>Buyurtmam qayerda?</b><i>›</i></button>'+
 '<button data-a="faq" data-q="delivery"><span>🚚</span><b>Yetkazib berish</b><i>›</i></button>'+
 '<button data-a="faq" data-q="care"><span>🌱</span><b>Gul parvarishi</b><i>›</i></button></div>'+
 '<div id="sf-faq" class="sf-card"><p>Kerakli mavzuni tanlang yoki operatorga yozing.</p></div>'+
 '<a class="sf-operator-card" href="https://t.me/Msardor01" target="_blank" rel="noopener"><span class="sf-operator-avatar">✉</span><span><b>Telegram operator</b><small>@Msardor01 · Profilni ochish ↗</small></span></a>'+
 '<a class="pri sf-link" href="https://t.me/Msardor01" target="_blank" rel="noopener">Telegram operatorga yozish ↗</a></main>'+dock(Object.values(cart).reduce((a,b)=>a+b,0));
}
function shop(){
 if(view==="co") return checkout();
 if(view==="profile") return sfProfilePage();
 if(view==="favorites") return sfFavoritesPage();
 if(view==="myorders") return sfOrdersPage();
 if(view==="addresses") return sfAddressesPage();
 if(view==="reviews") return sfReviewsPage();
 if(view==="support") return sfSupportPage();
 const all=S.items.map((x,i)=>[x,i]).filter(a=>canEdit||a[0].name);
 if(!all.length)return '<p class="empty">Tez orada gullar qo‘shiladi</p>'+info();
 const n=Object.values(cart).reduce((a,b)=>a+b,0),cs=CATS.filter(c=>all.some(a=>a[0].cat===c));
 let h='';
 if(!canEdit)h+='<div class="qa"><button data-a="go" data-t="cat">'+ic('leaf')+'<span>Katalog</span></button><button data-a="co">'+ic('bag')+'<span>Savat'+(n?' · '+n:'')+'</span></button><button data-a="profile">'+ic('home')+'<span>Profil</span></button><button data-a="go" data-t="info">'+ic('clock')+'<span>'+esc(S.hours)+'</span></button></div>';
 if(sr)h+='<div class="srch">'+ic('search')+'<input data-q="" id="qi" placeholder="Gul nomini qidiring" value="'+esc(qs)+'"></div>';
 if(canEdit)h+='<p class="hint" style="text-align:center;margin:6px 0 0">Gulni bosib nom, narx va sharhini o‘zgartiring</p>';
 const feat=all.filter(a=>a[0].name&&!a[0].out&&a[0].img).slice(0,6);
 if(!canEdit&&!qs&&!flt&&feat.length)h+='<div class="sec"><h2>Yangi va mashhur</h2></div><div class="car">'+feat.map((a,k)=>card(a[0],a[1],k)).join("")+'</div>';
 h+='<div class="sec" id="cat"><h2>Barcha gullar</h2></div><div class="seg">'+['',...cs,'♥'].map(c=>'<button class="'+(flt===c?'on':'')+'" data-a="f" data-c="'+c+'">'+(c===''?'Barchasi':c==='♥'?'♥ Sevimli':c)+'</button>').join("")+'</div><div id="gw">'+gridH()+'</div>';
 if(canEdit)h+='<div style="text-align:center"><button class="ghost" data-a="new">+ Yangi gul</button></div>';
 h+=info();
 if(sel<0)h+=canEdit?'<div class="bar"><span>O‘zgarishlar</span><button class="pri" data-a="save">Saqlash va e’lon qilish</button></div>':dock(n);
 return h+sheet();
}
function checkout(){
 const ks=Object.keys(cart),n=ks.reduce((a,k)=>a+cart[k],0);
 let h='<div class="pad" style="padding-top:calc(16px + env(safe-area-inset-top,0px))"><div class="sf-check-head"><button class="ghost" data-a="home">← Davom etish</button><h2>Savat</h2><span>'+n+' ta mahsulot</span></div>';
 if(!ks.length)return h+'<p class="empty" style="padding:30px 0">Savatchangiz hozircha bo‘sh</p>'+dock(0);
 ks.forEach(i=>{const x=S.items[i];h+='<div class="ci sf-cart-item"><div class="cim">'+IMG(x)+'</div><div class="cin"><b>'+esc(x.name)+'</b><span class="mu">'+fmt(x.price)+'</span><button class="sf-remove" data-a="remove" data-i="'+i+'">O‘chirish</button><button class="sf-fav" data-a="h" data-i="'+i+'">♡ Sevimli</button></div><div class="qty"><button data-a="m" data-i="'+i+'">−</button><b>'+cart[i]+'</b><button data-a="p" data-i="'+i+'">+</button></div></div>'});
 h+='<section class="sf-card"><h3>Promokod</h3><div class="sf-promo"><input id="sf-promo" placeholder="Promokod kiriting" value="'+esc(sfPromo)+'"><button class="ghost" data-a="applypromo">Tekshirish</button></div><p id="sf-promo-result" class="sf-muted">'+(sfPromo?'Kod kiritilgan, tekshirishni bosing.':'Promokod bo‘lsa kiriting.')+'</p></section>';
 h+='<section class="sf-card"><h3>Buyurtma ma’lumotlari</h3>'+
 '<label>Ism va familiya *</label><input data-f="n" placeholder="Ismingiz" value="'+esc(F.n||sfProfile.name||"")+'">'+
 '<label>Telefon raqami *</label><input data-f="p" type="tel" placeholder="+998 XX XXX XX XX" value="'+esc(F.p||sfProfile.phone||"")+'">'+
 '<label>Saqlangan manzil</label><select id="sf-check-address"><option value="">Yangi manzil kiritaman</option>'+((Array.isArray(sfProfile.addresses)?sfProfile.addresses:[]).map((a,i)=>'<option value="'+i+'" '+((F.addressIndex===String(i)||(!F.addressIndex&&a.address===sfProfile.address))?'selected':'')+'>'+esc(a.title||("Manzil "+(i+1)))+' — '+esc(a.address)+'</option>').join(""))+'</select>'+
 '<label>Yetkazib berish manzili *</label><textarea data-f="a" rows="2" placeholder="Toshkent shahri, tuman, ko‘cha, uy">'+esc(F.a||sfProfile.address||"")+'</textarea>'+
 '<div class="sf-address-actions"><button class="ghost" data-a="checkoutmap">📍 Xaritadan manzil tanlash</button><button class="ghost" data-a="savecheckoutaddress">＋ Manzilni saqlash</button></div><div class="sf-map-tools" id="sf-check-tools" style="display:none"><div class="sf-map-search"><input id="sf-check-search" type="text" placeholder="Toshkent bo‘yicha manzil qidirish"><button type="button" data-sf-map-action="search" data-map="sf-check-map">Qidirish</button></div><div class="sf-map-row"><button type="button" data-sf-map-action="locate" data-map="sf-check-map">◎ Mening joylashuvim</button><span id="sf-check-status" aria-live="polite"></span></div></div><div id="sf-check-map" class="sf-map" style="display:none"></div>'+
 '<label>Yetkazib berish vaqti</label><input data-f="t" placeholder="Masalan: bugun 18:00–20:00" value="'+esc(F.t||"")+'">'+
 '<label>Yetkazib berish turi *</label><div class="sf-delivery-options">'+[['standard',sfDeliveryLabels.standard,sfDeliveryFees.standard],['express',sfDeliveryLabels.express,sfDeliveryFees.express],['bts',sfDeliveryLabels.bts,sfDeliveryFees.bts]].map(x=>'<label class="sf-delivery-option"><span><input type="radio" name="sf-delivery" data-f="delivery_method" value="'+x[0]+'" '+((F.delivery_method||"standard")===x[0]?'checked':'')+'> <b>'+x[1]+'</b></span><strong>'+fmt(x[2])+'</strong></label>').join("")+'</div>'+sfDeliveryNote()+
 '<label>Buyurtmaga izoh / tabrik matni</label><textarea data-f="note" rows="3" placeholder="Gulga qo‘shiladigan tabrik yoki izoh">'+esc(F.note||"")+'</textarea>'+
 sfPayBlock()+'</section>';
 const fee=(sfDeliveryFees[F.delivery_method||"standard"]||sfDeliveryFees.standard);
 h+='<section class="sf-card sf-total"><div class="sf-subtotal-line"><span>Mahsulotlar</span><b>'+fmt(total())+'</b></div><div class="sf-subtotal-line"><span>Yetkazib berish ('+({standard:"Standard",express:"Tezkor",bts:"BTS pochta"}[F.delivery_method||"standard"])+')</span><b>'+fmt(fee)+'</b></div><div class="grand"><span>Jami</span><b>'+fmt(total()+fee)+'</b></div><button class="pri big" data-a="send">Buyurtmani yuborish →</button></section></div>'+dock(n);
 return h;
}
function render(){
 const y=scrollY;
 const hideHeader=["co","profile","favorites","myorders","addresses","reviews","support"].includes(view);
 $("#app").innerHTML=(hideHeader?'':'<header><div class="top2"><div class="who"><b>'+ic('leaf')+'</b><div><strong>Sora Flowers</strong><a class="loc" href="https://www.google.com/maps?q=41.32667,69.235" target="_blank" rel="noopener">'+ic('pin')+esc(S.addr)+'</a></div></div></div><div class="hh"><h1>O‘zingizga mos <i>jonli</i> gulni toping</h1><button class="rb" data-a="sr" aria-label="Qidirish">'+ic('search')+'</button></div></header>')+shop();
 requestAnimationFrame(()=>window.scrollTo(0,y));
}
document.addEventListener("click", async e=>{
 const b=e.target.closest("[data-a]"); if(!b)return;
 const a=b.dataset.a;
 if(a==="profile"){view="profile";sel=-1;render();}
 else if(a==="favorites"){view="favorites";render();}
 else if(a==="myorders"){view="myorders";render();}
 else if(a==="addresses"){view="addresses";render();}
 else if(a==="reviews"){view="reviews";render();}
 else if(a==="support"){view="support";render();}
 else if(a==="editprofile"){sfProfileEditing=true;render();}
 else if(a==="saveprofile"){
   const name=$('[data-sfp="name"]')?.value.trim()||"",phone=$('[data-sfp="phone"]')?.value.trim()||"",address=$('[data-sfp="address"]')?.value.trim()||"";
   if(name.length<2||phone.replace(/\D/g,"").length<9||address.length<5){toast("Ism, telefon va manzilni to‘g‘ri kiriting");return;}
   const btn=b;btn.disabled=true;btn.textContent="Saqlanmoqda…";
   const previous={...sfProfile};sfProfile={...sfProfile,name,phone,address};
   try{if(tgApp&&tgApp.initData){const res=await fetch(SF_API+"/api/profile",{method:"PUT",headers:sfAuthHeaders(),body:JSON.stringify(sfProfile)});const data=await res.json().catch(()=>({}));if(!res.ok)throw new Error(data.detail||"Profilni saqlab bo‘lmadi");sfProfile={...sfProfile,...(data.profile||{})};}sfSaveProfile();sfProfileEditing=false;await sfPushState();render();toast("Ma’lumotlar muvaffaqiyatli saqlandi");}
   catch(err){sfProfile=previous;sfSaveProfile();btn.disabled=false;btn.textContent="Ma’lumotlarni saqlash";toast(err.message||"Saqlashda xatolik yuz berdi");}
 }
 else if(a==="saveaddress"){const el=$("#sf-address");const title=$("#sf-address-title")?.value.trim()||"";const address=el?el.value.trim():"";if(!address){toast("Manzilni kiriting");return;}sfProfile.address=address;sfProfile.addresses=Array.isArray(sfProfile.addresses)?sfProfile.addresses:[];sfProfile.addresses.push({title,address,latitude:Number.isFinite(Number(F.lat))?Number(F.lat):null,longitude:Number.isFinite(Number(F.lng))?Number(F.lng):null});sfSaveProfile();sfPushState();toast("Manzil saqlandi");render();}
 else if(a==="pickaddress"){const ad=(sfProfile.addresses||[])[Number(b.dataset.i)];if(ad){sfProfile.address=ad.address;F.a=ad.address;F.lat=ad.latitude;F.lng=ad.longitude;sfSaveProfile();view="addresses";render();const mapEl=$("#sf-address-map"),tools=$("#sf-address-tools");if(mapEl)mapEl.style.display="block";if(tools)tools.style.display="block";sfInitMap("sf-address-map");}}
 else if(a==="usemap"){const el=$("#sf-address-map");if(el){el.style.display="block";const tools=$("#sf-address-tools");if(tools)tools.style.display="block";sfInitMap("sf-address-map");}}
 else if(a==="checkoutmap"){const el=$("#sf-check-map");if(el){el.style.display="block";const tools=$("#sf-check-tools");if(tools)tools.style.display="block";sfInitMap("sf-check-map");}}
 else if(a==="savecheckoutaddress"){const address=F.a||"";if(!address.trim()){toast("Avval manzilni kiriting");return;}sfProfile.addresses=Array.isArray(sfProfile.addresses)?sfProfile.addresses:[];sfProfile.addresses.push({title:"Manzil "+(sfProfile.addresses.length+1),address,latitude:Number.isFinite(Number(F.lat))?Number(F.lat):null,longitude:Number.isFinite(Number(F.lng))?Number(F.lng):null});sfProfile.address=address;sfSaveProfile();sfPushState();toast("Manzil saqlandi");render();}
 else if(a==="remove"){delete cart[b.dataset.i];persistCart();sfPushState();render();}
 else if(a==="applypromo"){sfPromo=$("#sf-promo")?.value.trim().toUpperCase()||"";const el=$("#sf-promo-result");if(el)el.textContent="Bu kod hozircha tekshirilmadi. Amaldagi promokodlar do‘kon tomonidan faollashtirilgach ishlaydi.";toast("Promokod tekshiruvi serverga ulanmagan");}
 else if(a==="loadorders"){const el=$("#sf-orders");if(!el)return;if(!tgApp||!tgApp.initData){el.innerHTML='<div class="sf-state sf-state-warn">Buyurtmalarni ko‘rish uchun ilovani Telegram ichidan oching.</div>';return;}el.innerHTML='<div class="sf-loading"><span class="sf-spinner"></span> Buyurtmalar yuklanmoqda…</div>';try{const resp=await fetch("https://sora-flowers-bot.onrender.com/api/my-orders",{method:"GET",headers:{"Accept":"application/json","X-Telegram-Init-Data":tgApp.initData},cache:"no-store"});const ct=resp.headers.get("content-type")||"";if(!ct.includes("application/json"))throw new Error("Serverdan to‘g‘ri javob kelmadi.");const data=await resp.json();if(!resp.ok)throw new Error(data.detail||"Buyurtmalarni yuklab bo‘lmadi.");if(!Array.isArray(data)||!data.length){el.innerHTML='<div class="sf-state">Hozircha buyurtmalaringiz yo‘q.</div>';return;}el.innerHTML=data.map(o=>'<article class="sf-order-card"><div class="sf-order-head"><b>Buyurtma №'+esc(o.id)+'</b><span class="sf-order-status">'+esc(o.status||"Yangi")+'</span></div><small>'+esc(o.created_at||"")+'</small><div class="sf-order-items">'+(Array.isArray(o.items)?o.items.map(it=>'<div><span>'+esc(it.name||"Mahsulot")+' × '+esc(it.qty)+'</span><b>'+fmt((Number(it.price)||0)*(Number(it.qty)||0))+'</b></div>').join(""):"")+'</div><div class="sf-order-total"><span>Jami</span><b>'+fmt(Number(o.total)||0)+'</b></div></article>').join("");}catch(err){el.innerHTML='<div class="sf-state sf-state-error">'+esc(err.message||"Yuklashda xatolik yuz berdi.")+'</div><button class="pri sf-retry" data-a="loadorders">Qayta urinish</button>';}}
 else if(a==="faq"){const box=$("#sf-faq");const q=b.dataset.q;const answers={order:"Buyurtma yuborilgach, admin guruhiga xabar boradi. Holatini aniqlash uchun operatorga buyurtma raqamini yuboring.",delivery:"Yetkazish manzili va vaqtini buyurtma formasida yozing. Narx va aniq vaqt operator bilan kelishiladi.",care:"Har bir gulning mahsulot sahifasida sug‘orish, yorug‘lik va harorat bo‘yicha tavsiyalar mavjud."};if(box)box.innerHTML="<p>"+answers[q]+"</p>";}
 else if(a==="sendreview"){const val=$("#sf-review")?.value.trim();if(!val){toast("Avval fikringizni yozing");return;}const url="https://t.me/Msardor01";if(tgApp?.openTelegramLink)tgApp.openTelegramLink(url);else window.open(url,"_blank");toast("Fikringizni operatorga yuboring");}
}, false);
document.addEventListener("input",e=>{
 const d=e.target.dataset||{};
 if(d.sfp){sfProfile[d.sfp]=e.target.value;sfSaveProfile();}
});
document.addEventListener("change",e=>{
 if(e.target.id==="sf-check-address"){const ad=(sfProfile.addresses||[])[Number(e.target.value)];if(ad){F.a=ad.address;F.lat=ad.latitude;F.lng=ad.longitude;F.addressIndex=e.target.value;F.showCheckoutMap=true;render();const mapEl=$("#sf-check-map"),tools=$("#sf-check-tools");if(mapEl)mapEl.style.display="block";if(tools)tools.style.display="block";sfInitMap("sf-check-map");}}
});
/* ===== END SORA FLOWERS UPGRADE ===== */

async function sfLoadCatalog(){
 try{
  const [pr,cr,cfg]=await Promise.all([
   fetch(SF_API+"/api/products",{cache:"no-store"}).then(r=>r.ok?r.json():null),
   fetch(SF_API+"/api/categories",{cache:"no-store"}).then(r=>r.ok?r.json():null),
   fetch(SF_API+"/api/shop-settings",{cache:"no-store"}).then(r=>r.ok?r.json():null)
  ]);
  if(pr&&Array.isArray(pr.items)){sfRegisterI18n(pr.items);
   const oldCart=sfCartByName(),oldFav=sfFavByName();
   const oldItems=new Map(S.items.map(x=>[x.name,x]));
   const nextItems=[],nextCart={},nextFav={};
   for(const x of pr.items){
    const source=x.source_name||x.name;
    const prev=oldItems.get(source)||oldItems.get(x.name)||{};
    const item={...prev,id:x.id,name:x.name,price:Number(x.price)||0,cat:x.category||x.cat||"",desc:x.description||x.desc||"",out:!!x.out,wt:x.wt||"",tp:x.tp||"",lt:Number(x.lt)||0,df:Number(x.df)||0,tx:!!x.tx};
    if(x.img)item.img=x.img;
    const idx=nextItems.length;nextItems.push(item);
    const q=Number(oldCart[source]||oldCart[x.name]||0);if(q>0)nextCart[idx]=q;
    if(oldFav.includes(source)||oldFav.includes(x.name))nextFav[idx]=true;
   }
   S.items=nextItems;cart=nextCart;fav=nextFav;persistCart();
   try{localStorage.setItem("sf_fav",JSON.stringify(fav))}catch(e){}
  }
  if(cr&&Array.isArray(cr.items))cr.items.forEach(x=>{if(x&&!CATS.includes(x))CATS.push(x)});
  if(cfg&&cfg.delivery_fees){sfDeliveryFees={...sfDeliveryFees,...cfg.delivery_fees};sfDeliveryLabels={...sfDeliveryLabels,...(cfg.delivery_labels||{})}}if(cfg&&cfg.payment_card)sfCard=cfg.payment_card;if(cfg&&cfg.visual_search)sfVS=true;
 }catch(e){console.warn("Server catalog sync unavailable; embedded catalog retained",e)}
 render();
}
render();
sfLoadCatalog().then(()=>sfLoadState()).then(()=>sfDeepLink());
if(window.claude)claude.use("user").then(u=>{if(u&&u.canEdit()){canEdit=true;render()}}).catch(()=>{});
// Admin editing is not exposed through a public URL hash. Production admin access must use authenticated server-side roles.
addEventListener("scroll",()=>{if(view==="co"||sel>=0)return;const e=$("#cat");if(!e)return;const t=scrollY>e.offsetTop-260?"cat":"home";if(t!==tab){tab=t;const d=$(".dock");if(d)d.outerHTML=dock(Object.values(cart).reduce((a,b)=>a+b,0))}},{passive:true});

/* ===== SORA v7: tezlik, parashyut animatsiyasi, pastki bar indikatori ===== */
;(()=>{
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const hap=(k,v)=>{try{const h=tgApp&&tgApp.HapticFeedback;if(h)k==='n'?h.notificationOccurred(v):h.impactOccurred(v)}catch(e){}};
const cnt=()=>Object.values(cart).reduce((a,b)=>a+b,0);
const CHUTE='<svg class="sf-chute" viewBox="0 0 80 60" aria-hidden="true"><path d="M4 34C4 14 20 3 40 3s36 11 36 31c-5-5-11-5-18 0-6-5-12-5-18 0-6-5-12-5-18 0-7-5-13-5-18 0z" fill="#f6d9cc" stroke="#c97b63" stroke-width="2"/><path d="M8 34 32 58M40 34v24M72 34 48 58" stroke="#8a6a58" stroke-width="1.4" fill="none"/></svg>';

/* 1) Serverga saqlash: har bosishda emas, 0.8 s tinchlikdan keyin */
const _push=sfPushState;let pt=0;
sfPushState=()=>{clearTimeout(pt);pt=setTimeout(()=>{pt=0;_push()},800);return Promise.resolve(true)};
const flush=()=>{if(pt){clearTimeout(pt);pt=0;_push()}};
addEventListener('pagehide',flush);document.addEventListener('visibilitychange',()=>{if(document.hidden)flush()});

/* 2) Buyurtma tugmasi: ikki marta bosishdan himoya */
const _send=send;let sending=false;
send=async function(){if(sending)return;sending=true;
 document.querySelectorAll('[data-a="send"]').forEach(b=>{b.disabled=true;b.dataset.t=b.textContent;b.textContent='Yuborilmoqda…'});
 try{await _send()}finally{sending=false;document.querySelectorAll('[data-a="send"]').forEach(b=>{b.disabled=false;if(b.dataset.t)b.textContent=b.dataset.t})}};

/* 3) Qisman yangilash: butun sahifani qayta chizmaydi */
function syncUI(i){
 const q=cart[i]||0;
 document.querySelectorAll('.add[data-i="'+i+'"]').forEach(b=>{b.classList.remove('done');b.innerHTML=q?String(q):ic('plus')});
 document.querySelectorAll('.hr[data-i="'+i+'"]').forEach(b=>b.classList.toggle('on',!!fav[i]));
 const n=cnt();
 document.querySelectorAll('.sf-tab[data-a="co"] .sf-tab-icon').forEach(w=>{let b=w.querySelector('.sf-cart-badge');
  if(n){if(!b){b=document.createElement('b');b.className='sf-cart-badge';w.appendChild(b)}b.textContent=n>99?'99+':n}else if(b)b.remove()});
 const qa=document.querySelector('.qa button[data-a="co"] span');if(qa)qa.textContent='Savat'+(n?' · '+n:'');
}

/* 4) Animatsiyalar */
function petals(x,y,n){if(RM)return;n=n||7;for(let k=0;k<n;k++){const p=document.createElement('i');p.className='sf-petal';document.body.appendChild(p);
 const a=Math.PI*2*k/n+Math.random()*.6,d=26+Math.random()*26;
 p.animate([{transform:'translate('+x+'px,'+y+'px) scale(1) rotate(0deg)',opacity:1},{transform:'translate('+(x+Math.cos(a)*d)+'px,'+(y+Math.sin(a)*d-10)+'px) scale(.3) rotate('+((Math.random()-.5)*240)+'deg)',opacity:0}],{duration:650,easing:'cubic-bezier(.2,.7,.3,1)'}).onfinish=()=>p.remove()}}
function bump(tg){if(!tg)return;hap('i','medium');if(RM)return;
 tg.animate([{transform:'scale(1)'},{transform:'scale(1.4,.75)'},{transform:'scale(.88,1.18)'},{transform:'scale(1)'}],{duration:460,easing:'ease-out'});
 const b=tg.querySelector('.sf-cart-badge');if(b)b.animate([{transform:'scale(.3)'},{transform:'scale(1.5)'},{transform:'scale(1)'}],{duration:420,easing:'cubic-bezier(.3,1.6,.5,1)'})}
function fly(btn){
 const card=btn.closest('.card'),img=card&&card.querySelector('.im img'),tg=document.querySelector('.sf-tab[data-a="co"] .sf-tab-icon');
 if(!tg)return;
 if(RM||!img){bump(tg);return}
 const r=img.getBoundingClientRect(),t=tg.getBoundingClientRect();
 const x0=r.left+r.width/2,y0=r.top+r.height/2,x2=t.left+t.width/2,y2=t.top+t.height/2;
 const x1=(x0+x2)/2+(Math.random()-.5)*90,y1=Math.min(y0,y2)-150;
 const el=document.createElement('div');el.className='sf-fly';
 el.innerHTML=CHUTE+'<img alt="" src="'+esc(img.currentSrc||img.src)+'">';document.body.appendChild(el);
 const N=24,fr=[];
 for(let k=0;k<=N;k++){const u=k/N,e=u*u*(3-2*u),m=1-e;
  const x=m*m*x0+2*m*e*x1+e*e*x2,y=m*m*y0+2*m*e*y1+e*e*y2;
  fr.push({offset:u,opacity:u>.9?Math.max(0,1-(u-.9)*10):1,transform:'translate('+(x-28)+'px,'+(y-28)+'px) rotate('+(Math.sin(u*Math.PI*3)*(1-u)*16)+'deg) scale('+(1-.68*e)+')'})}
 el.animate(fr,{duration:1000,easing:'linear',fill:'both'}).onfinish=()=>{el.remove();bump(tg);const b=tg.getBoundingClientRect();petals(b.left+b.width/2,b.top+b.height/2,6)};
}

/* 5) Tez yo'l: katalogda savatga qo'shish va sevimli */
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-a]');if(!b)return;
 const a=b.dataset.a,i=b.dataset.i;
 if(a!=='p'&&a!=='h')return;
 if(view!==''||sel>=0||canEdit)return;
 e.stopImmediatePropagation();e.stopPropagation();
 if(a==='p'){cart[i]=(cart[i]||0)+1;persistCart();sfPushState();syncUI(i);hap('i','light');fly(b)}
 else{fav[i]=!fav[i];try{localStorage.setItem('sf_fav',JSON.stringify(fav))}catch(_){}
  sfPushState();syncUI(i);
  if(fav[i]){hap('i','light');const r=b.getBoundingClientRect();petals(r.left+r.width/2,r.top+r.height/2,7)}
  else if(flt==='♥'){const g=$('#gw');if(g)g.innerHTML=gridH()}}
},true);

/* 6) Pastki bar: "suyuq" indikator */
let lastX=null,raf=0;
function ind(){
 const d=document.querySelector('.sf-dock');if(!d)return;
 const act=d.querySelector('.sf-tab.is-active');if(!act)return;
 let p=d.querySelector('.sf-ind');if(!p){p=document.createElement('span');p.className='sf-ind';d.prepend(p)}
 const dr=d.getBoundingClientRect(),ar=act.getBoundingClientRect(),x=ar.left-dr.left+3;
 p.style.width=(ar.width-6)+'px';
 if(lastX!==null&&Math.abs(lastX-x)>1&&!RM)p.animate([{transform:'translateX('+lastX+'px) scaleX(1.12)'},{transform:'translateX('+x+'px) scaleX(1)'}],{duration:440,easing:'cubic-bezier(.3,1.35,.5,1)'});
 p.style.transform='translateX('+x+'px)';lastX=x;
}
new MutationObserver(()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(ind)}).observe(document.getElementById('app'),{childList:true,subtree:true});
ind();

/* 7) Birinchi ochilishda kartalar sekin paydo bo'ladi (keyingi chizishlarda takrorlanmaydi) */
if(!RM){document.body.classList.add('sf-boot');setTimeout(()=>document.body.classList.remove('sf-boot'),1300)}
})();

/* ===== SORA v8: tillar (UZ/RU/EN), ob-havo, karta orqali to'lov ===== */
let sfCard={number:"",holder:""};
const SFL=window.SF_I18N||{PH:[],CAT:[]};
const nz=s=>String(s).replace(/[\u02bb\u02bc\u2018\u2019\u00b4`]/g,"'");
let sfLang=(()=>{try{const s=localStorage.getItem("sf_lang");if(s==="uz"||s==="ru"||s==="en")return s}catch(e){}
 let c="uz";try{c=((tgApp&&tgApp.initDataUnsafe&&tgApp.initDataUnsafe.user&&tgApp.initDataUnsafe.user.language_code)||"uz").slice(0,2).toLowerCase()}catch(e){}
 return c==="ru"?"ru":c==="en"?"en":"uz"})();
const sfPH={ru:new Map(),en:new Map()};let sfKeys={ru:null,en:null};const sfCache=new Map();
function sfAddPh(uz,ru,en){if(!uz)return;const k=nz(uz).trim();if(!k)return;if(ru)sfPH.ru.set(k,ru);if(en)sfPH.en.set(k,en);sfKeys={ru:null,en:null};sfCache.clear()}
SFL.PH.forEach(p=>sfAddPh(p[0],p[1],p[2]));
SFL.CAT.forEach(c=>{sfAddPh(c[0],c[2],c[3]);sfAddPh(c[1],c[4],c[5])});
function sfRegisterI18n(items){(items||[]).forEach(x=>{sfAddPh(x.name,x.name_ru,x.name_en);sfAddPh(x.description,x.description_ru,x.description_en)})}
const isL=ch=>!!ch&&/\p{L}/u.test(ch);
function sfTr(s){
 if(sfLang==="uz")return s;
 const lead=s.match(/^\s*/)[0],trail=s.match(/\s*$/)[0],core=nz(s).trim();if(!core)return s;
 const ck=sfLang+"|"+core;if(sfCache.has(ck))return lead+sfCache.get(ck)+trail;
 const m=sfPH[sfLang];let out;
 if(m.has(core))out=m.get(core);
 else{
  if(!sfKeys[sfLang])sfKeys[sfLang]=[...m.keys()].sort((a,b)=>b.length-a.length);
  out=core;
  for(const k of sfKeys[sfLang]){
   let from=0,i;
   while((i=out.indexOf(k,from))>=0){
    const a=out[i-1],b=out[i+k.length];
    if(isL(a)&&isL(k[0])||isL(b)&&isL(k[k.length-1])){from=i+k.length;continue}
    const rep=m.get(k);out=out.slice(0,i)+rep+out.slice(i+k.length);from=i+rep.length}
  }
 }
 sfCache.set(ck,out);return lead+out+trail}
const SF_SKIP=/^(SCRIPT|STYLE|TEXTAREA|NOSCRIPT)$/;
function sfTrTree(root){
 if(sfLang==="uz"||!root)return;
 if(root.nodeType===3){const p=root.parentNode;if(!p||SF_SKIP.test(p.nodeName)||(p.closest&&p.closest("[data-notr]")))return;const v=root.nodeValue;if(v.trim()){const t=sfTr(v);if(t!==v)root.nodeValue=t}return}
 if(root.nodeType!==1||SF_SKIP.test(root.nodeName)||(root.closest&&root.closest("[data-notr]")))return;
 const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>{const p=n.parentNode;return(!p||SF_SKIP.test(p.nodeName)||p.closest("[data-notr]"))?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT}});
 const nodes=[];while(w.nextNode())nodes.push(w.currentNode);
 nodes.forEach(n=>{const v=n.nodeValue;if(v.trim()){const t=sfTr(v);if(t!==v)n.nodeValue=t}});
 const els=root.querySelectorAll?[...root.querySelectorAll("[placeholder],[title],[aria-label],[alt]")]:[];if(root.matches&&root.matches("[placeholder],[title],[aria-label],[alt]"))els.push(root);
 els.forEach(e=>{if(e.closest("[data-notr]"))return;["placeholder","title","aria-label","alt"].forEach(a=>{const v=e.getAttribute(a);if(v){const t=sfTr(v);if(t!==v)e.setAttribute(a,t)}})})}

/* --- ob-havo (Open-Meteo, Toshkent) --- */
const WXC=[[[0],"Ochiq","Ясно","Clear","☀️"],[[1],"Asosan ochiq","Преимущественно ясно","Mostly clear","🌤️"],[[2],"Yarim bulutli","Переменная облачность","Partly cloudy","⛅"],[[3],"Bulutli","Пасмурно","Overcast","☁️"],[[45,48],"Tuman","Туман","Fog","🌫️"],[[51,53,55,56,57],"Yengil yomg‘ir","Морось","Drizzle","🌦️"],[[61,63,65,66,67,80,81,82],"Yomg‘ir","Дождь","Rain","🌧️"],[[71,73,75,77,85,86],"Qor","Снег","Snow","❄️"],[[95,96,99],"Momaqaldiroq","Гроза","Thunderstorm","⛈️"]];
const WXI={uz:1,ru:2,en:3};
let sfWx=null;
function wxInfo(c){return WXC.find(x=>x[0].includes(c))||WXC[3]}
function wxTip(){const t=sfWx.temp,c=sfWx.code,i=WXI[sfLang];
 const T={hot:["Issiq kun: gullarni ertalab yoki kechqurun sug‘oring, to‘g‘ri quyoshdan uzoqroq tuting.","Жаркий день: поливайте растения утром или вечером, держите подальше от прямого солнца.","Hot day: water your plants in the morning or evening and keep them out of direct sun."],
  cold:["Sovuq kun: gullarni derazadan uzoqroq, iliq joyda saqlang va sug‘orishni kamaytiring.","Холодный день: держите растения подальше от окна в тепле и поливайте реже.","Cold day: keep plants away from the window in a warm spot and water less."],
  rain:["Yog‘ingarchilik: namlik yuqori, sug‘orishdan oldin tuproqni tekshiring.","Осадки: влажность высокая, перед поливом проверьте почву.","Wet weather: humidity is high, check the soil before watering."],
  ok:["Qulay ob-havo — o‘simliklar uchun ajoyib kun!","Хорошая погода — отличный день для растений!","Pleasant weather — a great day for plants!"]};
 const k=[51,53,55,56,57,61,63,65,66,67,71,73,75,77,80,81,82,85,86,95,96,99].includes(c)?"rain":t>=32?"hot":t<=5?"cold":"ok";return T[k][i-1]}
function paintWx(){const b=document.querySelector(".sf-wx");if(!b)return;if(!sfWx){b.style.display="none";return}
 const i=wxInfo(sfWx.code);b.style.display="";b.querySelector(".sf-wx-i").textContent=i[4];b.querySelector(".sf-wx-t").textContent=(sfWx.temp>0?"+":"")+sfWx.temp+"°"}
async function sfLoadWx(){
 try{const c=JSON.parse(localStorage.getItem("sf_wx")||"null");if(c&&Date.now()-c.t<1800000){sfWx=c;paintWx();return}}catch(e){}
 try{const r=await fetch("https://api.open-meteo.com/v1/forecast?latitude=41.2995&longitude=69.2401&current=temperature_2m,weather_code&timezone=Asia%2FTashkent");const j=await r.json();
  if(j&&j.current){sfWx={t:Date.now(),temp:Math.round(j.current.temperature_2m),code:j.current.weather_code};try{localStorage.setItem("sf_wx",JSON.stringify(sfWx))}catch(e){}paintWx()}}catch(e){}}
let wxTimer=0;
function sfShowWx(){const pop=document.querySelector(".sf-wx-pop");if(!pop||!sfWx)return;const i=wxInfo(sfWx.code),L=WXI[sfLang],city=["Toshkent","Ташкент","Tashkent"][L-1];
 pop.textContent=city+": "+(sfWx.temp>0?"+":"")+sfWx.temp+"°C, "+i[L]+". "+wxTip();pop.hidden=false;clearTimeout(wxTimer);wxTimer=setTimeout(()=>{pop.hidden=true},7000)}

/* --- til tugmalari va ob-havo belgisi --- */
function sfLangBtns(){return ["uz","ru","en"].map(l=>'<button type="button" data-lang="'+l+'" class="'+(l===sfLang?"on":"")+'">'+l.toUpperCase()+'</button>').join("")}
function ensureTools(){
 const h=document.querySelector("header .top2");
 if(h&&!h.querySelector(".sf-tools")){const d=document.createElement("div");d.className="sf-tools";d.setAttribute("data-notr","1");
  d.innerHTML='<button class="sf-wx" type="button" aria-label="Weather" style="display:none"><span class="sf-wx-i"></span><b class="sf-wx-t"></b></button><div class="sf-lang" role="group" aria-label="Language">'+sfLangBtns()+'</div><div class="sf-wx-pop" hidden></div>';
  h.appendChild(d);paintWx()}
 const p=document.querySelector(".sf-profile");
 if(p&&!p.querySelector(".sf-lang-row")){const d=document.createElement("div");d.className="sf-lang-row";d.innerHTML='<span>Til</span><div class="sf-lang" role="group" data-notr="1">'+sfLangBtns()+'</div>';p.insertBefore(d,p.firstChild)}}
function sfSetLang(l){if(l===sfLang)return;sfLang=l;try{localStorage.setItem("sf_lang",l)}catch(e){}
 document.documentElement.lang=l;sfCache.clear();render();ensureTools();paintWx()}
document.addEventListener("click",e=>{
 const lb=e.target.closest("[data-lang]");if(lb){sfSetLang(lb.dataset.lang);return}
 if(e.target.closest(".sf-wx")){sfShowWx();return}
 const cp=e.target.closest("[data-copy]");if(cp){const v=cp.dataset.copy;const done=()=>{cp.textContent="Nusxalandi ✓";try{tgApp.HapticFeedback.notificationOccurred("success")}catch(_){}setTimeout(()=>{cp.textContent="Nusxalash"},1600)};
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(v).then(done,()=>{sfCopyFb(v);done()});else{sfCopyFb(v);done()}return}
 if(e.target.closest("[data-proofrm]")){F.proof="";const b=$("#sf-proofbox");if(b)b.innerHTML=sfProofHTML();return}
});
function sfCopyFb(v){const t=document.createElement("textarea");t.value=v;t.setAttribute("readonly","");t.style.cssText="position:fixed;opacity:0";document.body.appendChild(t);t.select();try{document.execCommand("copy")}catch(e){}t.remove()}

/* --- karta orqali to'lov: rekvizit + skrinshot --- */
function sfShrink(file,max,q){return new Promise((ok,no)=>{const u=URL.createObjectURL(file),im=new Image();
 im.onload=()=>{let w=im.naturalWidth,h=im.naturalHeight;const k=Math.min(1,max/Math.max(w,h));w=Math.round(w*k);h=Math.round(h*k);
  const c=document.createElement("canvas");c.width=w;c.height=h;const x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,w,h);x.drawImage(im,0,0,w,h);URL.revokeObjectURL(u);
  let d=c.toDataURL("image/jpeg",q);for(const qq of [.7,.6,.5]){if(d.length<2400000)break;d=c.toDataURL("image/jpeg",qq)}ok(d)};
 im.onerror=()=>{URL.revokeObjectURL(u);no(new Error("Rasmni o‘qib bo‘lmadi"))};im.src=u})}
document.addEventListener("change",async e=>{
 if(!e.target||e.target.id!=="sf-proof")return;const f=e.target.files&&e.target.files[0];if(!f)return;
 try{F.proof=await sfShrink(f,1600,.82);const b=$("#sf-proofbox");if(b)b.innerHTML=sfProofHTML();try{tgApp.HapticFeedback.notificationOccurred("success")}catch(_){}}
 catch(err){toast(err.message||"Rasmni o‘qib bo‘lmadi")}e.target.value=""});
function sfProofHTML(){return F.proof?'<img class="sf-proof-img" src="'+F.proof+'" alt=""><div class="sf-proof-ok">Skrinshot biriktirildi ✓</div><div class="sf-proof-act"><label class="sf-btn2" for="sf-proof">Almashtirish</label><button type="button" class="sf-btn2" data-proofrm="1">Olib tashlash</button></div>':'<label class="sf-upload" for="sf-proof">📎 To‘lov skrinshotini biriktirish</label>'}
function sfPayBlock(){
 const card=(F.pay||"cash")==="card_transfer";
 let h='<label>To‘lov usuli</label><select data-f="pay"><option value="cash" '+(!card?'selected':'')+'>Yetkazilganda naqd</option><option value="card_transfer" '+(card?'selected':'')+'>Karta orqali to‘lov (skrinshot bilan)</option></select>';
 if(!card)return h;
 if(!sfCard.number)return h+'<p class="sf-muted">Rekvizitlar yuklanmadi — operator bilan bog‘laning</p>';
 const fee=(sfDeliveryFees[F.delivery_method||"standard"]||sfDeliveryFees.standard),sum=total()+fee,raw=String(sfCard.number).replace(/\D/g,"");
 h+='<div class="sf-paycard"><div class="sf-pc-top"><span>Karta raqami</span><b>💳</b></div><div class="sf-pc-num" data-notr="1">'+esc(String(sfCard.number))+'</div><div class="sf-pc-row"><div><small>Karta egasi</small><b data-notr="1">'+esc(sfCard.holder)+'</b></div><button type="button" class="sf-copy" data-copy="'+raw+'">Nusxalash</button></div></div>'
  +'<div class="sf-pay-sum"><span>To‘lov summasi</span><b>'+fmt(sum)+'</b></div>'
  +'<ol class="sf-steps"><li>Raqamni nusxalang va qulay ilova (Payme, Click, Uzum, bank ilovasi) orqali to‘lang.</li><li>To‘lov chekining skrinshotini oling.</li><li>Skrinshotni pastda biriktiring va buyurtmani yuboring.</li></ol>'
  +'<input type="file" id="sf-proof" accept="image/*" hidden><div id="sf-proofbox">'+sfProofHTML()+'</div>'
  +'<p class="sf-muted">Skrinshot admin guruhiga yuboriladi va operator to‘lovni tasdiqlaydi.</p>';
 return h}
function sfDeliveryNote(){
 if((F.delivery_method||"standard")==="bts")return '<p class="sf-muted">BTS pochta butun O‘zbekiston bo‘ylab yetkazadi. Narx hudud va og‘irlikka qarab o‘zgarishi mumkin — aniq narxni <a href="https://bts.uz/uz/calculate" target="_blank" rel="noopener">bts.uz/calculate</a> sahifasida ko‘ring. Do‘kon belgilagan narx: '+fmt(sfDeliveryFees.bts)+'</p>';
 return '<p class="sf-muted">Yetkazib berish faqat Toshkent shahri bo‘yicha.</p>'}

/* --- tarjimani avtomatik qo'llash (har bir render va toast uchun) --- */
(()=>{
 let busy=false,q=new Set(),raf=0;
 const flush=()=>{raf=0;if(busy)return;busy=true;try{ensureTools();if(sfLang!=="uz"){q.forEach(n=>{if(n.isConnected)sfTrTree(n)})}}finally{q.clear();mo.takeRecords();busy=false}};
 const mo=new MutationObserver(ms=>{if(busy)return;ms.forEach(m=>{if(m.type==="characterData")q.add(m.target);else m.addedNodes.forEach(n=>q.add(n))});if(!raf)raf=requestAnimationFrame(flush)});
 mo.observe(document.body,{childList:true,subtree:true,characterData:true});
 document.documentElement.lang=sfLang;ensureTools();sfTrTree(document.body);sfLoadWx();
})();

/* ===== SORA v10: rasm bo'yicha qidiruv + mahsulotni havola orqali ochish ===== */
let sfVS=false;
const VS={img:"",res:null};
function sfDeepLink(){try{const p=new URLSearchParams(location.search).get("p");if(!p)return;const i=S.items.findIndex(x=>x.id===p);if(i>=0){sel=i;view="";render();scrollTo(0,0)}}catch(e){}}
function vsPost(path,body){return fetch(SF_API+path,{method:"POST",headers:{"Content-Type":"application/json","X-Telegram-Init-Data":(tgApp&&tgApp.initData)||""},body:JSON.stringify(body)}).then(async r=>{let d={};try{d=await r.json()}catch(e){}if(!r.ok)throw new Error(typeof d.detail==="string"?d.detail:"Server xatosi ("+r.status+")");return d})}
function vsShow(html){let o=$("#sf-vs");if(!o){o=document.createElement("div");o.id="sf-vs";o.className="sf-vs";o.innerHTML='<div class="sf-vs-bg" data-vs="close"></div><div class="sf-vs-sheet"><button class="sf-vs-x" type="button" data-vs="close" aria-label="Yopish">✕</button><div id="sf-vs-body"></div></div>';document.body.appendChild(o)}$("#sf-vs-body").innerHTML=html;o.style.display="block"}
function vsClose(){const o=$("#sf-vs");if(o)o.style.display="none"}
function vsCard(it,tag){const i=S.items.findIndex(x=>x.id===it.id);return '<button type="button" class="sf-vs-card" data-vs="view" data-id="'+esc(it.id)+'"><span class="sf-vs-im">'+(it.img?'<img src="'+esc(IMGSRC(it.img))+'" alt="'+esc(it.name)+'" loading="lazy">':'🌿')+'</span><span class="sf-vs-in"><b>'+esc(it.name)+'</b><small>'+(it.price?fmt(it.price):'')+'</small><i class="sf-vs-tag '+(it.out?'out':tag)+'">'+(it.out?'Tugagan':(tag==='ex'?'Aynan shu':'O‘xshash'))+'</i></span></button>'}
function vsRender(d){
 const H={exact:"✅ Bizda bor!",similar:"🌿 Aynan shunday emas, lekin shu turdagi gullar bor",sold_out:"⏳ Bu gul bizda bor, lekin hozir tugagan",none:"😔 Afsus, hozir bunday gul yo‘q",not_plant:"🤔 Rasmda gul yoki o‘simlik ko‘rinmadi",limited:"⏱ Qidiruv limiti tugadi, birozdan keyin urinib ko‘ring",error:"⚠️ Qidiruv vaqtincha ishlamayapti",disabled:"⚠️ Qidiruv vaqtincha o‘chirilgan"};
 const items=(d.items||[]).map((it,k)=>vsCard(it,(d.status==="exact"&&k===0)?'ex':'sm')).join("");
 let act="";
 if(d.status==="sold_out"&&d.items&&d.items[0])act+='<button type="button" class="sf-vs-btn" data-vs="wait" data-id="'+esc(d.items[0].id)+'">🔔 Kelganda xabar bering</button>';
 if(d.status!=="exact"&&d.status!=="not_plant")act+='<button type="button" class="sf-vs-btn" data-vs="lead">📨 Operatorga yuborish</button>';
 act+='<button type="button" class="sf-vs-btn g" data-vs="again">📷 Boshqa rasm</button>';
 vsShow('<h3 class="sf-vs-h">'+(H[d.status]||H.error)+'</h3>'+(d.label?'<p class="sf-vs-lb" data-notr="1">'+esc(d.label)+'</p>':'')+'<div class="sf-vs-list">'+items+'</div><div class="sf-vs-act">'+act+'</div><div id="sf-vs-msg"></div>')}
async function vsRun(file){
 vsShow('<div class="sf-vs-load"><div class="sf-vs-spin"></div><p>Rasm ko‘rib chiqilmoqda…</p></div>');
 try{VS.img=await sfShrink(file,1280,.82);const d=await vsPost("/api/visual-search",{image:VS.img,lang:sfLang});VS.res=d;vsRender(d);try{tgApp.HapticFeedback.notificationOccurred(d.status==="exact"?"success":"warning")}catch(_){}}
 catch(e){vsShow('<h3 class="sf-vs-h">⚠️ Qidiruv vaqtincha ishlamayapti</h3><p class="sf-vs-lb" data-notr="1">'+esc(e.message||"")+'</p><div class="sf-vs-act"><button type="button" class="sf-vs-btn g" data-vs="again">📷 Boshqa rasm</button></div>')}}
function ensureCam(){
 if(!sfVS||document.querySelector(".sf-vsbar"))return;const h=document.querySelector("header");if(!h)return;
 const b=document.createElement("button");b.type="button";b.className="sf-vsbar";b.setAttribute("data-vs","open");
 b.innerHTML='<span class="sf-vs-ic">📷</span><span class="sf-vs-tx"><b>Rasm bilan qidirish</b><small>Yoqqan gulingiz rasmini yuklang — topib beramiz</small></span><span class="sf-vs-ar">›</span>';
 h.insertAdjacentElement("afterend",b);sfTrTree(b)}
const _ensureTools=ensureTools;ensureTools=function(){_ensureTools();ensureCam()};
(()=>{
 const inp=document.createElement("input");inp.type="file";inp.id="sf-vs-file";inp.accept="image/*";inp.hidden=true;document.body.appendChild(inp);
 inp.addEventListener("change",()=>{const f=inp.files&&inp.files[0];inp.value="";if(f)vsRun(f)});
 document.addEventListener("click",async e=>{const b=e.target.closest("[data-vs]");if(!b)return;const a=b.dataset.vs;
  if(a==="open"||a==="again"){if(!(tgApp&&tgApp.initData)){toast("Telegram ichida oching");return}inp.click()}
  else if(a==="close")vsClose();
  else if(a==="view"){const i=S.items.findIndex(x=>x.id===b.dataset.id);vsClose();if(i>=0){sel=i;view="";render();scrollTo(0,0)}}
  else if(a==="lead"){b.disabled=true;try{await vsPost("/api/visual-search/lead",{search_id:VS.res.search_id,image:VS.img});$("#sf-vs-msg").innerHTML='<p class="sf-vs-ok">✅ Rasm operatorga yuborildi. Tez orada bog‘lanamiz.</p>';b.style.display="none"}catch(err){b.disabled=false;toast(err.message)}}
  else if(a==="wait"){b.disabled=true;try{await vsPost("/api/visual-search/waitlist",{product_id:b.dataset.id,lang:sfLang});$("#sf-vs-msg").innerHTML='<p class="sf-vs-ok">🔔 Gul kelganda sizga xabar beramiz.</p>';b.style.display="none"}catch(err){b.disabled=false;toast(err.message)}}
 });
 ensureCam();
})();
