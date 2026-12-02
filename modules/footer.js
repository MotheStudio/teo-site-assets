/* TEO footer v1.1, moved 2026-12-02 from Tilda T131 blocks (16 identical copies, one per page) to GitHub MotheStudio/teo-site-assets, served by jsDelivr.
   The Tilda block now holds only the <script src> line, at the same place on the page. This file runs there synchronously, like the old inline code:
   it inserts each <style> right before its own <script> tag, in the original order, then runs each part in turn.
   One orange (2026-12-02): the dark orange #B8461C in the styles is written as the brand #D65323 (the "one orange" script used to swap it at runtime). Notes below still mention #B8461C where they describe the old design. */
(function(){
var S=document.currentScript,P=S&&S.parentNode;
function __teoCss(c){var e=document.createElement("style");e.textContent=c;if(P)P.insertBefore(e,S);else document.head.appendChild(e)}
/* RU: TEO footer v1.1 · все страницы с футером, один блок вместо семи. Части идут подряд, у каждой ниже своё описание: footer row v1.5 · footer type v1.2 · footer letters v4.2 · newsletter errors v1.3 · footer legal links v1.1 · footer phone v1.1 · footer newsletter v1.0. Правим на Home, обновляем запись «TEO footer» в библиотеке блоков и заменяем копии на страницах.
     EN: TEO footer v1.1 · every page with the footer, one block instead of seven. The parts follow one another, each with its own description below: footer row v1.5 · footer type v1.2 · footer letters v4.2 · newsletter errors v1.3 · footer legal links v1.1 · footer phone v1.1 · footer newsletter v1.0. Edit on Home, sync the "TEO footer" entry in the block library and replace the copies on the pages. */
/* RU: TEO footer row v1.5 · все страницы, нижняя строка футера: © слева, ссылки Privacy / Cookie / Terms и «Site by» справа, собирается кодом поверх Zero футера; в узкой строке ссылки встают колонкой. На телефоне линия и строка © не налезают на большой логотип TEO: пока его картинка не загрузилась, высота берётся по пропорциям 1034×352; строка пересчитывается после загрузки и когда футер подходит к экрану.
     EN: TEO footer row v1.5 · every page, the footer bottom row: © on the left, the Privacy / Cookie / Terms links and "Site by" on the right, built by code over the footer Zero; in a short row the links go into a column. On phones the rule and the © row never overlap the big TEO wordmark: until its image has loaded the height comes from its 1034×352 proportions; the row is placed again after load and when the footer comes near the screen. */
__teoCss("\nhtml.teo-fr-on .tn-elem[data-elem-id=\"1794500900000000029\"],html.teo-fr-on .tn-elem[data-elem-id=\"1794500900000000030\"],html.teo-fr-on .tn-elem[data-elem-id=\"1794500900000000031\"],html.teo-fr-on .tn-elem[data-elem-id=\"1794500900000000032\"],html.teo-fr-on .tn-elem[data-elem-id=\"1794500900000000033\"]{visibility:hidden!important;pointer-events:none!important}\n.teo-fr{position:absolute;z-index:5;display:flex;flex-wrap:wrap;align-items:flex-start;column-gap:40px;row-gap:8px;margin:0;font:400 14px/18px 'Work Sans',var(--t-text-font,Arial),sans-serif;color:#fefcf6;-webkit-font-smoothing:antialiased}\n.teo-fr *{box-sizing:border-box}\n.teo-fr:not(.is-col){flex-wrap:nowrap;justify-content:flex-end}\n.teo-fr:not(.is-col) .teo-fr__copy{position:absolute;left:0;top:0}\n.teo-fr__copy{margin:0;white-space:nowrap;transition:opacity .42s cubic-bezier(.45,0,.55,1) .27s}/* comes back when the last link is half gone */\n.teo-fr.is-crowded .teo-fr__copy{opacity:0;pointer-events:none;transition:opacity .45s cubic-bezier(.22,1,.36,1) 0s}\n.teo-fr__right{display:flex;align-items:flex-start;column-gap:40px;margin-left:auto}\n.teo-fr__grp{display:flex;flex-direction:row-reverse;align-items:flex-start}\n.teo-fr__btn{appearance:none;-webkit-appearance:none;background:none;border:0;margin:0;padding:0;position:relative;font:inherit;color:inherit;cursor:pointer;white-space:nowrap;text-decoration:none;border-radius:2px}\n.teo-fr a{color:inherit;text-decoration:none;white-space:nowrap;position:relative;border-radius:2px;transition:color .2s cubic-bezier(.22,1,.36,1)}\n@media(hover:hover){.teo-fr a:hover{color:#fff3c0}}.teo-fr a:focus-visible{color:#fff3c0}\n/* 44 px tap area without growing the focus ring */\n.teo-fr__btn::after,.teo-fr a::after{content:'';position:absolute;left:-4px;right:-4px;top:-13px;bottom:-13px}\n.teo-fr__btn:hover,.teo-fr a:hover,.teo-fr__btn[aria-expanded=\"true\"]{text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:3px}\n.teo-fr__btn:focus-visible,.teo-fr a:focus-visible{outline:2px solid #fefcf6;outline-offset:3px}\n.teo-fr__more{display:grid;grid-template-columns:0fr;visibility:hidden;transition:grid-template-columns .42s cubic-bezier(.45,0,.55,1),visibility 0s linear .42s}\n/* close: farthest link first, 40 ms apart, 300 ms each (420 ms in all), back toward the word, ease-in-out; open: nearest first, 50 ms apart, 450 ms ease-out */\n.teo-fr__list li{opacity:0;transform:translate3d(6px,0,0);transition:opacity .3s cubic-bezier(.45,0,.55,1),transform .3s cubic-bezier(.45,0,.55,1);transition-delay:calc(var(--j,0)*40ms)}\n.teo-fr__grp.is-open .teo-fr__list li{opacity:1;transform:none;transition-duration:.45s;transition-timing-function:cubic-bezier(.22,1,.36,1);transition-delay:calc(var(--i,0)*50ms)}\n.teo-fr__more>div{overflow:hidden;min-width:0}\n.teo-fr__list{display:flex;column-gap:24px;margin:0;padding:0 24px 0 0;list-style:none;white-space:nowrap}\n.teo-fr__list li{margin:0;padding:0}\n.teo-fr__list a,.teo-fr__list span{display:inline-block}\n.teo-fr__credit{margin:0;white-space:nowrap}\n.teo-fr__grp.is-open .teo-fr__more{grid-template-columns:1fr;visibility:visible;transition:grid-template-columns .45s cubic-bezier(.22,1,.36,1),visibility 0s}\n/* column mode (short rows): links drop under the word */\n.teo-fr.is-col .teo-fr__grp{position:relative;flex-direction:row}\n.teo-fr.is-col .teo-fr__more{position:absolute;left:0;top:18px;width:max-content;grid-template-columns:none;grid-template-rows:0fr;transition:grid-template-rows .36s cubic-bezier(.45,0,.55,1),visibility 0s linear .36s}\n.teo-fr.is-col .teo-fr__grp.is-open .teo-fr__more{transition:grid-template-rows .32s cubic-bezier(.22,1,.36,1),visibility 0s}\n.teo-fr.is-col .teo-fr__list li{transform:translate3d(0,-4px,0);transition-duration:.36s!important;transition-delay:0s!important}\n.teo-fr.is-col .teo-fr__grp.is-open .teo-fr__list li{transition-duration:.32s!important}\n.teo-fr.is-col .teo-fr__grp.is-open .teo-fr__more{grid-template-rows:1fr;transition-delay:0s}\n.teo-fr.is-col .teo-fr__list{flex-direction:column;padding:6px 0 0}\n.teo-fr.is-col .teo-fr__grp.is-open .teo-fr__list li{transform:none}\n.teo-fr.is-col .teo-fr__list li{display:flex;align-items:center;min-height:44px}\n.teo-fr.is-col .teo-fr__list a::after{top:-13px;bottom:-13px}\n.tn-elem.teo-fr-moved{transform:translate3d(0,var(--teo-fr-dy,0),0)}\n@media (max-width:767px){.teo-fr__right{margin-left:0;flex-direction:column;align-items:flex-start;row-gap:8px}.teo-fr__credit{order:-1}}\n.teo-fr-grow{transition:height .36s cubic-bezier(.45,0,.55,1)}\n@media (prefers-reduced-motion:reduce){.teo-fr__copy,.teo-fr__more,.teo-fr-grow,.teo-fr__list li{transition:none!important}.teo-fr__list li{transform:none!important}}\n");
try{(function(){
if(window.__teoFr)return;window.__teoFr=1;
/* ---- EDIT HERE ---- */
var COPY='© 2026 TEO Books & Coffee. All rights reserved.';
var LINKS=[ /* empty href = shown as plain text until there is an address */
  {t:'Privacy Policy',href:'/privacy'},
  {t:'Cookie Policy',href:'/cookies'},
  {t:'Terms & Conditions',href:'/terms'},
  {t:'Cookie Settings',href:''}];
var MOTHE_URL='https://mothe.studio/';  /* address for "Site by mothe" */
var GRODZ_URL='https://andreygrodz.ru/en';  /* address for "Andrey Grodz" */
/* ------------------- */
var P='17945009000000000',IDS=['29','30','31','32','33'],CLOSE_MS=450,INTENT_MS=80,COL_BELOW=900;
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;')}
function q(r,id){return r.querySelector('.tn-elem[data-elem-id="'+P+id+'"]')}
var uid=0,rows=[];
function build(rec){
  var ab=rec.querySelector('.t396__artboard');if(!ab||ab.querySelector('.teo-fr'))return;
  var n=++uid,box=document.createElement('div');box.className='teo-fr';
  var items=LINKS.map(function(l){return '<li>'+(l.href?'<a href="'+esc(l.href)+'"'+(l.blank?' target="_blank" rel="noopener"':'')+'>'+esc(l.t)+'</a>':'<span>'+esc(l.t)+'</span>')+'</li>'}).join('');
  function lk(t,u){return u?'<a href="'+esc(u)+'" target="_blank" rel="noopener">'+esc(t)+'</a>':'<span>'+esc(t)+'</span>'}
  box.innerHTML='<p class="teo-fr__copy">'+esc(COPY)+'</p><div class="teo-fr__right">'+
    '<div class="teo-fr__grp" data-k="legal"><button type="button" class="teo-fr__btn" aria-expanded="false" aria-controls="teo-fr-l'+n+'">Privacy &amp; terms</button><div class="teo-fr__more" id="teo-fr-l'+n+'"><div><ul class="teo-fr__list">'+items+'</ul></div></div></div>'+
    '<p class="teo-fr__credit">'+lk('Site by mothe',MOTHE_URL)+' × '+lk('Andrey Grodz',GRODZ_URL)+'</p>'+
    '</div>';
  ab.appendChild(box);var R={rec:rec,ab:ab,box:box,t:0};rows.push(R);
  var right=box.querySelector('.teo-fr__right'),last='';
  box.addEventListener('pointerdown',function(e){last=e.pointerType},true);
  [].forEach.call(box.querySelectorAll('.teo-fr__grp'),function(g){var b=g.querySelector('.teo-fr__btn');
    var hi=0;b.addEventListener('pointerenter',function(e){if(e.pointerType!=='mouse')return;clearTimeout(hi);clearTimeout(R.t);if(performance.now()-(g.__closedAt||-1e9)<700){open(R,g,true);return}/* back while folding: reverse at once */hi=setTimeout(function(){open(R,g,true)},INTENT_MS)});
    b.addEventListener('pointerleave',function(){clearTimeout(hi)});
    var lis=g.querySelectorAll('.teo-fr__list li');for(var k=0;k<lis.length;k++){lis[k].style.setProperty('--i',lis.length-1-k);lis[k].style.setProperty('--j',k)}/* --i: open order (nearest first), --j: close order (farthest first) */
    b.addEventListener('focus',function(){open(R,g,true)});
    b.addEventListener('click',function(){if(last==='mouse'){open(R,g,true)}else open(R,g,!g.classList.contains('is-open'));last=''})});
  right.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse')clearTimeout(R.t)});
  right.addEventListener('pointerleave',function(e){if(e.pointerType==='mouse'){clearTimeout(R.t);R.t=setTimeout(function(){closeAll(R)},CLOSE_MS)}});
  box.addEventListener('focusout',function(e){if(!box.contains(e.relatedTarget)){clearTimeout(R.t);R.t=setTimeout(function(){if(!box.contains(document.activeElement))closeAll(R)},CLOSE_MS)}});
  box.addEventListener('keydown',function(e){if(e.key==='Escape'||e.key==='Esc'){var g=e.target.closest('.teo-fr__grp');closeAll(R);if(g)g.querySelector('.teo-fr__btn').focus()}});
  place(R);
}
function open(R,g,on){clearTimeout(R.t);if(on&&R.col)[].forEach.call(R.box.querySelectorAll('.teo-fr__grp.is-open'),function(o){if(o!==g){o.classList.remove('is-open');o.querySelector('.teo-fr__btn').setAttribute('aria-expanded','false')}});if(!on&&g.classList.contains('is-open'))g.__closedAt=performance.now();g.classList.toggle('is-open',on);g.querySelector('.teo-fr__btn').setAttribute('aria-expanded',on?'true':'false');fit(R)}
function closeAll(R){[].forEach.call(R.box.querySelectorAll('.teo-fr__grp.is-open'),function(g){open(R,g,false)})}
document.addEventListener('pointerdown',function(e){rows.forEach(function(R){if(!R.box.contains(e.target))closeAll(R)})},true);
/* place the row where the old legal row is, as wide as the divider; keep the old gap to the footer bottom */
function place(R){var r=R.rec,ab=R.ab,a=ab.getBoundingClientRect(),d=q(r,'28'),f=q(r,'29'),L=q(r,'27');if(!d||!f)return;
  d.classList.remove('teo-fr-moved');d.style.removeProperty('--teo-fr-dy');
  var dr=d.getBoundingClientRect(),fr=f.getBoundingClientRect();
  var bottom=0;IDS.forEach(function(id){var e=q(r,id);if(e){var b=e.getBoundingClientRect();if(b.height)bottom=Math.max(bottom,b.bottom-a.top)}});
  if(R.H0==null){R.H0=a.height;R.gap=Math.max(0,a.height-bottom)}
  var dTop=dr.top-a.top;
  if(fr.top<dr.top&&L){var lr=L.getBoundingClientRect(),lb=lr.top-a.top+Math.max(lr.height,(lr.width||dr.width)*352/1034)/* the wordmark may not be loaded yet (lazy image, height 0): use its real proportions */,want=Math.round(lb+40);if(want<dTop){d.style.setProperty('--teo-fr-dy',(want-dTop)+'px');d.classList.add('teo-fr-moved');dTop=want}}
  R.top=Math.round(dTop+dr.height+15);
  R.box.style.left=Math.round(dr.left-a.left)+'px';R.box.style.top=R.top+'px';R.box.style.width=Math.round(dr.width)+'px';
  R.col=dr.width<COL_BELOW;R.box.classList.toggle('is-col',R.col);fit(R)}
/* artboard height: row bottom + old gap (+ open column) */
function fit(R){var box=R.box;if(!box.offsetParent)return;
  var right=box.querySelector('.teo-fr__right'),copy=box.querySelector('.teo-fr__copy'),need=copy.offsetWidth+40;
  [].forEach.call(box.querySelectorAll('.teo-fr__grp'),function(g,i){var b=g.querySelector('.teo-fr__btn'),m=g.querySelector('.teo-fr__more>div>*');need+=(i?40:0)+(R.col?Math.max(b.offsetWidth,0):b.offsetWidth+(g.classList.contains('is-open')?m.scrollWidth:0))});
  var cr=box.querySelector('.teo-fr__credit');if(cr)need+=40+cr.offsetWidth;
  box.classList.toggle('is-crowded',!R.col&&need>box.clientWidth);
  var h=box.offsetHeight;[].forEach.call(box.querySelectorAll('.teo-fr__grp.is-open .teo-fr__more'),function(m){if(R.col){var gr=m.parentNode.getBoundingClientRect(),br=box.getBoundingClientRect();h=Math.max(h,gr.top-br.top+18+m.firstChild.scrollHeight)}});
  if(!R.col)h=box.querySelector('.teo-fr__right').offsetTop+18>h?box.offsetHeight:h;
  var H=Math.round(R.top+h+R.gap);if(!R.col&&!box.querySelector('.is-open'))H=Math.round(R.top+box.offsetHeight+R.gap);
  [].forEach.call(R.rec.querySelectorAll('.t396__artboard,.t396__carrier,.t396__filter'),function(x){if(x.__frH==null)x.__frH=x.style.getPropertyValue('height');x.classList.add('teo-fr-grow');x.style.setProperty('height',H+'px','important')})}
function init(){var found=false;[].forEach.call(document.querySelectorAll('.t396'),function(z){var rec=z.closest('.r')||z.parentNode;if(q(rec,'29')&&q(rec,'28')){found=true;build(rec)}});if(found)document.documentElement.classList.add('teo-fr-on')}
function relayout(){rows.forEach(function(R){[].forEach.call(R.rec.querySelectorAll('.t396__artboard,.t396__carrier,.t396__filter'),function(x){if(x.__frH!=null){x.classList.remove('teo-fr-grow');if(x.__frH)x.style.setProperty('height',x.__frH);else x.style.removeProperty('height');x.__frH=null}});R.H0=null;requestAnimationFrame(function(){place(R)})})}
var rt;addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(relayout,150)},{passive:true});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(init,300)});else setTimeout(init,300);
setTimeout(function(){init();relayout()},1800);
/* Tilda may lay the footer out late on long pages (Home): place the row again after load and each time the footer comes near the screen */
addEventListener('load',function(){setTimeout(relayout,600)});
if('IntersectionObserver'in window)setTimeout(function(){rows.forEach(function(R){var seen=false;new IntersectionObserver(function(en){if(en[0].isIntersecting&&!seen){seen=true;relayout()}else if(!en[0].isIntersecting)seen=false},{rootMargin:'800px 0px'}).observe(R.rec)})},2000);
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){rows.forEach(fit)});
})();
}catch(e){console.error("TEO footer v1.1",e)}
/* RU: TEO footer type v1.2 · все страницы, футер: размеры мелкого текста и зоны нажатия. Строка согласия под формой подписки, копирайт, ссылки Privacy / Cookie / Terms и «Site by» — 14 px на всех экранах; на телефоне копирайт не оставляет одно слово на строке; ниже 340 px строка согласия набрана плотнее. Также: на телефоне зона нажатия логотипа в шапке 46 px, у коротких текстовых ссылок невидимая зона 44 px; стрелка у «Open in Google Maps» скрыта от клавиатуры и экранных читалок; заголовки колонок футера на телефоне — 14 px прописными.
     EN: TEO footer type v1.2 · every page, footer: small text sizes and tap areas. The consent line under the subscribe form, the copyright, the Privacy / Cookie / Terms links and "Site by" are 14 px on all screens; on phones the copyright never leaves a single word on its own line; below 340 px the consent line is set tighter. Also: on phones the header logo tap area is 46 px, short text links get an invisible 44 px tap area; the arrow next to "Open in Google Maps" is hidden from the keyboard and screen readers; footer column titles on phones are 14 px caps. */
__teoCss("\nhtml body #allrecords .teo-fr{font-size:14px!important;line-height:18px!important;letter-spacing:.01em}\nhtml body #allrecords .teo-fr .teo-fr__legal{column-gap:20px}\nhtml body #allrecords .teo-fr .teo-fr__legal li,html body #allrecords .teo-fr .teo-fr__legal a,html body #allrecords .teo-fr .teo-fr__copy,html body #allrecords .teo-fr .teo-fr__credit{font-size:14px!important}\nhtml body #allrecords .tn-elem[data-elem-id=\"1794500900000000026\"] .tn-atom{font-size:calc(14px / var(--teo-cz,1))!important;line-height:1.5!important}\n@media (max-width:767px){\nhtml body #allrecords .teo-fr.teo-frp,html body #allrecords .teo-fr.teo-frp .teo-fr__legal li,html body #allrecords .teo-fr.teo-frp .teo-fr__legal a,html body #allrecords .teo-fr.teo-frp .teo-fr__copy,html body #allrecords .teo-fr.teo-frp .teo-fr__credit{font-size:14px!important}\nhtml body #allrecords .teo-fr.teo-frp .teo-fr__legal li,html body #allrecords .teo-fr.teo-frp .teo-fr__legal a,html body #allrecords .teo-fr.teo-frp .teo-fr__copy,html body #allrecords .teo-fr.teo-frp .teo-fr__credit{line-height:18px!important}\nhtml body #allrecords .teo-fr.teo-frp .teo-fr__copy:not(:has(span)){text-wrap:balance}\n}\n@media (max-width:340px){\nhtml body #allrecords .tn-elem[data-elem-id=\"1794500900000000026\"] .tn-atom{line-height:1.3!important}\n}\n@media (max-width:767px){\nhtml body #teo-logo::after{content:'';position:absolute;left:-6px;right:-6px;top:-7px;bottom:-7px}\nhtml body #allrecords .tn-elem[data-elem-type=\"text\"] .tn-atom>a:only-child{position:relative}\nhtml body #allrecords .tn-elem[data-elem-type=\"text\"] .tn-atom>a:only-child::after{content:'';position:absolute;left:-4px;right:-4px;top:50%;height:44px;min-height:100%;transform:translateY(-50%)}\nhtml body #allrecords .tn-elem[data-elem-id=\"1794500900000000005\"] .tn-atom,html body #allrecords .tn-elem[data-elem-id=\"1794500900000000006\"] .tn-atom,html body #allrecords .tn-elem[data-elem-id=\"1794500900000000007\"] .tn-atom{font-family:'Work Sans',Arial,sans-serif!important;font-size:14px!important;line-height:1.3!important;letter-spacing:.14em!important;text-transform:uppercase!important;font-weight:500!important}\n}\n");
try{(function(){if(window.__teoFtA11y)return;window.__teoFtA11y=1;function run(){[].forEach.call(document.querySelectorAll('a[href*="maps.app.goo.gl"],a[href*="google.com/maps"]'),function(a){var r=a.getBoundingClientRect();if(r.width&&r.width<=20&&r.height<=20&&!(a.textContent||'').trim()){a.setAttribute('tabindex','-1');a.setAttribute('aria-hidden','true')}});[].forEach.call(document.querySelectorAll('.teo-fr__copy'),function(p){if(p.firstElementChild)return;var t=p.textContent,i=t.indexOf('All rights');if(i>0){p.textContent=t.slice(0,i);var s=document.createElement('span');s.style.whiteSpace='nowrap';s.textContent=t.slice(i);p.appendChild(s)}})}
if(document.readyState==='complete')setTimeout(run,300);else addEventListener('load',function(){setTimeout(run,300)});setTimeout(run,3000)})();
}catch(e){console.error("TEO footer v1.1",e)}
/* RU: TEO footer letters v4.2 · все страницы, большие кремовые буквы TEO в футере (элемент Zero 1794500900000000027; место и размер в Zero, поведение здесь). Буквы один раз поднимаются из-за базовой линии (T, E, O с шагом 90 мс, 800 мс), когда видна их четверть; затем лёгкий «ветерок» от курсора (до 14 px и 6°, затихает через ~1 с), перетаскивание (соседи уступают место), клик = прыжок со сжатием. У каждой буквы невидимая зона нажатия по её силуэту. При «уменьшении движения» и без JS буквы стоят на месте. Декоративный элемент (aria-hidden), ссылки не перекрывает.
     EN: TEO footer letters v4.2 · every page, the big cream TEO letters in the footer (Zero element 1794500900000000027; position and size in Zero, behaviour here). The letters rise once from behind their baseline (T, E, O 90 ms apart, 800 ms) when a quarter of them is visible; then a light breeze from the pointer (up to 14 px and 6°, dying down after ~1 s), drag (neighbours make room), click = hop with squash. Each letter has an invisible press area along its silhouette. Reduced motion and no JS: letters in place. Decorative (aria-hidden), covers no links. */
__teoCss("\n.teo-ftl{position:absolute;left:0;top:0;width:100%;height:100%;overflow:visible;display:block;touch-action:pan-y}\n.teo-ftl{-webkit-user-select:none;user-select:none}\n.teo-ftl .lt{transform-box:fill-box;transform-origin:50% 100%;cursor:grab;touch-action:none}\n.teo-ftl .lt.drag{cursor:grabbing}\n.teo-ftl .hit path{fill:transparent!important;stroke:none!important}.teo-ftl .hit{pointer-events:all;cursor:grab;touch-action:none}\n@media (hover:none){.teo-ftl .hit{touch-action:pan-y}}@media (prefers-reduced-motion:reduce){.teo-ftl .hit{cursor:default}}\n.teo-ftl-on .tn-atom__img{visibility:hidden}\n.t396 .t-input-group_em .t-input::placeholder{color:#fefcf6!important;opacity:1!important}\n@media (hover:none){.teo-ftl .lt{touch-action:pan-y}}/* phones: a finger on a letter still scrolls the page; a tap makes it hop */\n@media (prefers-reduced-motion:reduce){.teo-ftl .lt{cursor:default}}\n");
try{(function(){
if(window.__teoFtl42)return;window.__teoFtl42=1;
var NS='http://www.w3.org/2000/svg',RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)');
function rm(){return RM&&RM.matches}
function build(el){
  var atom=el.querySelector('.tn-atom'),img=atom&&atom.querySelector('img');if(!img||el.__teoFtl)return;el.__teoFtl=1;
  var src=img.getAttribute('data-original')||img.src;if(!src||!/\.svg/.test(src))return;
  fetch(src).then(function(r){return r.text()}).then(function(t){
    var svg=new DOMParser().parseFromString(t,'image/svg+xml').documentElement,paths=[].slice.call(svg.querySelectorAll('path'));if(paths.length<3)return;
    var s=document.createElementNS(NS,'svg');s.setAttribute('viewBox',svg.getAttribute('viewBox')||'0 0 1034 352');s.setAttribute('preserveAspectRatio','none');s.setAttribute('class','teo-ftl');s.setAttribute('aria-hidden','true');s.setAttribute('focusable','false');
    var L=paths.map(function(p){var h=document.createElementNS(NS,'g');h.setAttribute('class','hit');h.appendChild(document.importNode(p,true));s.appendChild(h);return {h:h}});
    L.forEach(function(o,i){var g=document.createElementNS(NS,'g');g.setAttribute('class','lt');g.appendChild(document.importNode(paths[i],true));s.appendChild(g);o.g=g});/* still press areas under the moving letters */
    if(getComputedStyle(atom).position==='static')atom.style.position='relative';
    atom.appendChild(s);el.classList.add('teo-ftl-on');
    L.forEach(function(o){var b=o.g.getBBox();o.bx=b.x;o.bw=b.width;o.bh=b.height});L.sort(function(a,b){return a.bx-b.bx});
    if(!rm())toy(el,s,L);
  }).catch(function(){});
}
/* ---------- spring toy ---------- */
function toy(el,s,L){
  var K=230,C=15;/* spring stiffness / damping: under-damped, so it wobbles a little */
  var ptr=null,drag=null,raf=0,last=0,entered=false,lastMove=0,BREEZE_IDLE=1000,BREEZE_FADE=600;
  L.forEach(function(o){o.x=0;o.y=0;o.r=0;o.q=0;o.vx=0;o.vy=0;o.vr=0;o.vq=0;o.tx=0;o.ty=0;o.tr=0;o.tq=0});
  function scale(){var vb=s.viewBox.baseVal,r=s.getBoundingClientRect();return {k:vb.width/Math.max(1,r.width),ky:vb.height/Math.max(1,r.height),r:r}}
  function centre(o,S){return {x:S.r.left+(o.bx+o.bw/2)/S.k,y:S.r.top+(S.r.height),w:o.bw/S.k,h:o.bh/S.ky}}
  function render(S){L.forEach(function(o){var sq=1+o.q;/* q: squash (+) / stretch (-) */
    o.g.style.transform='translate('+(o.x*S.k).toFixed(2)+'px,'+(o.y*S.ky).toFixed(2)+'px) rotate('+o.r.toFixed(2)+'deg) scale('+sq.toFixed(3)+','+(1/sq).toFixed(3)+')'})}
  function targets(S){
    L.forEach(function(o,i){
      if(o===drag)return;
      var c=centre(o,S),tx=0,ty=0,tr=0;
      if(ptr&&ptr.type!=='touch'&&!drag){/* breeze: lift and lean away from the cursor */
        var dx=c.x-ptr.x,dy=(c.y-c.h/2)-ptr.y,d=Math.sqrt(dx*dx+dy*dy),k=Math.max(0,1-d/(c.w*1.6+160));
        var idle=performance.now()-lastMove,f=idle<BREEZE_IDLE?1:Math.max(0,1-(idle-BREEZE_IDLE)/BREEZE_FADE);f=f*f*(3-2*f);/* breeze dies down when the cursor rests */
        k*=f;ty=-14*k;tr=Math.max(-1,Math.min(1,dx/(c.w*.6)))*6*k;
      }
      if(drag){/* make room for the dragged letter */
        var dc=centre(drag,S),gap=(dc.x+drag.x)-c.x,reach=(c.w+dc.w)/2;
        if(Math.abs(gap)<reach&&Math.abs(drag.y)<c.h){var push=(reach-Math.abs(gap))*(gap>0?-1:1)*.55;tx=Math.max(-60,Math.min(60,push));tr=tx*.08}
      }
      o.tx=tx;o.ty=ty;o.tr=tr;o.tq=0;
    });
  }
  function step(t){
    raf=0;var dt=Math.min(.032,(t-(last||t))/1000)||.016;last=t;var S=scale(),moving=false;
    targets(S);
    L.forEach(function(o){
      if(o===drag){/* the dragged letter follows the hand, tilting with its speed */
        var nx=drag.px-drag.ox,ny=Math.min(16,drag.py-drag.oy),vx=(nx-o.x)/dt;o.vx=vx;o.vy=(ny-o.y)/dt;o.x=nx;o.y=ny;
        var tr=Math.max(-18,Math.min(18,vx*.02));o.vr+=(-K*(o.r-tr)-C*o.vr)*dt;o.r+=o.vr*dt;moving=true;return}
      if(o.rise){/* rise from behind the baseline through the mask, 800 ms, motion-system curve, no bounce */
        var tt=(performance.now()-o.rs)/800;if(tt<0){o.y=o.ry;moving=true;return}
        if(tt>=1){o.y=0;o.vy=0;o.rise=false;if(!L.some(function(q){return q.rise}))s.style.overflow='visible'}else{o.y=o.ry*Math.pow(1-tt,5)}
        moving=true;return}
      if(o.hold){moving=true;return}
      if(o.fall){/* gravity + a soft bounce on the shelf (hop, fling back) */
        o.vy+=2600*dt;o.y+=o.vy*dt;moving=true;
        if(o.vy>0&&o.y>=o.ty){o.y=o.ty;/* land only on the way down */if(o.vy>320){o.vy=-o.vy*.3;o.q=Math.min(.16,o.vy/-6000+.04);o.vq=0}else{o.vy=0;o.fall=false}}}
      ['x','y','r','q'].forEach(function(p){if(p==='y'&&o.fall)return;var v='v'+p,tp='t'+p;var kk=p==='q'?K*2.2:K,cc=p==='q'?C*1.4:C;
        o[v]+=(-kk*(o[p]-o[tp])-cc*o[v])*dt;o[p]+=o[v]*dt;if(Math.abs(o[v])>.02||Math.abs(o[p]-o[tp])>.05)moving=true});
    });
    render(S);
    var breezing=ptr&&ptr.type!=='touch'&&(performance.now()-lastMove)<BREEZE_IDLE+BREEZE_FADE+50;
    if(moving||breezing||drag)raf=requestAnimationFrame(step);else last=0;
  }
  function kick(){if(!raf)raf=requestAnimationFrame(step)}
  function hop(o,i){o.q=.12;o.vq=0;o.vy=-820;o.fall=true;o.vr+=(Math.random()*2-1)*120;
    [L[i-1],L[i+1]].forEach(function(n,j){if(n){n.vy=-300;n.fall=true;n.vr+=(j?1:-1)*70}});kick()}
  /* pointer tracking over the whole footer letters area */
  el.addEventListener('pointermove',function(e){ptr={x:e.clientX,y:e.clientY,type:e.pointerType};lastMove=performance.now();kick()},{passive:true});
  el.addEventListener('pointerleave',function(){if(!drag){ptr=null;kick()}});
  /* a stale cursor must not hold a lean */
  addEventListener('scroll',function(){if(!drag&&ptr){ptr=null;kick()}},{passive:true});addEventListener('blur',function(){if(!drag){ptr=null;kick()}});
  L.forEach(function(o,i){
    /* a press on the moving letter or on its still rest silhouette grabs the letter */
    function down(e){if(e.button>0)return;e.preventDefault();var t=e.currentTarget;
      try{t.setPointerCapture(e.pointerId)}catch(x){}o.g.classList.add('drag');o.cap=t;
      drag=o;drag.ox=e.clientX-o.x;drag.oy=e.clientY-o.y;drag.sx=e.clientX;drag.sy=e.clientY;drag.px=e.clientX;drag.py=e.clientY;drag.travel=0;drag.t0=performance.now();o.fall=false;kick()}
    function move(e){if(drag!==o)return;drag.px=e.clientX;drag.py=e.clientY;drag.travel=Math.max(drag.travel,Math.hypot(e.clientX-drag.sx,e.clientY-drag.sy))}
    function end(e){if(drag!==o)return;o.g.classList.remove('drag');var tr=drag.travel,dur=performance.now()-drag.t0;drag=null;
      var click=tr<10||(tr<16&&dur<250);/* trackpad clicks with a little travel are still clicks */
      if(click){if(!e||e.type==='pointerup')hop(o,i);else kick()}/* a click: hop from where the letter is (not when the browser took the touch for scrolling) */
      else{o.vx*=.9;o.vr+=o.vx*.05;if(o.y<0){o.vy=Math.min(o.vy*.6,0);o.fall=true}else o.vy*=.5;kick()}/* flung: momentum, then the spring brings it home */
      if(e&&e.pointerType==='touch')ptr=null}
    [o.g,o.h].forEach(function(t){t.addEventListener('pointerdown',down);t.addEventListener('pointermove',move);t.addEventListener('pointerup',end);t.addEventListener('pointercancel',end);t.addEventListener('lostpointercapture',end)});
  });
  /* entrance: each letter rises from behind its own baseline (the bottom edge of the letters' box acts as a mask), T, E, O, 90 ms apart, once;
 before that the letters are hidden only by the mask (no display / visibility / opacity change, the layout never moves) */
  var S0=scale(),RY=S0.r.height+8;s.style.overflow='hidden';L.forEach(function(o){o.y=RY;o.ry=RY});render(S0);
  function rise(){if(entered)return;entered=true;var now=performance.now(),S=scale();RY=S.r.height+8;
    L.forEach(function(o,i){o.ry=RY;o.y=RY;o.rise=true;o.rs=now+i*90});kick()}
  if('IntersectionObserver'in window){var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting&&x.intersectionRatio>=.25){rise();io.disconnect()}})},{threshold:[0,.25,.5]});io.observe(el)}else rise();
  addEventListener('resize',kick,{passive:true});
}
function go(n){var els=document.querySelectorAll('.tn-elem[data-elem-id="1794500900000000027"]');[].forEach.call(els,build);if(!els.length&&n<40)setTimeout(function(){go(n+1)},250)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){go(0)});else go(0);
})();
}catch(e){console.error("TEO footer v1.1",e)}
/* RU: TEO newsletter errors v1.3 · все страницы: собственные сообщения об ошибках формы подписки в футере (элемент 1794500900000000025) на любой ширине — под полем, слева, Work Sans 16 px #fefcf6 со значком «!», рамка поля 2 px и одно встряхивание (без него при «уменьшении движения»); пустое поле, неверный адрес, ошибка сервера; aria-invalid, aria-live, фокус возвращается в поле; кнопка в состоянии отправки. Пока ошибка показана, текст согласия под формой сдвигается вниз на высоту сообщения и возвращается, когда ошибка снята; ничего не накладывается.
     EN: TEO newsletter errors v1.3 · every page: custom error messages for the footer newsletter form (element 1794500900000000025) at every width — under the field, left-aligned, Work Sans 16 px #fefcf6 with a "!" icon, 2 px field border and one shake (none with reduced motion); empty, invalid, server error; aria-invalid, aria-live, focus back to the field; busy button while sending. While an error shows, the consent text under the form slides down by the message height and comes back when the error clears; nothing overlaps. */
__teoCss("\n@media all{\n  .tn-elem[data-elem-id=\"1794500900000000025\"] .js-errorbox-all,.tn-elem[data-elem-id=\"1794500900000000025\"] .t-form__errorbox-wrapper,.tn-elem[data-elem-id=\"1794500900000000025\"] .t-input-error{display:none!important}\n  .tn-elem[data-elem-id=\"1794500900000000025\"] .js-error-control-box .t-input{border-color:#fefcf6!important;box-shadow:none!important}\n  .tn-elem[data-elem-id=\"1794500900000000025\"] .tn-atom,.tn-elem[data-elem-id=\"1794500900000000025\"] form{overflow:visible!important}\n  .tn-elem[data-elem-id=\"1794500900000000025\"] form{position:relative}\n  .teo-nf-err .t-input{border:2px solid #fefcf6!important}\n  .teo-nf-msg{position:absolute;left:0;top:calc(var(--nf-top,47px) + 10px);display:flex;gap:8px;width:340px;max-width:calc(100vw - 40px);margin:0;font:400 16px/1.3 'Work Sans',var(--t-text-font,Arial),sans-serif;color:#fefcf6;align-items:flex-start;opacity:0;transform:translate3d(0,-4px,0);transition:opacity .2s cubic-bezier(.22,1,.36,1),transform .2s cubic-bezier(.22,1,.36,1);pointer-events:none}\n  .teo-nf-msg.on{opacity:1;transform:none}\n  .teo-nf-msg svg{flex:0 0 auto;width:16px;height:16px;margin-top:2px}\n  .tn-elem.teo-nf-push{transition:transform .2s cubic-bezier(.22,1,.36,1)}\n  @keyframes teoNfShake{0%,100%{transform:translate3d(0,0,0)}20%{transform:translate3d(-4px,0,0)}40%{transform:translate3d(4px,0,0)}60%{transform:translate3d(-3px,0,0)}80%{transform:translate3d(2px,0,0)}}\n  .teo-nf-shake .t-input-block{animation:teoNfShake .32s cubic-bezier(.36,.07,.19,.97) 1}\n  .teo-nf-busy .t-submit{opacity:.7;pointer-events:none;cursor:progress}\n}\n@media (prefers-reduced-motion:reduce){.teo-nf-shake .t-input-block{animation:none!important}.teo-nf-msg,.tn-elem.teo-nf-push{transition:none!important}}\n");
try{(function(){
if(window.__teoNf)return;window.__teoNf=1;
var T={empty:'Please enter your email.',invalid:'That doesn’t look like an email. Check it and try again.',server:'Something went wrong. Please try again.'};
var ICON='<svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><circle cx="8" cy="8" r="7.25" fill="none" stroke="#fefcf6" stroke-width="1.5"/><rect x="7.25" y="3.8" width="1.5" height="5.4" rx=".75" fill="#fefcf6"/><circle cx="8" cy="11.6" r=".95" fill="#fefcf6"/></svg>';
var RE=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
function forms(){return [].slice.call(document.querySelectorAll('.tn-elem[data-elem-id="1794500900000000025"] form'))}
function parts(f){var i=f.querySelector('input[type="email"],input[name="Email"]');return {i:i,b:f.querySelector('.t-submit'),g:f.querySelector('.t-input-group')}}
function msg(f){var m=f.querySelector('.teo-nf-msg');if(m)return m;var p=parts(f);m=document.createElement('p');m.className='teo-nf-msg';m.id='teo-nf-msg-'+(f.id||Math.random().toString(36).slice(2));
  m.setAttribute('role','status');m.setAttribute('aria-live','polite');f.appendChild(m);if(p.i){var d=(p.i.getAttribute('aria-describedby')||'').split(' ').filter(Boolean);if(d.indexOf(m.id)<0)d.push(m.id);p.i.setAttribute('aria-describedby',d.join(' '))}return m}
function consent(f){var r=f.closest('.r');return r&&r.querySelector('.tn-elem[data-elem-id="1794500900000000026"]')}
function place(f){var p=parts(f),m=f.querySelector('.teo-nf-msg');if(!m||!p.g)return;var fr=f.getBoundingClientRect(),gr=p.g.getBoundingClientRect();f.style.setProperty('--nf-top',Math.round(gr.bottom-fr.top)+'px')}
/* letters, divider, legal and the artboard move only if the shifted consent would come closer than 24 px to the letters */
function lower(f){var r=f.closest('.r'),L=r&&r.querySelector('.tn-elem[data-elem-id="1794500900000000027"]');if(!L)return [];var t=L.getBoundingClientRect().top-1-(L.__nfY||0);
  return [].filter.call(r.querySelectorAll('.tn-elem'),function(e){return e.getBoundingClientRect().top-(e.__nfY||0)>=t})}
function grow(f,d){var r=f.closest('.r');if(!r)return;[].forEach.call(r.querySelectorAll('.t396__artboard,.t396__carrier,.t396__filter'),function(a){if(d){if(a.__nfH==null)a.__nfH=a.getBoundingClientRect().height;a.style.setProperty('height',Math.round(a.__nfH+d)+'px','important')}else if(a.__nfH!=null){a.style.removeProperty('height');a.__nfH=null}})}
function push(f,on){var c=consent(f),m=f.querySelector('.teo-nf-msg');if(!c)return;c.classList.add('teo-nf-push');var lo=lower(f);
  if(on&&m){var h=Math.round(m.getBoundingClientRect().height+6);c.style.transform='translate3d(0,'+h+'px,0)';
    var cb=c.getBoundingClientRect().bottom-(c.__nfY||0)+h,L=f.closest('.r').querySelector('.tn-elem[data-elem-id="1794500900000000027"]'),lt=L.getBoundingClientRect().top-(L.__nfY||0),d=Math.max(0,Math.ceil(cb+24-lt));
    c.__nfY=h;lo.forEach(function(e){e.classList.add('teo-nf-push');e.__nfY=d;e.style.transform=d?'translate3d(0,'+d+'px,0)':''});grow(f,d)}
  else{c.style.transform='';c.__nfY=0;lo.forEach(function(e){e.style.transform='';e.__nfY=0});grow(f,0)}}
function show(f,k){var p=parts(f),m=msg(f);busy(f,false);place(f);m.innerHTML=ICON+'<span>'+T[k]+'</span>';m.classList.add('on');push(f,true);f.classList.add('teo-nf-err');
  if(p.i){p.i.setAttribute('aria-invalid','true');try{p.i.focus({preventScroll:true})}catch(e){p.i.focus()}}
  f.classList.remove('teo-nf-shake');void f.offsetWidth;f.classList.add('teo-nf-shake');setTimeout(function(){f.classList.remove('teo-nf-shake')},400)}
function clear(f){var p=parts(f),m=f.querySelector('.teo-nf-msg');f.classList.remove('teo-nf-err');push(f,false);if(m){m.classList.remove('on');setTimeout(function(){if(!m.classList.contains('on'))m.innerHTML=''},220)}if(p.i)p.i.removeAttribute('aria-invalid');if(p.g)p.g.classList.remove('js-error-control-box')}
var timers={};
function busy(f,on){var p=parts(f);f.classList.toggle('teo-nf-busy',on);if(p.b){if(on)p.b.setAttribute('aria-busy','true');else p.b.removeAttribute('aria-busy')}clearTimeout(timers[f.id]);if(on)timers[f.id]=setTimeout(function(){busy(f,false)},15000)}
function check(f){var p=parts(f);if(!p.i)return true;var v=(p.i.value||'').trim();if(!v){show(f,'empty');return false}if(!RE.test(v)){show(f,'invalid');return false}return true}
function guard(e){var f=e.target.closest&&e.target.closest('.tn-elem[data-elem-id="1794500900000000025"] form');if(!f)return;
  if(e.type==='click'&&!(e.target.closest('.t-submit')))return;
  if(f.classList.contains('teo-nf-busy')){e.preventDefault();e.stopImmediatePropagation();return}
  if(!check(f)){e.preventDefault();e.stopImmediatePropagation();return}
  clear(f);setTimeout(function(){busy(f,true)},0)}
document.addEventListener('click',guard,true);document.addEventListener('submit',guard,true);
document.addEventListener('input',function(e){var f=e.target.closest&&e.target.closest('.tn-elem[data-elem-id="1794500900000000025"] form');if(f&&f.classList.contains('teo-nf-err'))clear(f)},true);
document.addEventListener('tildaform:aftersuccess',function(){forms().forEach(function(f){busy(f,false);clear(f)})},true);
new MutationObserver(function(){if(document.body.classList.contains('teo-news-open'))forms().forEach(function(f){if(f.classList.contains('teo-nf-busy')){busy(f,false);clear(f)}})}).observe(document.body,{attributes:true,attributeFilter:['class']});
function watch(f){var boxes=f.querySelectorAll('.js-errorbox-all');[].forEach.call(boxes,function(b){new MutationObserver(function(){var txt=(b.textContent||'').trim(),shown=b.style.display&&b.style.display!=='none';if(shown&&f.classList.contains('teo-nf-busy'))show(f,'server');else if(shown&&!f.classList.contains('teo-nf-err')&&txt){var p=parts(f);show(f,p.i&&!(p.i.value||'').trim()?'empty':(RE.test((p.i&&p.i.value||'').trim())?'server':'invalid'))}}).observe(b,{attributes:true,attributeFilter:['style'],childList:true,subtree:true,characterData:true})})}
function init(){forms().forEach(function(f){if(f.__teoNf)return;f.__teoNf=1;msg(f);watch(f);place(f)})}
addEventListener('resize',function(){forms().forEach(function(f){place(f);if(f.classList.contains('teo-nf-err'))push(f,true)})},{passive:true});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
setTimeout(init,1500);
})();
}catch(e){console.error("TEO footer v1.1",e)}
/* RU: TEO footer legal links v1.1 — в нижней строке подвала вместо раскрывающейся группы «Legal» три обычные ссылки: Privacy Policy, Cookie Policy, Terms & Conditions. На планшетном макете 768–1199 px, если © и ссылки не помещаются в одну строку, ссылки переходят на вторую, а не наезжают на ©.
     EN: TEO footer legal links v1.1 — in the footer bottom row three plain links (Privacy Policy, Cookie Policy, Terms & Conditions) replace the expanding "Legal" group. On the 768–1199 px tablet artboard, when © and the links do not fit on one line, the links wrap to a second line instead of overlapping ©. */
__teoCss("\n.teo-fr__legal{display:flex;flex-wrap:wrap;column-gap:24px;row-gap:8px;margin:0;padding:0;list-style:none}\n.teo-fr__legal li{margin:0;padding:0}\n.teo-fr .teo-fr__legal a{white-space:nowrap}\n.teo-fr.is-col .teo-fr__legal{max-width:100%}\n@media (min-width:768px) and (max-width:1199px){\n  html body .teo-fr:not(.is-col){flex-wrap:wrap;justify-content:space-between}\n  html body .teo-fr:not(.is-col) .teo-fr__copy{position:static}\n  html body .teo-fr:not(.is-col) .teo-fr__right{margin-left:0}\n}\n");
try{(function(){
if(window.__teoFrLegal)return;window.__teoFrLegal=1;
var L=[['Privacy Policy','/privacy'],['Cookie Policy','/cookies'],['Terms & Conditions','/terms']];
function esc(s){return s.replace(/&/g,'&amp;')}
function fix(){[].forEach.call(document.querySelectorAll('.teo-fr .teo-fr__grp[data-k="legal"]'),function(g){
  var h0=g.offsetHeight,ul=document.createElement('ul');ul.className='teo-fr__legal';
  ul.innerHTML=L.map(function(l){return '<li><a href="'+l[1]+'">'+esc(l[0])+'</a></li>'}).join('');
  g.parentNode.replaceChild(ul,g);grow(ul,ul.offsetHeight-h0)})}
function grow(ul,d){if(!(d>0))return;var rec=ul.closest('.r');if(!rec)return;
  [].forEach.call(rec.querySelectorAll('.t396__artboard,.t396__carrier,.t396__filter'),function(x){var h=x.getBoundingClientRect().height;x.style.setProperty('height',Math.round(h+d)+'px','important')})}
var n=0,t=setInterval(function(){fix();if(++n>40)clearInterval(t)},250);
if(document.readyState!=='loading')fix();else document.addEventListener('DOMContentLoaded',fix);
})();
}catch(e){console.error("TEO footer v1.1",e)}
/* RU: TEO footer phone v1.1 · все страницы, телефон до 767 px: подписка в одну строку (поле и кнопка 44 px), низ футера в две колонки, 32 px под буквами TEO. Удалить блок — вернуть как было.
     EN: TEO footer phone v1.1 · every page, phones up to 767 px: newsletter on one line (field and button 44 px), footer bottom in two columns, 32 px under the TEO letters. Delete this block to go back. */
__teoCss("\n@media (max-width:767px){\n  /* 1) newsletter row */\n  .tn-elem[data-elem-id=\"1794500900000000025\"] .t-form__inputsbox{display:flex!important;flex-wrap:nowrap!important;flex-direction:row!important;align-items:flex-start!important;gap:8px}\n  .tn-elem[data-elem-id=\"1794500900000000025\"] .t-form__errorbox-middle{position:absolute!important;width:0!important;height:0!important;overflow:hidden}\n  .tn-elem[data-elem-id=\"1794500900000000025\"] .t-input-group{flex:1 1 auto;min-width:0;margin:0!important}\n  .tn-elem[data-elem-id=\"1794500900000000025\"] .t-input{height:44px!important;font-size:16px!important;padding-left:20px!important;padding-right:12px!important;text-overflow:ellipsis}\n  .tn-elem[data-elem-id=\"1794500900000000025\"] .t-input:focus-visible{outline:2px solid #fefcf6;outline-offset:2px}\n  .tn-elem[data-elem-id=\"1794500900000000025\"] .tn-form__submit{flex:0 0 164px!important;width:164px!important;max-width:164px!important;margin:0!important}\n  .tn-elem[data-elem-id=\"1794500900000000025\"] .t-submit{width:100%!important;height:44px!important;padding:0 24px!important;white-space:nowrap}\n  html body #allrecords .tn-elem[data-elem-id=\"1794500900000000025\"] .t-submit{height:calc(44px / var(--teo-fz,1))!important}/* Subscribe = field height (44), overrides \"TEO footer newsletter v1.0\" 46 */\n  .tn-elem[data-elem-id=\"1794500900000000025\"] .t-submit:focus-visible{outline:2px solid #fefcf6;outline-offset:2px}\n  .tn-elem[data-elem-id=\"1794500900000000025\"] .teo-nf-msg{width:100%!important;max-width:none!important}\n  /* 2) footer bottom */\n  html.teo-fr-on .tn-elem[data-elem-id=\"1794500900000000028\"]{visibility:hidden!important}\n  .teo-fr.is-col.teo-frp{display:flex!important;flex-direction:column;align-items:stretch!important;row-gap:0;font:400 14px/1.3 'Work Sans',var(--t-text-font,Arial),sans-serif}\n  .teo-fr.teo-frp .teo-fr__right{display:contents}\n  .teo-fr.teo-frp .teo-fr__legal{order:1;display:grid;grid-template-columns:1fr 1fr;row-gap:0;column-gap:16px;width:100%;margin:0;padding:0}\n  .teo-fr.teo-frp .teo-fr__legal li{line-height:18px;margin:-6px 0}\n  .teo-fr.teo-frp .teo-fr__legal li:nth-child(2n){text-align:right}\n  .teo-fr.teo-frp .teo-fr__legal a{display:inline-block;padding:13px 0;line-height:18px}\n  .teo-fr.teo-frp .teo-fr__legal a::after{top:0;bottom:0}\n  .teo-fr.teo-frp .teo-fr__copy{order:3;margin:9px 0 0;padding-top:16px;border-top:1px solid #ffa07d;text-align:center;white-space:normal;line-height:18px}\n  .teo-fr.teo-frp .teo-fr__credit{order:4;margin:8px 0 0;text-align:center;white-space:normal;line-height:18px}\n  .teo-fr.teo-frp .teo-fr__credit a::after{top:-13px;bottom:-13px}\n  .teo-frp-rec{padding-bottom:env(safe-area-inset-bottom,0px);background:#d65323}\n}\n");
try{(function(){
if(window.__teoFrp)return;window.__teoFrp=1;
var LOGO='1794500900000000027',GAP=32,PAD_IN=7,BOTTOM=16;
function rows(){return [].slice.call(document.querySelectorAll('.teo-fr'))}
function apply(box){var rec=box.closest('.r'),ab=box.parentNode;if(!rec||!ab)return;
  var on=innerWidth<768;box.classList.toggle('teo-frp',on);rec.classList.toggle('teo-frp-rec',on);if(!on){if(box.__frp){box.__frp=0;box.style.removeProperty('top');if(box.__frpTop)box.style.top=box.__frpTop;dispatchEvent(new Event('resize'))}return}
  var L=rec.querySelector('.tn-elem[data-elem-id="'+LOGO+'"]');if(!L)return;
  var a=ab.getBoundingClientRect(),lr=L.getBoundingClientRect(),lb=lr.top-a.top+Math.max(lr.height,lr.width*352/1034);
  var top=Math.round(lb+GAP-PAD_IN);if(!box.__frp){box.__frp=1;box.__frpTop=box.style.top}if(box.style.getPropertyValue('top')!==top+'px')box.style.setProperty('top',top+'px','important');
  var H=Math.round(top+box.offsetHeight+BOTTOM);
  [].forEach.call(rec.querySelectorAll('.t396__artboard,.t396__carrier,.t396__filter'),function(x){if(x.style.getPropertyValue('height')!==H+'px')x.style.setProperty('height',H+'px','important')})}
var seen=[];
function hook(){rows().forEach(function(box){if(seen.indexOf(box)<0){seen.push(box);
  new MutationObserver(function(){requestAnimationFrame(function(){apply(box)})}).observe(box,{attributes:true,attributeFilter:['style','class']});
  var ab=box.closest('.t396__artboard');if(ab)new MutationObserver(function(){requestAnimationFrame(function(){apply(box)})}).observe(ab,{attributes:true,attributeFilter:['style']})}
  apply(box)})}
var t=0;addEventListener('resize',function(){clearTimeout(t);t=setTimeout(hook,300)},{passive:true});
[400,1200,2500,4000].forEach(function(ms){setTimeout(hook,ms)});addEventListener('load',function(){setTimeout(hook,800)});
})();
}catch(e){console.error("TEO footer v1.1",e)}
/* RU: TEO footer newsletter v1.0 — строка подписки в футере как в макете Figma (десктоп и планшет — штатная строка формы из настроек Zero, телефон — этот CSS): поле 197 + зазор 15 + кнопка Subscribe 148, всего 360 = ширина текста согласия под ней; поле 44 px, кнопка 46 px, скругление 50, шрифт 16. На телефоне та же строка: кнопка 148, поле тянется на остаток (ширина − 163), те же высоты, текст согласия 14 px (размеры на экране, независимо от масштаба Tilda). Позиции и высота футера заданы в Zero «09 Footer» одинаково на всех страницах. Ошибки и встряска (TEO newsletter errors), конверт (TEO newsletter envelope) работают как раньше. Удалить блок — вернутся прежние размеры строки на телефоне.
     EN: TEO footer newsletter v1.0 — the footer subscribe row as in the Figma mockup (desktop/tablet: Tilda's own row from the Zero form settings; phones: this CSS): 197 field + 15 gap + 148 Subscribe button = 360, the width of the consent text below; field 44 px, button 46 px, radius 50, 16 px text. On phones the same row: 148 button, the field takes the rest (width − 163), same heights, consent text 14 px (on-screen sizes, regardless of Tilda's scaling). Positions and footer height are set identically in the "09 Footer" Zero on every page. Errors and shake (TEO newsletter errors) and the envelope (TEO newsletter envelope) work as before. Delete this block to return to the previous phone row sizes. */
__teoCss("\n@media (max-width:767px){\nhtml body .tn-elem[data-elem-id=\"1794500900000000025\"] .t-form__inputsbox{display:flex!important;flex-wrap:nowrap!important;flex-direction:row!important;align-items:center!important;gap:0!important}/* the 15 px gap is the form setting (inputmargright) */\nhtml body .tn-elem[data-elem-id=\"1794500900000000025\"] .t-input-group{flex:1 1 auto!important;min-width:0!important;margin:0!important;width:auto!important}\nhtml body .tn-elem[data-elem-id=\"1794500900000000025\"] .t-input{height:calc(44px / var(--teo-fz,1))!important;font-size:calc(16px / var(--teo-fz,1))!important;padding-left:calc(20px / var(--teo-fz,1))!important;padding-right:calc(12px / var(--teo-fz,1))!important;border-radius:50px!important;text-overflow:ellipsis}\nhtml body .tn-elem[data-elem-id=\"1794500900000000025\"] .tn-form__submit{flex:0 0 calc(148px / var(--teo-fz,1))!important;width:calc(148px / var(--teo-fz,1))!important;max-width:none!important;margin:0!important}\nhtml body .tn-elem[data-elem-id=\"1794500900000000025\"] .t-submit{width:100%!important;height:calc(46px / var(--teo-fz,1))!important;font-size:calc(16px / var(--teo-fz,1))!important;padding:0 calc(16px / var(--teo-fz,1))!important;border-radius:50px!important;white-space:nowrap}\nhtml body .tn-elem[data-elem-id=\"1794500900000000025\"] .t-form__errorbox-middle{position:absolute!important;width:0!important;height:0!important;overflow:hidden}\n}\n@media (max-width:767px){html body .tn-elem[data-elem-id=\"1794500900000000026\"] .tn-atom{font-size:calc(14px / var(--teo-cz,1))!important;line-height:1.3!important}}\n");
try{(function(){
if(window.__teoFooterNl)return;window.__teoFooterNl=1;
/* Tilda scales Zero elements with CSS zoom on phones; sizes inside are divided by it so they are true on-screen pixels */
function set(){[].forEach.call(document.querySelectorAll('.tn-elem[data-elem-id="1794500900000000025"]'),function(e){e.style.setProperty('--teo-fz',String(parseFloat(getComputedStyle(e).zoom)||1))});
 [].forEach.call(document.querySelectorAll('.tn-elem[data-elem-id="1794500900000000026"]'),function(e){e.style.setProperty('--teo-cz',String(parseFloat(getComputedStyle(e).zoom)||1))})}
set();if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',set);addEventListener('load',set);var n=0,iv=setInterval(function(){set();if(++n>12)clearInterval(iv)},500);/* Tilda applies its zoom late */
var t=0;addEventListener('resize',function(){clearTimeout(t);t=setTimeout(set,150)},{passive:true});
})();
}catch(e){console.error("TEO footer v1.1",e)}
})();
