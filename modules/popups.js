/* TEO popups v1.0, moved 2026-12-02 from Tilda T131 blocks (16 identical copies, one per page) to GitHub MotheStudio/teo-site-assets, served by jsDelivr.
   The Tilda block now holds only the <script src> line, at the same place on the page. This file runs there synchronously, like the old inline code:
   it inserts each <style> right before its own <script> tag, in the original order, then runs each part in turn.
   One orange (2026-12-02): the dark orange #B8461C in the styles is written as the brand #D65323 (the "one orange" script used to swap it at runtime). Notes below still mention #B8461C where they describe the old design. */
(function(){
var S=document.currentScript,P=S&&S.parentNode;
function __teoCss(c){var e=document.createElement("style");e.textContent=c;if(P)P.insertBefore(e,S);else document.head.appendChild(e)}
/* the "tablet links" script in teo.js finds the drawn arrow by reading ARROW='<svg…' in a script tag; external code has no readable text, so a non-running copy of that line is placed on the page */
(function(){var t=document.createElement("script");t.type="text/plain";t.setAttribute("data-teo-arrow","");t.text="ARROW='"+"<svg viewBox=\"0 0 12 12\" aria-hidden=\"true\" focusable=\"false\"><path fill=\"currentColor\" d=\"M5.54955 0.93976L6.68469 0C7.27327 0.951808 7.84384 1.78313 8.3964 2.49398C8.94895 3.20482 9.51952 3.83735 10.1081 4.39157C10.6967 4.93374 11.3273 5.45181 12 5.94578V6.05422C11.3273 6.53615 10.6967 7.05422 10.1081 7.60843C9.51952 8.16265 8.94895 8.79518 8.3964 9.50602C7.84384 10.2048 7.27327 11.0361 6.68469 12L5.54955 11.0602C6.04204 10.3012 6.53454 9.62048 7.02703 9.01807C7.53153 8.40361 8.03003 7.86747 8.52252 7.40964C9.01502 6.95181 9.4955 6.57831 9.96397 6.28916C10.4324 6 10.8829 5.80121 11.3153 5.69277V6.30723C10.8829 6.1988 10.4324 6 9.96397 5.71084C9.4955 5.42169 9.01502 5.04819 8.52252 4.59036C8.03003 4.13253 7.53153 3.60241 7.02703 3C6.53454 2.38554 6.04204 1.6988 5.54955 0.93976ZM0 5.27711H6.3964C7.15315 5.27711 7.81381 5.29518 8.37838 5.33133C8.95496 5.36747 9.46547 5.40964 9.90991 5.45783L10.991 6L9.90991 6.54217C9.46547 6.59036 8.95496 6.63253 8.37838 6.66868C7.81381 6.70482 7.15315 6.72289 6.3964 6.72289H0V5.27711Z\"/></svg>"+"'";if(S&&S.parentNode)S.parentNode.insertBefore(t,S);})();
/* RU: TEO popups v1.0 · все страницы с попапами «Café menu» и подписки, один блок вместо шести. Части идут подряд, у каждой ниже своё описание: café menu tabs v1.1 · café menu feed v1.0 · newsletter invite v1.0 · newsletter popup v2.2 · close anchor v2.2 · popup cross hover v1.0. Правим на Home, обновляем запись «TEO popups» в библиотеке блоков и заменяем копии на страницах.
     EN: TEO popups v1.0 · every page with the "Café menu" and newsletter popups, one block instead of six. The parts follow one another, each with its own description below: café menu tabs v1.1 · café menu feed v1.0 · newsletter invite v1.0 · newsletter popup v2.2 · close anchor v2.2 · popup cross hover v1.0. Edit on Home, sync the "TEO popups" entry in the block library and replace the copies on the pages. */
/* RU: TEO café menu tabs v1.1 · страницы с попапом меню кафе (Zero «11 Café menu sheet», одинаковые id элементов на всех страницах). Переключает вкладки Coffee / Not coffee / Bar / Food (чипы 013–016): показывает позиции выбранной вкладки, красит активный чип, добавляет клавиатуру (Tab, Enter/Пробел, стрелки) и aria-роли; пунктир между названием и ценой подгоняется под ширину текста. Лист кафе и карточка подписки стоят поверх шапки, логотип и Menu скрыты, пока попап открыт; подложка #0f0f0f 40 % + размытие 6 px. Открытие и закрытие попапа — в коде меню (#cafe-menu).
     EN: TEO café menu tabs v1.1 · pages with the café menu popup (Zero "11 Café menu sheet", same element ids on every page). Switches the Coffee / Not coffee / Bar / Food tabs (chips 013–016): shows the items of the chosen tab, colours the active chip, adds keyboard (Tab, Enter/Space, arrows) and aria roles; the dotted leaders between name and price are fitted to the text width. The café sheet and the newsletter card sit above the header, logo and Menu are hidden while a popup is open; veil #0f0f0f at 40 % + 6 px blur. Opening and closing the popup is in the menu code (#cafe-menu). */
__teoCss("\n.t396 [data-elem-id=\"1794716000000000101\"]:not(.teo-cm-show),.t396 [data-elem-id=\"1794716000000000102\"]:not(.teo-cm-show),.t396 [data-elem-id=\"1794716000000000103\"]:not(.teo-cm-show),.t396 [data-elem-id=\"1794716000000000104\"]:not(.teo-cm-show),.t396 [data-elem-id=\"1794716000000000105\"]:not(.teo-cm-show),.t396 [data-elem-id=\"1794716000000000106\"]:not(.teo-cm-show),.t396 [data-elem-id=\"1794716000000000107\"]:not(.teo-cm-show),.t396 [data-elem-id=\"1794716000000000108\"]:not(.teo-cm-show),.t396 [data-elem-id=\"1794716000000000109\"]:not(.teo-cm-show),.t396 [data-elem-id=\"1794716000000000110\"]:not(.teo-cm-show),.t396 [data-elem-id=\"1794716000000000111\"]:not(.teo-cm-show),.t396 [data-elem-id=\"1794716000000000112\"]:not(.teo-cm-show),.t396 [data-elem-id=\"1794716000000000113\"]:not(.teo-cm-show),.t396 [data-elem-id=\"1794716000000000114\"]:not(.teo-cm-show),.t396 [data-elem-id=\"1794716000000000115\"]:not(.teo-cm-show),.t396 [data-elem-id=\"1794716000000000116\"]:not(.teo-cm-show),.t396 [data-elem-id=\"1794716000000000117\"]:not(.teo-cm-show),.t396 [data-elem-id=\"1794716000000000118\"]:not(.teo-cm-show),.t396 [data-elem-id=\"1794716000000000119\"]:not(.teo-cm-show),.t396 [data-elem-id=\"1794716000000000120\"]:not(.teo-cm-show),.t396 [data-elem-id=\"1794716000000000121\"]:not(.teo-cm-show),.t396 [data-elem-id=\"1794716000000000122\"]:not(.teo-cm-show),.t396 [data-elem-id=\"1794716000000000201\"]:not(.teo-cm-show),.t396 [data-elem-id=\"1794716000000000202\"]:not(.teo-cm-show),.t396 [data-elem-id=\"1794716000000000203\"]:not(.teo-cm-show),.t396 [data-elem-id=\"1794716000000000204\"]:not(.teo-cm-show),.t396 [data-elem-id=\"1794716000000000205\"]:not(.teo-cm-show),.t396 [data-elem-id=\"1794716000000000206\"]:not(.teo-cm-show),.t396 [data-elem-id=\"1794716000000000207\"]:not(.teo-cm-show),.t396 [data-elem-id=\"1794716000000000208\"]:not(.teo-cm-show),.t396 [data-elem-id=\"1794716000000000209\"]:not(.teo-cm-show),.t396 [data-elem-id=\"1794716000000000210\"]:not(.teo-cm-show),.t396 [data-elem-id=\"1794716000000000211\"]:not(.teo-cm-show),.t396 [data-elem-id=\"1794716000000000212\"]:not(.teo-cm-show),.t396 [data-elem-id=\"1794716000000000301\"]:not(.teo-cm-show){display:none!important}\n.teo-cm-chip .tn-atom{cursor:pointer;background-color:transparent!important;color:#0f0f0f!important;border-color:#0f0f0f!important;transition:background-color .2s cubic-bezier(.22,1,.36,1),color .2s cubic-bezier(.22,1,.36,1),border-color .2s cubic-bezier(.22,1,.36,1)}\n.teo-cm-chip .tn-atom *{color:inherit!important}\n#allrecords .t396 .teo-cm-chip:not(.is-on) .tn-atom{background-color:transparent!important;color:#0f0f0f!important;border-color:#0f0f0f!important}\n#allrecords .t396 .teo-cm-chip:not(.is-on) .tn-atom:hover{background-color:#fff3c0!important}\n#allrecords .t396 .teo-cm-chip.is-on .tn-atom{background-color:#0f0f0f!important;color:#fefcf6!important;border-color:#0f0f0f!important}/* selected = ink, like every selected chip on the site (beats the site-wide chip style) */\n.teo-cm-chip .tn-atom:focus-visible{outline:2px solid #0f0f0f;outline-offset:3px}\n/* popups above the fixed header layer (z 99999), the logo and the Menu button (z 100000), which covered the close cross */\n.teo-pop-top{z-index:2147483000!important}\n.teo-pop-veil{background:rgba(15,15,15,.4)!important;-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}\nbody.teo-cafe-open #teo-logo,body.teo-cafe-open #teo-mc,body.teo-news-open #teo-logo,body.teo-news-open #teo-mc{visibility:hidden!important;pointer-events:none!important}\n");
try{(function(){
if(window.__teoCmTabs)return;window.__teoCmTabs=1;
var P='1794716000000000',G={"coffee": ["017", "018", "019", "025", "026", "027", "033", "034", "035", "041", "042", "043", "021", "022", "023", "029", "030", "031", "037", "038", "039", "045", "046", "047"], "notcoffee": ["101", "102", "103", "104", "105", "106", "107", "108", "109", "110", "111", "112", "113", "114", "115", "116", "117", "118", "119", "120", "121", "122"], "bar": ["201", "202", "203", "204", "205", "206", "207", "208", "209", "210", "211", "212"], "food": ["301"]},TABS=['coffee','notcoffee','bar','food'],CHIP={coffee:'013',notcoffee:'014',bar:'015',food:'016'},cur='coffee';
function q(r,n){return r.querySelector('[data-elem-id="'+P+n+'"]')}
function lift(){/* the café sheet and the newsletter card sit above everything fixed; the café veil = the newsletter veil */
  var c=document.querySelector('[data-elem-id="'+P+'013"]'),r=c&&c.closest('.r');if(r){r.classList.add('teo-pop-top','teo-pop-veil')}
  var n=document.querySelector('a[href="#newsletter-close"]'),nr=n&&n.closest('.r');if(nr)nr.classList.add('teo-pop-top')}
function sheets(){var out=[];document.querySelectorAll('[data-elem-id="'+P+'013"]').forEach(function(c){var r=c.closest('.t396__artboard');if(r)out.push(r)});return out}
function fit(ab){/* dotted leader from the end of the name to the start of the price */
  var L=G[cur];for(var i=0;i<L.length;i++){var nm=q(ab,L[i]),pr=q(ab,L[i+1]),ld=q(ab,L[i+2]);
    if(!nm||!pr||!ld||ld.getAttribute('data-elem-type')!=='shape')continue;
    var na=nm.querySelector('.tn-atom'),pa=pr.querySelector('.tn-atom');if(!na||!pa||!ld.offsetWidth){i+=2;continue}
    var rg=document.createRange();rg.selectNodeContents(pa);var pt=rg.getBoundingClientRect();rg.selectNodeContents(na);var nt=rg.getBoundingClientRect(),lr=ld.getBoundingClientRect(),k=lr.width/ld.offsetWidth||1;
    var x1=nt.right+6,x2=pt.left-6;if(x2-x1>8){var l0=parseFloat(getComputedStyle(ld).left)||0;ld.style.setProperty('left',(l0+(x1-lr.left)/k).toFixed(1)+'px','important');ld.style.setProperty('width',((x2-x1)/k).toFixed(1)+'px','important')}
    i+=2}
}
function set(tab){cur=tab;sheets().forEach(function(ab){
  TABS.forEach(function(t){var on=t===tab;G[t].forEach(function(n){var e=q(ab,n);if(!e)return;e.classList.toggle('teo-cm-show',on);if(on)e.style.removeProperty('display');else e.style.setProperty('display','none','important')});
    var c=q(ab,CHIP[t]);if(!c)return;c.classList.add('teo-cm-chip');c.classList.toggle('is-on',on);var a=c.querySelector('.tn-atom');if(a){a.setAttribute('role','tab');a.setAttribute('aria-selected',on?'true':'false');a.setAttribute('tabindex',on?'0':'-1')}});
  requestAnimationFrame(function(){fit(ab)})})}
document.addEventListener('click',function(e){var c=e.target.closest&&e.target.closest('.t396__elem');if(!c)return;var id=(c.getAttribute('data-elem-id')||'').slice(-3);
  for(var t in CHIP)if(CHIP[t]===id&&c.getAttribute('data-elem-id').indexOf(P)===0){e.preventDefault();set(t);return}},true);
document.addEventListener('keydown',function(e){var a=e.target;if(!a||!a.getAttribute||a.getAttribute('role')!=='tab')return;var c=a.closest('.t396__elem'),id=(c&&c.getAttribute('data-elem-id')||'').slice(-3),i=-1;
  for(var j=0;j<TABS.length;j++)if(CHIP[TABS[j]]===id)i=j;if(i<0)return;
  if(e.key==='Enter'||e.key===' '){e.preventDefault();set(TABS[i]);return}
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();var n=TABS[(i+(e.key==='ArrowRight'?1:3))%4];set(n);var nc=q(c.closest('.t396__artboard'),CHIP[n]);nc&&nc.querySelector('.tn-atom').focus()}});
/* refit when the popup opens (body class) or the window resizes */
new MutationObserver(function(){if(document.body.classList.contains('teo-cafe-open'))set(cur);if(document.body.classList.contains('teo-cafe-open')||document.body.classList.contains('teo-news-open'))lift()}).observe(document.body,{attributes:true,attributeFilter:['class']});
addEventListener('resize',function(){sheets().forEach(fit)},{passive:true});
function start(){lift();set(cur)}
if(document.readyState==='complete')start();else addEventListener('load',start);
})();
}catch(e){console.error("TEO popups v1.0",e)}
/* RU: TEO café menu feed v1.0 · попап «Café menu» берёт позиции и цены со страницы /menu (единый источник), а не из своего Zero. При открытии один раз загружает /menu, читает разделы и строки (элементы teo-mn-h / teo-mn-name / teo-mn-price) и рисует их в карточке: сверху ряд ссылок на разделы (нажатие прокручивает к разделу, активный подсвечен) и список со своей прокруткой. Старые вкладки и позиции Zero скрываются, только если /menu прочитана; если страница не загрузилась, попап остаётся прежним. Удалить блок — вернутся вкладки Zero.
     EN: TEO café menu feed v1.0 · the "Café menu" popup reads its items and prices from the /menu page (the single source) instead of its own Zero. On opening it loads /menu once, reads the sections and rows (elements teo-mn-h / teo-mn-name / teo-mn-price) and draws them in the card: a row of section links on top (a tap scrolls to the section, the active one is highlighted) and a list with its own scroll. The old Zero tabs and items are hidden only when /menu was read; if the page cannot be loaded the popup stays as it was. Delete this block to get the Zero tabs back. */
__teoCss("\n.teo-cmf{position:absolute;z-index:40;display:flex;flex-direction:column;box-sizing:border-box;color:#0f0f0f}\n.teo-cmf__nav{display:flex;gap:8px;flex:0 0 auto;overflow-x:auto;scrollbar-width:none;padding:0 0 12px;-webkit-overflow-scrolling:touch}\n.teo-cmf__nav::-webkit-scrollbar{display:none}\n.teo-cmf__chip{flex:0 0 auto;height:38px;padding:0 14px;border:1px solid #0f0f0f;border-radius:20px;background:transparent;color:#0f0f0f;font:400 14px/1 var(--t-text-font,Arial),sans-serif;cursor:pointer;white-space:nowrap;-webkit-tap-highlight-color:transparent}\n.teo-cmf__chip[aria-current=\"true\"]{background:#0f0f0f;color:#fefcf6}\n@media (hover:hover){.teo-cmf__chip:not([aria-current=\"true\"]):hover{background:rgba(15,15,15,.06)}}\n.teo-cmf__chip:focus-visible{outline:2px solid #0f0f0f;outline-offset:2px}\n.teo-cmf__list{flex:1 1 auto;min-height:0;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;padding-right:6px;scrollbar-width:thin;scrollbar-color:rgba(15,15,15,.28) transparent;-webkit-mask-image:linear-gradient(#000 calc(100% - 24px),transparent);mask-image:linear-gradient(#000 calc(100% - 24px),transparent)}\n.teo-cmf__h{margin:12px 0 4px;font:italic 400 15px/1.3 var(--t-text-font,Arial),sans-serif;color:#d65323}\n.teo-cmf__sec:first-child .teo-cmf__h{margin-top:0}\n.teo-cmf__row{display:flex;align-items:flex-end;gap:10px;padding:6px 0}\n.teo-cmf__n{flex:0 1 auto;font:400 26px/1.1 var(--t-headline-font,Arial),serif}\n.teo-cmf__l{flex:1 1 auto;min-width:16px;border-bottom:1px dotted rgba(15,15,15,.45);margin-bottom:7px}\n.teo-cmf__p{flex:0 0 auto;font:500 16px/1.2 var(--t-text-font,Arial),sans-serif;margin-bottom:2px}\n.teo-cmf__sec:last-child{padding-bottom:24px}\n@media (max-width:767px){.teo-cmf__n{font-size:24px}}\n.teo-cmf-on .teo-cmf-old{visibility:hidden!important;pointer-events:none!important}\n");
try{(function(){
if(window.__teoCmf)return;window.__teoCmf=1;
var D=document,RM=matchMedia('(prefers-reduced-motion: reduce)'),P='17947160000000';
var data=null,loading=null,box=null,rec=null;
function el(t,c,x){var e=D.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function txt(e){return (e.textContent||'').replace(/\s+/g,' ').trim()}
function parse(html){var doc=new DOMParser().parseFromString(html,'text/html'),secs=[],cur=null,row=null;
  [].forEach.call(doc.querySelectorAll('.tn-elem.teo-mn-h,.tn-elem.teo-mn-name,.tn-elem.teo-mn-price'),function(e){
    if(e.getAttribute('data-field-hidden-value')==='y')return;
    if(e.classList.contains('teo-mn-h')){cur={t:txt(e),rows:[]};secs.push(cur);row=null}
    else if(e.classList.contains('teo-mn-name')){if(!cur){cur={t:'Menu',rows:[]};secs.push(cur)}row={n:txt(e),p:''};cur.rows.push(row)}
    else if(row&&!row.p)row.p=txt(e)});
  return secs.filter(function(s){return s.rows.length})}
function load(){if(data)return Promise.resolve(data);if(loading)return loading;
  try{var c=JSON.parse(sessionStorage.getItem('teo-cmf')||'null');if(c&&Date.now()-c.t<6e5&&c.d.length){data=c.d;return Promise.resolve(data)}}catch(e){}
  loading=fetch('/menu',{credentials:'same-origin'}).then(function(r){if(!r.ok)throw 0;return r.text()}).then(function(h){var d=parse(h);if(!d.length)throw 0;data=d;try{sessionStorage.setItem('teo-cmf',JSON.stringify({t:Date.now(),d:d}))}catch(e){}return d});
  loading.catch(function(){loading=null});return loading}
function z(id){return rec&&rec.querySelector('.tn-elem[data-elem-id="'+P+id+'"]')}
function vis(e){return e&&e.offsetParent&&e.getBoundingClientRect().width>0}
function place(){if(!box||!rec)return;var ab=rec.querySelector('.t396__artboard'),a=ab.getBoundingClientRect();
  var chip=z('00013'),price=z('00018'),bg=vis(z('00051'))?z('00051'):z('00001');if(!chip||!bg)return;
  var c=chip.getBoundingClientRect(),b=bg.getBoundingClientRect(),wide=bg===z('00051'),right=wide?b.right-38:(price?price.getBoundingClientRect().right:b.right-24);/* wide card: the list takes the whole content width (both old columns) */
  var bottom=Math.min(b.bottom-24,innerHeight-16);
  box.style.left=(c.left-a.left)+'px';box.style.top=(c.top-a.top)+'px';box.style.width=Math.max(200,right-c.left)+'px';box.style.height=Math.max(160,bottom-c.top)+'px'}
function render(d){
  var chip=D.querySelector('.tn-elem[data-elem-id="'+P+'00013"]');if(!chip)return;rec=chip.closest('.r');var ab=rec.querySelector('.t396__artboard');
  if(!box){box=el('div','teo-cmf');var nav=el('div','teo-cmf__nav'),list=el('div','teo-cmf__list');nav.setAttribute('role','group');nav.setAttribute('aria-label','Menu sections');list.tabIndex=0;list.setAttribute('aria-label','Café menu');
    var items=d.map(function(s,i){var sec=el('section','teo-cmf__sec'),h=el('h3','teo-cmf__h',s.t);sec.appendChild(h);
      s.rows.forEach(function(r){var row=el('div','teo-cmf__row');row.appendChild(el('span','teo-cmf__n',r.n));if(r.p){row.appendChild(el('span','teo-cmf__l'));row.appendChild(el('span','teo-cmf__p',r.p))}sec.appendChild(row)});
      list.appendChild(sec);var b=el('button','teo-cmf__chip',s.t);b.type='button';b.setAttribute('aria-current',i?'false':'true');nav.appendChild(b);
      b.__go=function(){list.scrollTo({top:sec.offsetTop-list.offsetTop,behavior:RM.matches?'auto':'smooth'})};return {s:sec,b:b}});
    var raf=0;list.addEventListener('scroll',function(){if(raf)return;raf=requestAnimationFrame(function(){raf=0;var cur=items[0];items.forEach(function(it){if(it.s.offsetTop-list.offsetTop-list.scrollTop<=8)cur=it});
      if(list.scrollTop+list.clientHeight>=list.scrollHeight-4)cur=items[items.length-1];items.forEach(function(it){it.b.setAttribute('aria-current',it===cur?'true':'false')});var b=cur.b;if(b.offsetLeft<nav.scrollLeft||b.offsetLeft+b.offsetWidth>nav.scrollLeft+nav.clientWidth)nav.scrollLeft=b.offsetLeft-8})},{passive:true});
    box.appendChild(nav);box.appendChild(list);ab.appendChild(box);
    /* the popup closes on clicks outside its Zero card and locks page scrolling; events inside this list are handled here first
       (window, capture) and go no further, so a chip tap or a scroll in the list never closes the popup or gets blocked */
    ['click','mousedown','mouseup','pointerdown','pointerup','touchstart','touchend','touchmove','wheel'].forEach(function(t){addEventListener(t,function(e){if(!box||!box.contains(e.target))return;
      if(t==='click'){var b=e.target.closest('.teo-cmf__chip');if(b&&b.__go)b.__go()}e.stopPropagation()},{capture:true,passive:true})});
    nav.addEventListener('keydown',function(e){var b=e.target.closest&&e.target.closest('.teo-cmf__chip');if(b&&(e.key==='Enter'||e.key===' ')){e.preventDefault();b.__go()}});
    /* old Zero tabs and items: 013–050 and 101–399 (header, close and panel elements stay) */
    [].forEach.call(rec.querySelectorAll('.tn-elem[data-elem-id^="'+P+'"]'),function(e){var n=+e.getAttribute('data-elem-id').slice(-3);if((n>=13&&n<=50)||(n>=101&&n<=399))e.classList.add('teo-cmf-old')});
    rec.classList.add('teo-cmf-on')}
  place()}
function open(){load().then(function(d){requestAnimationFrame(function(){try{render(d);setTimeout(place,350)}catch(e){console.warn('TEO café menu feed',e)}})}).catch(function(e){if(e)console.warn('TEO café menu feed',e)})}
/* the popup opens from #cafe-menu links (menu code); also catch the body class it sets */
D.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href$="#cafe-menu"]');if(a)setTimeout(open,30)},true);
new MutationObserver(function(){if(D.body.classList.contains('teo-cafe-open'))open()}).observe(D.body,{attributes:true,attributeFilter:['class']});
addEventListener('resize',function(){if(box)place()},{passive:true});
/* warm the cache after the page has settled, so the popup opens with the menu ready */
addEventListener('load',function(){setTimeout(function(){load().catch(function(){})},2500)});
})();
}catch(e){console.error("TEO popups v1.0",e)}
/* RU: TEO newsletter invite v1.0 · тихое приглашение в том же окне, что «You're on the list» (Zero попапа подписки сразу перед этим блоком). Одна карточка, два состояния: приглашение (слои с классом teo-np-inv) и благодарность (teo-np-ok). Показывается один раз, когда посетитель провёл на сайте не меньше 30 с и прокрутил не меньше 50 % страницы (85 % в статьях журнала). После закрытия не появляется 30 дней, после подписки — никогда. Не показывается поверх меню, меню кафе, просмотра фото, прелоадера, других окон и cookie-баннера; никогда на 404. Адрес уходит через форму футера (тот же приёмник Tilda); при успехе карточка превращается в «You're on the list». Бегущие строки стоят, пока окно открыто. Проверка без ожидания: ?teo-np=1.
     EN: TEO newsletter invite v1.0 · a quiet invitation in the same window as "You're on the list" (the newsletter popup Zero right before this block). One card, two states: invite (layers with class teo-np-inv) and thanks (teo-np-ok). Shown once, when the visitor has spent at least 30 s on the site and scrolled at least 50 % of the page (85 % in journal articles). After closing it stays away for 30 days, after subscribing for good. Never over the menu, café menu, photo viewer, preloader, other dialogs or a cookie banner; never on 404. The address goes through the footer form (same Tilda receiver); on success the card turns into "You're on the list". Running lines hold while it is open. Test without waiting: ?teo-np=1. */
__teoCss("\n/* two states of one card */\n.tn-elem.teo-np-inv{display:none!important}\nbody.teo-np-inv .tn-elem.teo-np-inv{display:block!important}\nbody.teo-np-inv .tn-elem.teo-np-ok{display:none!important}\n/* phone: in the invite the orange top becomes a low strip and the collage steps aside (room for the field and the keyboard) */\n@media (max-width:639px){\n body.teo-np-inv .teo-news-pop .tn-elem[data-elem-id=\"1794722100000000003\"]{height:72px!important}\n body.teo-np-inv .teo-news-pop .tn-elem[data-elem-id=\"1794722100000000003\"] .tn-atom{height:100%!important}\n body.teo-np-inv .teo-news-pop .tn-elem[data-elem-id=\"1794722100000000004\"]{display:none!important}\n}\n/* field and button (rendered into the Zero slots teo-np-field / teo-np-btn) */\n.tn-elem.teo-np-field>.tn-atom,.tn-elem.teo-np-btn>.tn-atom{position:relative!important;display:block!important;box-sizing:border-box!important;width:100%!important;height:100%!important;padding:0!important;border:0!important;background:transparent!important;overflow:visible!important}\n.teo-np-form{width:100%;height:100%;margin:0}\n.teo-np-input{box-sizing:border-box;display:block;width:100%;height:100%;margin:0;padding:0 20px;border:1px solid #0f0f0f;border-radius:50px;background:transparent;color:#0f0f0f;font:400 16px/1.3 var(--t-text-font,Arial),sans-serif;-webkit-appearance:none;appearance:none;transition:border-color .2s ease-out}\n.teo-np-input::placeholder{color:rgba(15,15,15,.55);opacity:1}\n.teo-np-input:focus{outline:none}\n.teo-np-input:focus-visible{outline:2px solid #0f0f0f;outline-offset:2px}\n.teo-np-input[aria-invalid=\"true\"]{border-color:#d65323}\n.teo-np-submit{box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;gap:8px;width:100%;height:100%;margin:0;padding:0 24px;border:0;border-radius:50px;background:#d65323;color:#fefcf6;font:400 16px/1.3 var(--t-text-font,Arial),sans-serif;cursor:pointer;transition:background-color .2s ease-out;-webkit-tap-highlight-color:transparent}\n.teo-np-submit svg{display:block;width:12px;height:12px;transition:transform .2s ease-out}\n@media (hover:hover){.teo-np-submit:hover{background:#d65323}.teo-np-submit:hover svg{transform:translateX(3px)}}\n.teo-np-submit:focus-visible{outline:2px solid #0f0f0f;outline-offset:2px}\n.teo-np-submit[aria-busy=\"true\"]{cursor:progress;opacity:.75}\n.teo-np-msg{position:absolute;left:20px;right:0;top:calc(100% + 4px);margin:0;color:#d65323;font:400 13px/1.3 var(--t-text-font,Arial),sans-serif;opacity:0;transition:opacity .2s ease-out}\n.teo-np-msg.on{opacity:1}\n.teo-np-consent a{color:inherit}\n/* entrance, like the thanks state (v2.2 adds body.teo-news-anim) */\nbody.teo-news-anim .teo-news-pop .teo-np-inv .tn-atom{animation:teoNpFade .4s ease-out .22s both}\n@media (prefers-reduced-motion:reduce){.teo-np-input,.teo-np-submit,.teo-np-submit svg,.teo-np-msg{transition:none!important}body.teo-news-anim .teo-news-pop .teo-np-inv .tn-atom{animation:none!important}}\n");
try{(function(){
if(window.__teoNpInv)return;window.__teoNpInv=1;
var D=document,B=function(){return D.body},H=D.documentElement;
var WAIT=30000,SCROLL=.5,SCROLL_ARTICLE=.85,QUIET_DAYS=30;
var K_CLOSED='teoNlClosedAt',K_SUB='teoNlSubscribed',K_TIME='teoNlTime';
var PAGE_404='389100103';
var T={empty:'Please enter your email.',invalid:'That doesn’t look like an email. Check it and try again.',server:'Something went wrong. Please try again.'};
var RE=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
var ARROW='<svg viewBox="0 0 12 12" aria-hidden="true" focusable="false"><path fill="currentColor" d="M5.54955 0.93976L6.68469 0C7.27327 0.951808 7.84384 1.78313 8.3964 2.49398C8.94895 3.20482 9.51952 3.83735 10.1081 4.39157C10.6967 4.93374 11.3273 5.45181 12 5.94578V6.05422C11.3273 6.53615 10.6967 7.05422 10.1081 7.60843C9.51952 8.16265 8.94895 8.79518 8.3964 9.50602C7.84384 10.2048 7.27327 11.0361 6.68469 12L5.54955 11.0602C6.04204 10.3012 6.53454 9.62048 7.02703 9.01807C7.53153 8.40361 8.03003 7.86747 8.52252 7.40964C9.01502 6.95181 9.4955 6.57831 9.96397 6.28916C10.4324 6 10.8829 5.80121 11.3153 5.69277V6.30723C10.8829 6.1988 10.4324 6 9.96397 5.71084C9.4955 5.42169 9.01502 5.04819 8.52252 4.59036C8.03003 4.13253 7.53153 3.60241 7.02703 3C6.53454 2.38554 6.04204 1.6988 5.54955 0.93976ZM0 5.27711H6.3964C7.15315 5.27711 7.81381 5.29518 8.37838 5.33133C8.95496 5.36747 9.46547 5.40964 9.90991 5.45783L10.991 6L9.90991 6.54217C9.46547 6.59036 8.95496 6.63253 8.37838 6.66868C7.81381 6.70482 7.15315 6.72289 6.3964 6.72289H0V5.27711Z"/></svg>';
function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v)}catch(e){return null}}
function ss(k,v){try{if(v===undefined)return sessionStorage.getItem(k);sessionStorage.setItem(k,v)}catch(e){return null}}
var FORCE=/[?&]teo-np=1\b/.test(location.search);
function pageId(){var a=D.getElementById('allrecords');return a&&a.getAttribute('data-tilda-page-id')}
function isArticle(){return /^\/journal\/.+/.test(location.pathname)}
function quiet(){if(FORCE)return false;if(ls(K_SUB)==='1')return true;var c=+ls(K_CLOSED)||0;return c&&Date.now()-c<QUIET_DAYS*864e5}
var pop=null,card=null,input=null,btn=null,msg=null,lastFocus=null,shown=false;
function find(){if(pop&&D.contains(pop))return pop;var c=D.querySelector('.tn-elem.teo-news-card');pop=c&&c.closest('.r');card=c;return pop}
/* the footer form (same receiver as everywhere on the site) */
function footer(){var f=[].filter.call(D.querySelectorAll('.tn-elem[data-elem-id="1794500900000000025"] form'),function(x){return !(pop&&pop.contains(x))})[0];if(!f)return null;return {f:f,i:f.querySelector('input[type="email"],input[name="Email"]'),b:f.querySelector('.t-submit,[type="submit"]')}}
/* build the field and button into their Zero slots */
function build(){if(!find())return false;if(input&&pop.contains(input))return true;
  var fs=pop.querySelector('.teo-np-field .tn-atom'),bs=pop.querySelector('.teo-np-btn .tn-atom');if(!fs||!bs)return false;
  var id='teo-np-form';var form=D.createElement('form');form.id=id;form.className='teo-np-form';form.setAttribute('novalidate','');form.setAttribute('aria-label','Subscribe to letters from TEO');
  input=D.createElement('input');input.type='email';input.name='email';input.className='teo-np-input';input.placeholder='Your email';input.autocomplete='email';input.setAttribute('inputmode','email');input.setAttribute('aria-label','Your email');input.required=true;
  msg=D.createElement('p');msg.className='teo-np-msg';msg.id='teo-np-msg';msg.setAttribute('role','status');msg.setAttribute('aria-live','polite');input.setAttribute('aria-describedby','teo-np-msg');
  form.appendChild(input);form.appendChild(msg);fs.innerHTML='';fs.appendChild(form);
  btn=D.createElement('button');btn.type='submit';btn.setAttribute('form',id);btn.className='teo-np-submit';btn.innerHTML='<span>Subscribe</span>'+ARROW;bs.innerHTML='';bs.appendChild(btn);
  form.addEventListener('submit',function(e){e.preventDefault();send()});
  input.addEventListener('input',function(){if(input.getAttribute('aria-invalid'))say('')});
  return true}
function say(k){if(!msg)return;if(!k){msg.classList.remove('on');input.removeAttribute('aria-invalid');setTimeout(function(){if(!msg.classList.contains('on'))msg.textContent=''},220);return}
  msg.textContent=T[k];msg.classList.add('on');input.setAttribute('aria-invalid','true');try{input.focus({preventScroll:true})}catch(e){}}
var waitT=0;
function busy(on){if(!btn)return;if(on){btn.setAttribute('aria-busy','true');clearTimeout(waitT);waitT=setTimeout(function(){busy(false)},15000)}else{btn.removeAttribute('aria-busy');clearTimeout(waitT)}}
function send(){if(btn&&btn.getAttribute('aria-busy'))return;var v=(input.value||'').trim();if(!v){say('empty');return}if(!RE.test(v)){say('invalid');return}say('');
  var ft=footer();if(!ft||!ft.i||!ft.b){say('server');return}
  ft.i.value=v;try{ft.i.dispatchEvent(new Event('input',{bubbles:true}));ft.i.dispatchEvent(new Event('change',{bubbles:true}))}catch(e){}
  busy(true);sentAt=Date.now();ft.b.click()}
var sentAt=0;
/* a server / network error shows on the footer form (errors code v1.3 adds teo-nf-err): mirror it here */
function watchFooter(){var ft=footer();if(!ft||ft.f.__teoNpW)return;ft.f.__teoNpW=1;new MutationObserver(function(){if(!sentAt||Date.now()-sentAt>20000)return;if(ft.f.classList.contains('teo-nf-err')&&B().classList.contains('teo-np-inv')){busy(false);sentAt=0;say('server')}}).observe(ft.f,{attributes:true,attributeFilter:['class']})}
/* success (any form on the page): never invite again; if the invite is open it turns into "You're on the list" */
function success(){ls(K_SUB,'1');busy(false);sentAt=0;var b=B();if(b.classList.contains('teo-np-inv')){b.classList.remove('teo-np-inv');if(input)input.value='';
  if(!(matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)){b.classList.remove('teo-news-anim');void b.offsetWidth;b.classList.add('teo-news-anim');setTimeout(function(){b.classList.remove('teo-news-anim')},1100)}
  setTimeout(function(){var cx=pop&&pop.querySelector('.teo-cx');if(cx)try{cx.focus({preventScroll:true})}catch(e){}},60)}}
D.addEventListener('tildaform:aftersuccess',success,true);
addEventListener('hashchange',function(){if(location.hash==='#subscribed')success()});
/* anything else on screen that must not be covered */
function vis(e){if(!e)return false;var r=e.getBoundingClientRect();if(r.width<2||r.height<2)return false;var cs=getComputedStyle(e);return cs.display!=='none'&&cs.visibility!=='hidden'&&+cs.opacity>0}
function blocked(){var b=B(),c=b.classList,h=H.classList;
  if(c.contains('teo-menu-open')||c.contains('teo-cafe-open')||c.contains('teo-news-open')||c.contains('t-body_popupshowed')||c.contains('t-body_scroll-locked'))return true;
  if(h.contains('teo-v20-running')||h.contains('teo-mq-hold'))return true;
  if(D.querySelector('dialog[open]'))return true;
  if([].some.call(D.querySelectorAll('.t-popup_show,[aria-modal="true"]'),function(e){return !(pop&&pop.contains(e))&&vis(e)}))return true;
  /* cookie banner (Tilda T657 or any element whose class says cookie) */
  if([].some.call(D.querySelectorAll('.t657,[class*="cookie" i]'),function(e){return !(pop&&pop.contains(e))&&vis(e)}))return true;
  return false}
/* time on the site, summed over pages in this tab */
var t0=Date.now(),base=+ss(K_TIME)||0;function onSite(){return base+(Date.now()-t0)}
addEventListener('pagehide',function(){ss(K_TIME,String(onSite()))});
D.addEventListener('visibilitychange',function(){if(D.hidden){base=onSite();ss(K_TIME,String(base));t0=Infinity}else{t0=Date.now()}});
function scrolled(){var max=Math.max(1,D.documentElement.scrollHeight-innerHeight);return scrollY/max}
function ready(){if(shown||quiet())return false;if(pageId()===PAGE_404)return false;if(FORCE)return true;if(D.hidden)return false;if(onSite()<WAIT)return false;return scrolled()>=(isArticle()?SCROLL_ARTICLE:SCROLL)}
function open(){if(!build())return;shown=true;watchFooter();var b=B();lastFocus=D.activeElement;
  pop.setAttribute('role','dialog');pop.setAttribute('aria-modal','true');var tt=pop.querySelector('.teo-np-title h2,.teo-np-title .tn-atom');if(tt){if(!tt.id)tt.id='teo-np-title';pop.setAttribute('aria-labelledby',tt.id)}
  b.classList.add('teo-np-inv');H.classList.add('teo-mq-hold');b.classList.add('teo-news-open');
  setTimeout(function(){try{(input||card).focus({preventScroll:true})}catch(e){}},360)}
/* closing goes through v2.2 (cross, Esc, veil); here we only remember it and give the focus back */
var was=false;
function watch(){var b=B(),on=b.classList.contains('teo-news-open');if(was&&!on){if(b.classList.contains('teo-np-inv')){b.classList.remove('teo-np-inv');if(ls(K_SUB)!=='1')ls(K_CLOSED,String(Date.now()));say('')}
    H.classList.remove('teo-mq-hold');if(shown&&lastFocus&&D.contains(lastFocus)){try{lastFocus.focus({preventScroll:true})}catch(e){}}lastFocus=null;busy(false)}was=on}
/* keep Tab inside the open invite */
D.addEventListener('keydown',function(e){if(e.key!=='Tab'||!B().classList.contains('teo-np-inv')||!find())return;
  var f=[].filter.call(pop.querySelectorAll('a[href],button,input,[tabindex]:not([tabindex="-1"])'),function(x){return vis(x)&&!x.disabled});if(!f.length)return;
  var i=f.indexOf(D.activeElement);if(e.shiftKey){if(i<=0){e.preventDefault();f[f.length-1].focus()}}else if(i===-1||i===f.length-1){e.preventDefault();f[0].focus()}},true);
var tick=0;function check(){if(ready()&&!blocked())open()}
function start(){find();build();watchFooter();was=B().classList.contains('teo-news-open');new MutationObserver(watch).observe(B(),{attributes:true,attributeFilter:['class']});
  if(quiet()||pageId()===PAGE_404)return;
  addEventListener('scroll',function(){if(!tick)tick=setTimeout(function(){tick=0;check()},250)},{passive:true});
  setInterval(check,2000);setTimeout(check,FORCE?1500:WAIT)}
if(D.readyState==='complete')setTimeout(start,300);else addEventListener('load',function(){setTimeout(start,300)});
})();
}catch(e){console.error("TEO popups v1.0",e)}
/* RU: TEO newsletter popup v2.2 · попап «You're on the list», одна версия для всех страниц (Zero попапа сразу перед этим блоком, находится по классу teo-news-card; раскладка в Zero). При открытии закрывает собственное окно Tilda «Спасибо»; любое закрытие (крестик, клик мимо, Esc, ссылка, смена адреса) снимает все блокировки и возвращает прокрутку на место. Одна ссылка «See what's on at TEO» на /events (на Events просто закрывает попап). Подложка #0f0f0f 40 % + размытие 6 px, 300 мс. Появление один раз, до 1 с: карточка мягко садится на место, коллаж с письмом опускается с пружинкой, текст и ссылка проявляются следом; при «уменьшении движения» сразу финальное состояние.
     EN: TEO newsletter popup v2.2 · the "You're on the list" popup, one version for every page (the popup Zero right before this block, found by class teo-news-card; layout lives in Zero). On opening it closes Tilda's own "Thank you" box; every way of closing (cross, click beside, Esc, link, URL change) releases all locks and restores the scroll position. One forward link "See what's on at TEO" to /events (on Events it just closes the popup). Veil #0f0f0f at 40 % + 6 px blur, 300 ms. Entrance once, under 1 s: the card settles into place, the letter collage drops with a small spring, text and link fade in after; with reduced motion the final state shows at once. */
__teoCss("\n/* dialog veil (site rule for dialogs over the page): ink #0f0f0f at 40 % + 6 px blur, fades in / out in 300 ms ease-out (lightbox and menu keep their own branded backgrounds) */\n.r.teo-news-pop,.r:has(.tn-elem.teo-news-card){position:fixed!important;top:0;left:0;right:0;bottom:0;z-index:10001;overflow-y:auto;background:rgba(15,15,15,.4)!important;-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);transform:none!important;opacity:1;visibility:visible;transition:opacity .3s ease-out,visibility 0s linear 0s}\n.teo-news-pop .t396__artboard,.teo-news-pop .t396__carrier,.teo-news-pop .t396__filter{background:transparent!important}\nhtml body:not(.teo-news-open) .r.teo-news-pop,html body:not(.teo-news-open) .r:has(.tn-elem.teo-news-card){opacity:0;visibility:hidden!important;pointer-events:none!important;transition:opacity .3s ease-out,visibility 0s linear .3s}\nhtml body:not(.teo-news-open) #rec5842798803.teo-news-pop *,html body:not(.teo-news-open) .r.teo-news-pop *{visibility:inherit!important;pointer-events:none!important}\n@media (prefers-reduced-motion:reduce){.r.teo-news-pop,html body:not(.teo-news-open) .r.teo-news-pop{transition:none!important}}\nbody.teo-news-open{overflow:hidden}\n/* the forward link: same look as the site's text links (buttons & links code): underline 1px / 3px, 12px arrow 8px after, hover TEO orange, arrow slides 3px */\n.teo-news-link a{text-decoration:none!important;color:#0f0f0f!important;transition:color .2s ease-out;white-space:nowrap}\n.teo-news-link a u{text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:3px}\n.teo-news-link a:hover{color:#d65323!important}\n.teo-news-link .teo-arw{display:inline-block;width:12px;height:12px;margin-left:8px;vertical-align:-1px;transition:transform .2s ease-out}\n.teo-news-link .teo-arw svg{display:block;width:12px;height:12px}\n.teo-news-link a:hover .teo-arw{transform:translateX(3px)}\n.teo-news-link a:focus-visible,.teo-news-pop .tn-elem[data-elem-id=\"1795390000000000002\"] .tn-atom:focus-visible{outline:2px solid #0f0f0f;outline-offset:3px;border-radius:2px}\n/* entrance (once per opening, transform/opacity only) */\n@keyframes teoNpCard{0%{opacity:0;transform:translateY(18px) rotate(-1.2deg) scale(.985)}60%{opacity:1;transform:translateY(-3px) rotate(.3deg) scale(1)}100%{opacity:1;transform:none}}\n@keyframes teoNpDrop{0%{opacity:0;transform:translateY(-46px) rotate(-6deg)}55%{opacity:1;transform:translateY(5px) rotate(1.2deg)}78%{transform:translateY(-2px) rotate(-.4deg)}100%{opacity:1;transform:none}}\n@keyframes teoNpFade{0%{opacity:0;transform:translateY(6px)}100%{opacity:1;transform:none}}\nbody.teo-news-anim .teo-news-pop .tn-elem[data-elem-id=\"1794722100000000001\"] .tn-atom,body.teo-news-anim .teo-news-pop .tn-elem[data-elem-id=\"1794722100000000002\"] .tn-atom{animation:teoNpCard .5s cubic-bezier(.22,1,.36,1) both}\nbody.teo-news-anim .teo-news-pop .tn-elem[data-elem-id=\"1794722100000000004\"] .tn-atom{animation:teoNpDrop .62s cubic-bezier(.34,1.3,.64,1) .09s both;transform-origin:50% 100%}\nbody.teo-news-anim .teo-news-pop .tn-elem[data-elem-id=\"1794722100000000007\"] .tn-atom,body.teo-news-anim .teo-news-pop .tn-elem[data-elem-id=\"1794722100000000008\"] .tn-atom{animation:teoNpFade .4s ease-out .22s both}\nbody.teo-news-anim .teo-news-pop .tn-elem[data-elem-id=\"1794722100000000009\"] .tn-atom,body.teo-news-anim .teo-news-pop .teo-news-link .tn-atom{animation:teoNpFade .4s ease-out .32s both}\nhtml body .t-form-success-popup{display:none!important}\n@media (prefers-reduced-motion:reduce){body.teo-news-anim .teo-news-pop .tn-atom{animation:none!important}.teo-news-link a,.teo-news-link .teo-arw{transition:none}}\n");
try{(function(){
if(window.__teoNewsPop)return;window.__teoNewsPop=1;
var C='teo-news-open',pop=null;
var ARROW='<svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true" focusable="false"><path fill="currentColor" d="M5.54955 0.93976L6.68469 0C7.27327 0.951808 7.84384 1.78313 8.3964 2.49398C8.94895 3.20482 9.51952 3.83735 10.1081 4.39157C10.6967 4.93374 11.3273 5.45181 12 5.94578V6.05422C11.3273 6.53615 10.6967 7.05422 10.1081 7.60843C9.51952 8.16265 8.94895 8.79518 8.3964 9.50602C7.84384 10.2048 7.27327 11.0361 6.68469 12L5.54955 11.0602C6.04204 10.3012 6.53454 9.62048 7.02703 9.01807C7.53153 8.40361 8.03003 7.86747 8.52252 7.40964C9.01502 6.95181 9.4955 6.57831 9.96397 6.28916C10.4324 6 10.8829 5.80121 11.3153 5.69277V6.30723C10.8829 6.1988 10.4324 6 9.96397 5.71084C9.4955 5.42169 9.01502 5.04819 8.52252 4.59036C8.03003 4.13253 7.53153 3.60241 7.02703 3C6.53454 2.38554 6.04204 1.6988 5.54955 0.93976ZM0 5.27711H6.3964C7.15315 5.27711 7.81381 5.29518 8.37838 5.33133C8.95496 5.36747 9.46547 5.40964 9.90991 5.45783L10.991 6L9.90991 6.54217C9.46547 6.59036 8.95496 6.63253 8.37838 6.66868C7.81381 6.70482 7.15315 6.72289 6.3964 6.72289H0V5.27711Z"/></svg>';
function onEvents(){return /^\/events\/?$/.test(location.pathname)}
function find(){if(pop)return pop;var c=document.querySelector('.tn-elem.teo-news-card');pop=c&&c.closest('.r');if(!pop)return null;pop.classList.add('teo-news-pop');
  /* the forward link: the typed arrow becomes the site's arrow icon; the shared links code is told to leave it alone */
  var l=pop.querySelector('.teo-news-link');if(l&&!l.dataset.teoL){l.dataset.teoL='1';var a=l.querySelector('a');if(a){var u=a.querySelector('u');[].slice.call(a.childNodes).forEach(function(n){if(n.nodeType===3&&/→/.test(n.nodeValue))n.nodeValue=n.nodeValue.replace(/\s*→\s*/,'')});var s=document.createElement('span');s.className='teo-arw';s.setAttribute('aria-hidden','true');s.innerHTML=ARROW;a.appendChild(s);
    a.addEventListener('click',function(e){if(onEvents()){e.preventDefault();close()}})}}
  return pop}
find();document.addEventListener('DOMContentLoaded',find);
var savedY=0,lastY=0,RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)');
/* the last scroll position while the page was free (Tilda's box jumps the page to the top when it locks) */
addEventListener('scroll',function(){var b=document.body;if(b&&!b.classList.contains(C)&&!b.classList.contains('t-body_success-popup-showed')&&!b.classList.contains('t-body_scroll-locked'))lastY=scrollY},{passive:true});
/* Tilda's own success box: close it and its scroll lock (our popup replaces it) */
function killTilda(){var b=document.body,tf=window.tildaForm;
  try{if(tf&&tf.closeSuccessPopup&&(document.getElementById('tildaformsuccesspopup')||document.getElementById('tildaformsuccesspopup-new')))tf.closeSuccessPopup()}catch(e){}
  ['tildaformsuccesspopup','tildaformsuccesspopup-new'].forEach(function(id){var p=document.getElementById(id);if(p){p.style.display='none';p.classList.remove('t-popup_show')}});
  if(b.classList.contains('t-body_success-popup-showed'))b.classList.remove('t-body_success-popup-showed');
  if(b.classList.contains('t-body_scroll-locked')){try{if(tf&&tf.unlockBodyScroll)tf.unlockBodyScroll()}catch(e){}if(b.classList.contains('t-body_scroll-locked')){b.classList.remove('t-body_scroll-locked');b.style.top=''}}}
/* the one place every close goes through (cross, click beside, Esc, link, hash): release all locks, put the scroll back */
function release(){killTilda();var b=document.body;if(b.classList.contains('teo-news-anim'))b.classList.remove('teo-news-anim');
  if(b.style.overflow==='hidden')b.style.overflow='';document.documentElement.style.removeProperty('overflow');
  if(location.hash==='#subscribed'&&history.replaceState)history.replaceState(history.state,'',location.href.split('#')[0]);
  var y=savedY;requestAnimationFrame(function(){if(Math.abs(scrollY-y)>2)scrollTo(0,y)})}
function close(){if(document.body.classList.contains(C))document.body.classList.remove(C)}
function open(){find();savedY=lastY;killTilda();var b=document.body;if(!b.classList.contains(C))b.classList.add(C);if(pop)pop.scrollTop=0}
function animate(){var b=document.body;if(RM&&RM.matches)return;b.classList.remove('teo-news-anim');void b.offsetWidth;b.classList.add('teo-news-anim');setTimeout(function(){if(b.classList.contains('teo-news-anim'))b.classList.remove('teo-news-anim')},1100)}
/* Tilda fires this after a successful send: make sure its box and lock never stay */
document.addEventListener('tildaform:aftersuccess',function(){savedY=lastY;setTimeout(killTilda,0);setTimeout(killTilda,400)},true);
document.addEventListener('DOMContentLoaded',function(){if(location.hash==='#subscribed'&&!document.body.classList.contains(C))open()});
addEventListener('hashchange',function(){if(location.hash==='#subscribed'&&!document.body.classList.contains(C))open()});
/* click beside the card closes; Esc closes (also handled by the shared code) */
document.addEventListener('click',function(e){var p=find();if(p&&document.body.classList.contains(C)&&p.contains(e.target)&&!(e.target.closest&&e.target.closest('.tn-elem')))close()},true);
document.addEventListener('keydown',function(e){if(e.key==='Escape')close()});
/* open / close are watched on the body class, so the shared site code (which also opens and closes it) goes through the same paths */
var was=false;function watch(){var on=document.body.classList.contains(C);if(!was&&on){savedY=lastY;killTilda();animate()}if(was&&!on)release();was=on}
function start(){watch();new MutationObserver(watch).observe(document.body,{attributes:true,attributeFilter:['class']})}
if(document.body)start();else document.addEventListener('DOMContentLoaded',start);
})();
}catch(e){console.error("TEO popups v1.0",e)}
/* RU: TEO close anchor v2.2 — крестик закрытия у попапов «Café menu» и подписки: одна кнопка 44×44 в правом верхнем углу карточки (отступ 24 px, на телефоне 16), цвет по фону под ней; крестик галереи стоит на месте кнопки Menu. Карточка меню кафе задана явно (элемент 1794716000000000001): на телефоне она во всю ширину экрана, и автопоиск брал не ту фигуру — крестик уезжал к середине. На телефоне у списка меню кафе нет полосы прокрутки.
     EN: TEO close anchor v2.2 — the close cross of the Café menu and newsletter popups: one 44×44 button in the top right corner of the card (24 px inset, 16 on phones), coloured by the background under it; the gallery cross sits where the Menu button is. The café menu card is named explicitly (element 1794716000000000001): on phones it spans the full screen width and the automatic search picked another shape, so the cross drifted to the middle. On phones the café menu list shows no scrollbar. */
__teoCss("\n.teo-cx{position:absolute;z-index:50;width:44px;height:44px;margin:0;padding:0;border:0;background:transparent;color:#0f0f0f;cursor:pointer;display:flex;align-items:center;justify-content:center;-webkit-tap-highlight-color:transparent}\n.teo-cx.on-dark{color:#fefcf6}\n.teo-cx svg{display:block;width:24px;height:23px;overflow:visible;transition:transform .16s cubic-bezier(.22,1,.36,1)}\n@media(hover:hover){.teo-cx:hover svg{transform:rotate(8deg);transition-duration:.2s}}\n.teo-cx:focus-visible{outline:2px solid #d65323;outline-offset:2px;border-radius:4px}\n.teo-ca-hide{opacity:0!important;pointer-events:none!important}\n.teo-news-link a{display:inline-block}\n@media(max-width:767px){.teo-news-link a{padding:12px 0;margin:-12px 0}.teo-cmf__list{scrollbar-width:none!important}.teo-cmf__list::-webkit-scrollbar{display:none}}\n@media(prefers-reduced-motion:reduce){.teo-cx svg{transition:none}}\n");
try{(function(){
if(window.__teoCloseAnchor)return;window.__teoCloseAnchor=1;
var ICON='https://static.tildacdn.ink/tila6461-6162-4230-a332-616132326534/c5a6223d-38d9-495a-b.svg';
var path=null;
function paint(svg){svg.innerHTML=path?'<path fill="currentColor" fill-rule="evenodd" d="'+path+'"/>':'<path d="M40 40L560 500M560 40L40 500" stroke="currentColor" stroke-width="44" stroke-linecap="round"/>'}
fetch(ICON).then(function(r){return r.text()}).then(function(t){var d=new DOMParser().parseFromString(t,'image/svg+xml').querySelector('path#icon,path');if(d)path=d.getAttribute('d');[].forEach.call(document.querySelectorAll('.teo-cx svg'),paint)}).catch(function(){});
var CARDS=[{href:'#cafe-menu-close',card:'.tn-elem[data-elem-id="1794716000000000001"]'},{href:'#newsletter-close',card:'.teo-news-card'}];
function vis(e){var r=e.getBoundingClientRect();if(r.width<2||r.height<2)return false;var cs=getComputedStyle(e);return cs.visibility!=='hidden'&&cs.display!=='none'&&+cs.opacity>0}
function lum(c){var m=(c||'').match(/[\d.]+/g);if(!m||(m.length>3&&+m[3]<.5))return 1;var f=function(v){v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)};return .2126*f(+m[0])+.7152*f(+m[1])+.0722*f(+m[2])}
function card(ab,def){var c=def.card?[].filter.call(ab.querySelectorAll(def.card),vis)[0]:null;if(c)return c;
  var best=null,ba=0;[].forEach.call(ab.querySelectorAll('.tn-elem[data-elem-type="shape"]'),function(e){if(!vis(e))return;var r=e.getBoundingClientRect(),a=r.width*r.height;if(a>ba&&r.width<innerWidth*.98){ba=a;best=e}});return best}
function cardTick(def){
  var links=[].filter.call(document.querySelectorAll('a[href="'+def.href+'"]'),function(a){var e=a.closest('.tn-elem');if(!e)return false;var h=e.classList.contains('teo-ca-hide');if(h)e.classList.remove('teo-ca-hide');var v=vis(e);if(h)e.classList.add('teo-ca-hide');return v});
  var any=links[0]||[].slice.call(document.querySelectorAll('a[href="'+def.href+'"]'))[0];
  var ab=any&&any.closest('.t396__artboard');var rec=ab&&ab.closest('.t-rec');
  var open=!!(ab&&rec&&vis(rec)&&links.length);
  var b=def.btn;
  if(!open){if(b&&b.parentNode)b.parentNode.removeChild(b);def.btn=null;return}
  var c=card(ab,def);if(!c)return;
  if(!b||b.parentNode!==ab){b=document.createElement('button');b.type='button';b.className='teo-cx';b.setAttribute('aria-label','Close');
    b.innerHTML='<svg viewBox="10 0 580 540" aria-hidden="true" focusable="false"></svg>';paint(b.querySelector('svg'));
    b.addEventListener('click',function(e){e.preventDefault();var a=[].slice.call(document.querySelectorAll('a[href="'+def.href+'"]'))[0];if(a)a.click()});
    ab.appendChild(b);def.btn=b}
  [].forEach.call(ab.querySelectorAll('.tn-elem'),function(e){var r=e.getBoundingClientRect();if(r.width>0&&r.width<80&&r.height<80){var a=e.querySelector('a[href="'+def.href+'"]');var near=false;
    if(!a){links.forEach(function(l){var lr=l.getBoundingClientRect(),cx=(r.left+r.right)/2,cy=(r.top+r.bottom)/2;if(lr.width<80&&cx>=lr.left-14&&cx<=lr.right+14&&cy>=lr.top-14&&cy<=lr.bottom+14)near=true})}
    if(a||near)e.classList.add('teo-ca-hide')}});
  var in_=innerWidth<768?16:24,cr=c.getBoundingClientRect(),ar=ab.getBoundingClientRect();
  b.style.top=Math.round(cr.top-ar.top+in_-10)+'px';b.style.left=Math.round(cr.right-ar.left-in_-34)+'px';
  b.style.visibility='hidden';var x=cr.right-in_-12,y=cr.top+in_+11,col=null;var els=document.elementsFromPoint(x,y);for(var i=0;i<els.length&&!col;i++){if(els[i]===b||b.contains(els[i]))continue;var e=els[i].closest('.tn-elem');if(e&&e.getBoundingClientRect().width>80){var cs=getComputedStyle(e.querySelector('.tn-atom')||e).backgroundColor;if(lum(cs)<1)col=cs}}
  b.style.visibility='';b.classList.toggle('on-dark',!!col&&lum(col)<.3);
  [].forEach.call(ab.querySelectorAll('a[href="'+def.href+'"]'),function(a){var e=a.closest('.tn-elem');if(e&&e.getBoundingClientRect().width>=80&&!a.getAttribute('aria-label')&&/bookshop/i.test(a.textContent))a.setAttribute('aria-label','Back to the bookshop, close this message')});
}
var lastR=null;
function menuRect(){var m=document.getElementById('teo-mc'),r=m&&m.getBoundingClientRect();
  if(r&&r.width&&r.top>=0&&r.bottom<=120&&getComputedStyle(m).visibility!=='hidden'){lastR={top:r.top,height:r.height,right:r.right,_w:innerWidth};return lastR}
  if(lastR&&lastR._w===innerWidth)return lastR;
  var side=innerWidth<768?11:Math.max(20,(innerWidth-1200)/2+20);return {top:innerWidth<768?11:19,height:44,right:innerWidth-side}}
function place(el,R){el.style.top=Math.round(R.top+R.height/2-22)+'px';el.style.right=Math.max(6,Math.round(innerWidth-R.right))+'px';el.style.left='auto'}
function tick(){CARDS.forEach(cardTick);var g=document.querySelector('#teo-visit-lightbox[open] .tv-close');if(g)place(g,menuRect())}
function teoAfterIntro(fn){var d=document.documentElement;if(!d.classList.contains('teo-v20-running')){fn();return}var go=false;function run(){if(go)return;go=true;fn()}document.addEventListener('teo:intro-done',run,{once:true});setTimeout(run,6000)}
teoAfterIntro(function(){setInterval(tick,150);addEventListener('resize',tick,{passive:true})});
})();
}catch(e){console.error("TEO popups v1.0",e)}
/* RU: TEO popup cross hover v1.0 — крестик на карточках попапов: чернильный на кремовом, свой вид при наведении.
     EN: TEO popup cross hover v1.0 — the popup card cross: ink on cream, own hover state. */
__teoCss("\n.teo-cx:not(.on-dark){transition:color .16s cubic-bezier(.22,1,.36,1)}\n@media(hover:hover){.teo-cx:not(.on-dark):hover{color:#d65323;transition-duration:.2s}}\n.teo-cx:not(.on-dark):focus-visible{color:#d65323;transition-duration:.2s}\n.teo-cx:focus-visible svg{transform:rotate(8deg);transition-duration:.2s}\n@media(prefers-reduced-motion:reduce){.teo-cx,.teo-cx:not(.on-dark){transition:none!important}.teo-cx svg,.teo-cx:hover svg,.teo-cx:focus-visible svg{transform:none!important;transition:none!important}}\n");
})();
