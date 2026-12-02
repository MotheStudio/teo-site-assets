/* TEO Books & Coffee: site scripts v9.0 (2026-12-02). The eight scripts that lived in Tilda project head code, unchanged and in the same order, each with its original note. Loaded synchronously in <head>, exactly as before. */

/* ---------- TEO audit fixes v1.3 (2026-12-01). One orange only: the brand orange #D65323 everywhere, hover included (owner's decision, 2026-12-01; the dark orange #B8461C is no longer used — see "TEO one orange" below). A-02: larger tap areas for text links on touch layouts. U-03: full event descriptions on phones. /books: shelf rows separated by a rule, more air between cards. To roll back, delete everything from this comment to the closing script tag. */
(function(){function run(){if(!document.querySelector('.teo-aa-foot')){var r=document.querySelectorAll('#allrecords > .t-rec'),f=null;for(var j=0;j<r.length;j++){if(r[j].querySelector('a[href="/terms"]')&&r[j].querySelector('input[type="email"]'))f=r[j];}if(f)f.classList.add('teo-aa-foot');}}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();window.addEventListener('load',function(){run();setTimeout(run,1500);});})();
/* /books filters v2: after a shelf or language chip is clicked the list is redrawn and can get much shorter; if its top is then above the screen, bring it back into view (smooth, or instant with reduced motion) so the visitor sees the new result and not the footer. The list element is looked up again after the redraw. */
(function(){function fix(){var m=document.querySelector('.teo-bc2 .teo-bc2-main');if(!m)return;var t=m.getBoundingClientRect().top;if(t<0){var rm=false;try{rm=matchMedia('(prefers-reduced-motion: reduce)').matches}catch(x){}window.scrollTo({top:Math.max(0,scrollY+t-110),behavior:rm?'auto':'smooth'})}}document.addEventListener('click',function(e){var c=e.target.closest&&e.target.closest('.teo-bc2-chip');if(!c)return;setTimeout(fix,80);setTimeout(fix,450)},true)})();;

/* ---------- TEO one orange v1.1 (2026-12-01), all pages. one orange on the site, the brand #D65323. The script finds the dark orange #B8461C wherever it is set (Tilda block styles, custom code, hover and focus states, inline colours in texts, SVG fill and stroke) and swaps it for #D65323; styles and blocks added after load (feeds, menus) are checked too (only when elements are added, not on animation frames). Delete this block to bring the dark orange back where blocks still set it. */
(function(){
if(window.__teoOneOrange)return;window.__teoOneOrange=1;
var D=document,RE=/#b8461c\b|rgba?\(\s*184\s*,\s*70\s*,\s*28\s*([,)])/gi,TO='#d65323',seen=typeof WeakSet!=='undefined'?new WeakSet():null;
function fixVal(v){return v.replace(RE,function(m,p){return m.charAt(0)==='#'?TO:(p===','?'rgba(214, 83, 35,':'rgb(214, 83, 35)')})}
function fixStyle(st){for(var i=0;i<st.length;i++){var p=st[i],v=st.getPropertyValue(p);RE.lastIndex=0;if(v&&RE.test(v)){RE.lastIndex=0;st.setProperty(p,fixVal(v),st.getPropertyPriority(p))}}RE.lastIndex=0}
function walk(rules){for(var i=0;i<rules.length;i++){var r=rules[i];if(r.style)fixStyle(r.style);if(r.cssRules)walk(r.cssRules)}}
function sheets(){for(var i=0;i<D.styleSheets.length;i++){var s=D.styleSheets[i];if(seen&&seen.has(s))continue;var rs=null;try{rs=s.cssRules}catch(e){}if(rs){walk(rs);if(seen)seen.add(s)}}}
function nodes(){var list=D.querySelectorAll('[style*="184"],[style*="b8461c" i],[fill],[stroke],font[color]');[].forEach.call(list,function(n){if(n.style&&n.getAttribute('style'))fixStyle(n.style);['fill','stroke','color'].forEach(function(a){var v=n.getAttribute(a);RE.lastIndex=0;if(v&&RE.test(v)){RE.lastIndex=0;n.setAttribute(a,fixVal(v))}RE.lastIndex=0})})}
function all(){sheets();nodes()}
var t=0;function later(){clearTimeout(t);t=setTimeout(all,250)}
all();
if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',all);
addEventListener('load',function(){all();setTimeout(all,1200);setTimeout(all,4000)});
new MutationObserver(function(ms){for(var i=0;i<ms.length;i++){if(ms[i].addedNodes.length){later();return}}}).observe(D.documentElement,{childList:true,subtree:true});
})();;

/* ---------- TEO Ticket Tailor popup v1.5 (2026-11-30), all pages. any link to a Ticket Tailor event of box abc10 (buytickets.at/abc10/ID or tickettailor.com/events/abc10/ID — pasted into the events feed "Booking link") or a link with data-tt-event="ID" opens the booking dialog over the site: backdrop, site-coloured card, the site's hand-drawn cross with the same hover as every other popup (.teo-cx: 8deg turn and orange), Esc, click outside, full screen on phones; the official Ticket Tailor widget inside, straight at ticket selection (/book). Nothing loads from Ticket Tailor before the click. If the widget has not appeared within 6 s, an "Open booking in a new tab" link shows. Ctrl/Cmd-click opens the event in a new tab. Instagram links work as before. Delete this block to make the links plain links again. */
(function(){
if(window.__teoTT)return;window.__teoTT=1;
var TT_BOX='abc10',TT_JS='https://cdn.tickettailor.com/js/widgets/min/widget.js',SLOW_MS=6000;
var RE=new RegExp('(?:buytickets\\.at|tickettailor\\.com/events)/'+TT_BOX+'/(\\d+)');
/* the hand-drawn cross of the Café menu popup, filled with currentColor */
var XSVG='<svg viewBox="10 0 580 540" aria-hidden="true" focusable="false"><path fill="currentColor" fill-rule="evenodd" d="M451 43C453 42 454 41 456 42C458 43 458 45 457 47C456 50 455 52 454 53C456 53 458 54 460 56C464 61 462 68 460 73L487 51C488 51 489 50 490 50C491 50 492 51 493 52C494 52 494 53 494 53C494 54 494 54 494 55C494 56 494 57 493 58C489 61 486 65 482 67C467 80 456 89 448 95C448 96 447 96 446 97C431 121 414 141 394 163C374 185 350 211 321 240L325 244C346 220 368 198 389 175C417 147 443 123 477 93C480 91 483 88 486 85C487 85 487 85 487 86C486 87 485 89 483 90C452 120 427 145 396 177C375 201 352 225 330 249C346 267 356 278 359 283C363 287 366 291 370 294C390 311 410 327 430 344C439 352 448 360 457 369C462 374 467 380 473 387C474 389 476 392 474 395C472 396 470 396 468 395C464 394 459 391 455 389C462 397 470 405 477 414C483 420 487 425 490 429C491 430 491 431 491 433C490 437 484 437 481 434C470 424 456 412 448 405C445 408 442 408 439 406C430 401 422 396 414 389C387 368 361 346 338 324C353 340 367 354 379 368C389 378 396 386 402 392C409 399 419 408 429 417C430 418 431 419 432 420C435 423 439 429 446 437C446 438 446 438 445 439C445 439 445 439 444 439C436 433 429 427 421 420C400 401 383 384 370 370C347 345 321 318 293 289C263 324 229 359 193 396C183 406 171 418 156 431C150 436 145 441 139 445C134 449 126 455 122 450C120 447 120 444 121 441C125 432 130 424 136 416C128 413 131 407 134 401C136 397 139 393 142 389C148 380 155 372 162 363C175 349 187 336 199 324C199 324 200 323 201 322C198 324 197 326 196 327C172 351 152 371 131 393C115 409 104 420 99 425C93 430 87 436 81 442C80 443 79 443 77 443C76 442 75 441 75 440C75 439 76 438 76 437C83 430 87 425 89 423C91 419 96 413 102 406C141 362 166 332 180 317C191 305 213 281 246 244C215 216 185 187 155 158C137 140 120 122 104 104C101 99 89 85 93 80C98 76 105 78 109 81C113 83 117 85 122 88C121 88 121 87 121 86C119 84 120 82 122 81C126 77 130 83 134 86C144 97 154 107 162 116C167 121 172 126 178 131C199 150 226 174 258 203C266 211 271 216 272 216C270 214 268 213 266 211C236 182 206 153 178 124C159 104 145 89 131 70C128 66 125 62 123 58C122 57 122 56 123 54C125 52 127 52 130 53C143 61 156 73 167 83C194 107 219 131 243 157C258 173 272 188 286 202C321 164 355 125 393 89C398 84 404 79 409 75C423 63 436 52 451 43Z"/></svg>';
var D=document,box=null,lastFocus=null,slowT=0;
function eventUrl(id){return 'https://www.tickettailor.com/events/'+TT_BOX+'/'+encodeURIComponent(id)+'/book'}
function idOf(a){var id=a.getAttribute('data-tt-event');if(id)return id;var m=(a.getAttribute('href')||'').match(RE);return m?m[1]:null}
function titleOf(a){var t=a.getAttribute('data-tt-title');if(t)return t;var l=a.getAttribute('aria-label')||'',m=l.match(/^[^:]+:\s*(.+?),\s*\d{1,2}\s+\w+$/);if(m)return m[1];var c=a.closest('article,.teo-tk,.t396__elem,.t-rec'),h=c&&c.querySelector('h2,h3');return h?h.textContent.trim():''}
function otherOverlay(){return D.body.classList.contains('teo-menu-open')||!!D.querySelector('.t-popup_show')||D.documentElement.classList.contains('teo-mq-hold')}
function el(t,c,h){var e=D.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e}
function open(a){
  var id=idOf(a);if(!id)return false;
  var url=eventUrl(id),title=titleOf(a);lastFocus=a;
  box=el('div','teo-tt');box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');box.setAttribute('aria-label','Book your place'+(title?': '+title:''));
  var veil=el('div','teo-tt__veil'),card=el('div','teo-tt__card'),head=el('div','teo-tt__head'),t=el('div');
  t.appendChild(el('div','teo-tt__label','Book your place'));
  if(title){var h=el('div','teo-tt__title');h.textContent=title;t.appendChild(h)}
  var x=el('button','teo-tt__x',XSVG);x.type='button';x.setAttribute('aria-label','Close');
  head.appendChild(t);head.appendChild(x);
  var body=el('div','teo-tt__body'),wait=el('div','teo-tt__wait','Loading the booking form…'),fb=el('div','teo-tt__fallback'),fa=el('a','','Open booking in a new tab');fa.href=url;fa.target='_blank';fa.rel='noopener';fb.appendChild(fa);
  var w=el('div','tt-widget'),wf=el('div','tt-widget-fallback'),wl=el('a','','Click here to buy tickets');wl.href=url+'?ref=website_widget';wl.target='_blank';wl.rel='noopener';wf.appendChild(wl);w.appendChild(wf);
  var s=D.createElement('script');s.src=TT_JS;
  s.setAttribute('data-url',url+'?ref=website_widget');s.setAttribute('data-type','inline');s.setAttribute('data-inline-minimal','true');s.setAttribute('data-inline-show-logo','false');s.setAttribute('data-inline-bg-fill','true');s.setAttribute('data-inline-inherit-ref-from-url-param','');s.setAttribute('data-inline-ref','website_widget');
  w.appendChild(s);body.appendChild(wait);body.appendChild(w);body.appendChild(fb);
  card.appendChild(head);card.appendChild(body);box.appendChild(veil);box.appendChild(card);
  D.body.appendChild(box);D.documentElement.classList.add('teo-tt-lock');
  requestAnimationFrame(function(){box&&box.classList.add('is-open')});
  x.addEventListener('click',close);veil.addEventListener('click',close);x.focus({preventScroll:true});
  slowT=setTimeout(function(){if(!box)return;var f=box.querySelector('.tt-widget iframe');if(!f||f.offsetHeight<120)box.classList.add('is-slow');else wait.style.display='none'},SLOW_MS);
  var mo=new MutationObserver(function(){var f=box&&box.querySelector('.tt-widget iframe');if(f){f.addEventListener('load',function(){wait.style.display='none'},{once:true});mo.disconnect()}});mo.observe(w,{childList:true,subtree:true});
  return true}
function close(){if(!box)return;clearTimeout(slowT);var b=box;box=null;b.remove();D.documentElement.classList.remove('teo-tt-lock');if(lastFocus&&lastFocus.focus)lastFocus.focus({preventScroll:true})}
D.addEventListener('click',function(e){
  var a=e.target.closest&&e.target.closest('a[data-tt-event],a[href*="buytickets.at/'+TT_BOX+'/"],a[href*="tickettailor.com/events/'+TT_BOX+'/"]');if(!a||box)return;
  if(e.metaKey||e.ctrlKey||e.shiftKey||e.button===1)return;
  if(otherOverlay())return;
  if(open(a)){e.preventDefault();e.stopPropagation()}
},true);
D.addEventListener('keydown',function(e){
  if(!box)return;
  if(e.key==='Escape'){e.preventDefault();close();return}
  if(e.key==='Tab'){var f=[].slice.call(box.querySelectorAll('button,a[href],iframe')).filter(function(n){return n.offsetParent!==null});if(!f.length)return;var first=f[0],last=f[f.length-1];
    if(e.shiftKey&&D.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&D.activeElement===last){e.preventDefault();first.focus()}else if(!box.contains(D.activeElement)){e.preventDefault();first.focus()}}
},true);
})();;

/* ---------- TEO audit fixes v2.2 (2026-11-30), all pages. (1) Home "Things are happening" at 769–1199 px: the orange shape scales with the button and photo (Tilda scaled them but not the shape). (2) R-05: a long Home ticket title wraps before the perforation. (3) V-02: from 1200 px the Café menu popup grows with the screen (70 px margins, up to +340 px), gets role="dialog"; focus moves to the cross and returns to the opener on close, Tab stays inside. (4) I-01: any press, key or scroll during the intro plays it 4x faster. (5) A-03: in a group of adjacent links with one address (image + title + "Continue reading", menu item + its line) only one stays in the Tab order; recalculated from scratch after the feeds load. (6) A-04: role="main", role="contentinfo" and a "Skip to content" link, first in the Tab order (the script keeps it first in body, before the logo and the Menu button). Delete this block to roll back. */
(function(){
if(window.__teoFix2)return;window.__teoFix2=1;
var D=document,H=D.documentElement;
/* I-01: fast-forward the intro on any input. The intro animations (Web Animations on the intro record and the hero) are looked up when the input happens, or as soon as they start. */
var sk=false;
function skip(){if(sk||!H.classList.contains('teo-v20-running')||H.classList.contains('teo-intro-done'))return;sk=true;var n=0;(function tick(){if(H.classList.contains('teo-intro-done'))return;var rec=D.querySelector('.teo-intro-record'),as=[];try{as=D.getAnimations().filter(function(a){var t=a.effect&&a.effect.target;return t&&rec&&(t===rec||rec.contains(t)||(t.classList&&t.classList.contains('teo-main-record')))})}catch(e){}if(as.length){as.forEach(function(a){try{a.updatePlaybackRate(4)}catch(e){}});return}if(++n<240)requestAnimationFrame(tick)})()}
['pointerdown','keydown','wheel','touchstart'].forEach(function(ev){addEventListener(ev,skip,{capture:true,passive:true})});
/* V-02: Café menu popup as a dialog */
var cmWas=false,cmLast=null;
function cmRec(){var e=D.querySelector('.tn-elem[data-elem-id="1794716000000000051"]');return e&&e.closest('.t-rec')}
function cmTag(){var r=cmRec();if(r&&!r.classList.contains('teo-cm-rec')){r.classList.add('teo-cm-rec');r.setAttribute('role','dialog');r.setAttribute('aria-modal','true');r.setAttribute('aria-label','Café menu')}return r}
function cmSync(){var on=D.body.classList.contains('teo-cafe-open');if(on===cmWas)return;cmWas=on;var r=cmTag();if(!r)return;if(on){setTimeout(function(){var x=r.querySelector('button.teo-cx');if(x&&D.body.classList.contains('teo-cafe-open')&&!r.contains(D.activeElement))x.focus({preventScroll:true})},120)}else if(cmLast){try{cmLast.focus({preventScroll:true})}catch(e){}cmLast=null}}
D.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href="#cafe-menu"]');if(a)cmLast=a},true);
D.addEventListener('keydown',function(e){if(e.key!=='Tab'||!D.body||!D.body.classList.contains('teo-cafe-open'))return;var r=cmRec();if(!r)return;var f=[].filter.call(r.querySelectorAll('button,a[href],[tabindex="0"]'),function(n){return n.offsetParent!==null&&getComputedStyle(n).visibility!=='hidden'&&!n.closest('.teo-cmf-old,.teo-ca-hide')});if(!f.length)return;var a=D.activeElement,a0=f[0],a1=f[f.length-1];if(!r.contains(a)||(!e.shiftKey&&a===a1)){e.preventDefault();a0.focus()}else if(e.shiftKey&&a===a0){e.preventDefault();a1.focus()}},true);
/* A-03: adjacent links with the same address. Only groups that contain a link without a name (an image or a shape) are touched; the first named link stays in the Tab order. Every run first takes back what the previous run set (data-teo-dup), because feeds fill in link addresses and titles after the page loads. */
function nm(a){return ((a.textContent||'')+(a.getAttribute('aria-label')||'')).replace(/\s+/g,'')}
function dedupe(){[].forEach.call(D.querySelectorAll('#allrecords a[data-teo-dup]'),function(a){a.removeAttribute('tabindex');if(a.getAttribute('data-teo-dup')==='h')a.removeAttribute('aria-hidden');a.removeAttribute('data-teo-dup')});
[].forEach.call(D.querySelectorAll('#allrecords .t-rec'),function(rec){var run=[];function flush(){if(run.length>1&&run.some(function(a){return !nm(a)})){var keep=null;run.forEach(function(a){if(!keep&&nm(a))keep=a});keep=keep||run[0];run.forEach(function(a){if(a===keep)return;a.setAttribute('tabindex','-1');if(!nm(a)&&!a.hasAttribute('aria-hidden')){a.setAttribute('aria-hidden','true');a.setAttribute('data-teo-dup','h')}else a.setAttribute('data-teo-dup','t')})}run=[]}
[].forEach.call(rec.querySelectorAll('a[href]'),function(a){if(a.hasAttribute('tabindex')||a.offsetParent===null)return;var h=a.getAttribute('href');if(!h||h==='#'){flush();return}if(run.length&&run[0].getAttribute('href')!==h)flush();run.push(a)});flush()});
[].forEach.call(D.querySelectorAll('#rec5763458503 .teo-tk-t a[href="/events"]'),function(a){if(!a.hasAttribute('tabindex')){a.setAttribute('tabindex','-1');a.setAttribute('data-teo-dup','t')}})}
/* A-04: landmarks and skip link. The link is kept first in body, before the logo and the Menu button (they are added to body later by the header script); its click is taken on the window so the site's own handler for # links does not swallow it. */
var skipA=null,skipN=0;
function skipFirst(){if(skipA&&D.body&&D.body.firstElementChild!==skipA&&skipN<20){skipN++;D.body.insertBefore(skipA,D.body.firstChild)}}
function skipGo(){var all=D.getElementById('allrecords'),t=null;[].some.call(D.querySelectorAll('#allrecords .t-rec'),function(r){if(r.offsetHeight>120&&getComputedStyle(r).position!=='fixed'){t=r;return true}return false});t=t||all;if(!t)return;t.setAttribute('tabindex','-1');t.focus({preventScroll:true});t.scrollIntoView()}
function marks(){var all=D.getElementById('allrecords');if(!all||!D.body)return;if(!all.getAttribute('role'))all.setAttribute('role','main');var f=D.querySelector('.teo-aa-foot');if(!f){[].forEach.call(D.querySelectorAll('#allrecords .t-rec'),function(r){if(r.querySelector('a[href="/terms"]'))f=r})}if(f&&!f.getAttribute('role'))f.setAttribute('role','contentinfo');
if(!skipA){skipA=D.createElement('a');skipA.className='teo-skip';skipA.href='#allrecords';skipA.textContent='Skip to content'}
skipFirst()}
addEventListener('click',function(e){var s=e.target&&e.target.closest&&e.target.closest('.teo-skip');if(!s)return;e.preventDefault();e.stopPropagation();skipGo()},true);
var deb=0;function later(){clearTimeout(deb);deb=setTimeout(dedupe,150)}
function init(){marks();cmTag();new MutationObserver(function(){cmSync();later()}).observe(D.body,{attributes:true,attributeFilter:['class']});new MutationObserver(skipFirst).observe(D.body,{childList:true})}
if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',init);else init();
addEventListener('load',function(){marks();cmTag();dedupe();setTimeout(function(){marks();dedupe()},1500);setTimeout(dedupe,4000);setTimeout(dedupe,8000)});
D.addEventListener('teo:intro-done',function(){setTimeout(function(){marks();dedupe()},300)});
})();;

/* ---------- TEO audit fixes v3 (2026-12-01), all pages. (1) T-03: the same Tilda Feeds request (getfeed) goes to the server once per page view; any other script gets a copy of the response (/books loaded its catalogue twice, 5 requests each). (2) T-03: until a book cover on /books has loaded, a cream plate shows instead of a blank; it is removed when the cover loads. (3) I-03: the arrow on "See the full calendar" (Home) takes the button's text colour. (4) N-02: the phone menu (up to 639 px) gets a "Next at TEO" card at the bottom with the nearest event from the events feed (time, date, kind, age, price, title), linking to /events; shown only when there is room under the address. Delete this block to roll back. */
(function(){
/* (1) one network request per Tilda Feeds URL; every caller gets its own copy of the response */
if(window.fetch&&!window.__teoFeedCache){window.__teoFeedCache=1;var of=window.fetch,C={};
window.fetch=function(u,o){var s=typeof u==='string'?u:(u&&u.url)||'';if(/^https:\/\/feeds\.tildaapi\.com\/api\/v2\/getfeed\//.test(s)&&(!o||!o.method||String(o.method).toUpperCase()==='GET')){
if(!C[s])C[s]=of.call(window,u,o).then(function(r){if(!r.ok)delete C[s];return r},function(e){delete C[s];throw e});
return C[s].then(function(r){return r.clone()})}return of.apply(window,arguments)}}
if(window.__teoFix3)return;window.__teoFix3=1;var D=document;
/* (2) cover plate on /books goes away when the cover image has loaded */
D.addEventListener('load',function(e){var t=e.target;if(t&&t.tagName==='IMG'&&t.parentNode&&t.parentNode.classList&&t.parentNode.classList.contains('teo-bc2-crop'))t.parentNode.classList.add('teo-cv-ok')},true);
/* (4) "Next at TEO" in the phone menu */
var FEED='https://feeds.tildaapi.com/api/v2/getfeed/?feeduid=305250153083&projectid=55467503&size=100&slice=1',box=null,ov=null,ev=null,tried=false,KIND={Reading:'Read-aloud'};
function dec(s){var t=D.createElement('textarea');t.innerHTML=s||'';return t.value}
function fmt(iso){var o={},d=new Date(iso);try{new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Athens',hour:'2-digit',minute:'2-digit',hourCycle:'h23',day:'numeric',month:'short'}).formatToParts(d).forEach(function(x){o[x.type]=x.value})}catch(e){o={hour:('0'+d.getHours()).slice(-2),minute:('0'+d.getMinutes()).slice(-2),day:String(d.getDate()),month:['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][d.getMonth()]}}return o}
function pick(posts){var now=Date.now(),up=posts.filter(function(p){var f=p.fields||{};return p.status==1&&f.date&&Date.parse(f.date)>now}).sort(function(a,b){return Date.parse(a.fields.date)-Date.parse(b.fields.date)});return up[0]||null}
function build(){if(box||!ev)return;ov=D.querySelector('.teo-mc-ov');if(!ov)return;
var f=ev.fields,t=fmt(f.date),part=((ev.parts||[])[0]||{}).title||'',k=[KIND[part]||part,f.age,f.free?'Free':f.price].filter(Boolean).join(' · '),title=dec(f.title);
box=D.createElement('a');box.className='teo-nx';box.href='/events';box.setAttribute('aria-label','Next at TEO: '+title+', '+t.day+' '+t.month+' at '+t.hour+':'+t.minute);
box.innerHTML='<span class="teo-nx__lb" aria-hidden="true">Next at TEO</span><span class="teo-nx__card" aria-hidden="true"><span class="teo-nx__d"><span></span><b></b><span></span></span><span class="teo-nx__b"><span class="teo-nx__k"></span><span class="teo-nx__t"></span></span></span>';
var s=box.querySelectorAll('.teo-nx__d > *');s[0].textContent=t.hour+':'+t.minute;s[1].textContent=t.day;s[2].textContent=(t.month||'').toUpperCase();box.querySelector('.teo-nx__k').textContent=k;box.querySelector('.teo-nx__t').textContent=title;
ov.appendChild(box);fit()}
function fit(){if(!box||!ov)return;var ab=ov.querySelector('.t396__artboard'),last=0;if(ab){[].forEach.call(ab.querySelectorAll('.tn-elem'),function(e){if(!e.offsetHeight)return;var r=e.getBoundingClientRect();if(r.bottom>last&&r.height<innerHeight*.8)last=r.bottom})}
box.classList.add('is-on');var h=box.offsetHeight,room=innerHeight-24-last;box.classList.toggle('is-on',innerWidth<640&&room>=h+32)}
function load(){if(tried)return;tried=true;fetch(FEED).then(function(r){return r.json()}).then(function(j){ev=pick((j&&j.result&&j.result.posts)||[]);build()}).catch(function(){})}
function onOpen(){if(innerWidth>=640)return;load();build();setTimeout(fit,60);setTimeout(fit,450)}
function init(){new MutationObserver(function(){if(D.body.classList.contains('teo-menu-open'))onOpen()}).observe(D.body,{attributes:true,attributeFilter:['class']});addEventListener('resize',fit,{passive:true});if(D.body.classList.contains('teo-menu-open'))onOpen()}
if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',init);else init();
})();;

/* ---------- TEO events audience filter v1.1 (2026-12-01, audit U-06), /events only. under Upcoming / Previously a second row, All · Little readers · Grown-ups, styled exactly like Upcoming / Previously (selected one orange, the others ink outline, orange on hover), no label, 8 px from the first row so the two read as one block. The audience comes from the events feed field "audience": Kids → Little readers, Grown-ups → Grown-ups, anything else (Everyone, empty) shows under both. Months with no match are hidden; an empty section shows "Nothing here for … yet" with "Show all events". Works for past events too and is kept in the address (?for=kids / ?for=grown). /events header from 1200 px: the right column (intro and buttons) no longer runs past the right edge of the grid on narrower screens; the left column shrinks instead. Delete this block to remove the filter. */
(function(){
if(window.__teoAF)return;window.__teoAF=1;
if(!/^\/events\/?$/.test(location.pathname))return;
var D=document,FEED='https://feeds.tildaapi.com/api/v2/getfeed/?feeduid=305250153083&projectid=55467503&size=100&slice=1',MAP=null,cur='all',bar=null,KEYS={all:'All',kids:'Little readers',grown:'Grown-ups'};
function norm(s){var t=D.createElement('textarea');t.innerHTML=s||'';return t.value.replace(/\s+/g,' ').trim().toLowerCase()}
function aud(a){a=(a||'').toLowerCase();if(/kid|child|famil|little/.test(a))return 'kids';if(/grown|adult/.test(a))return 'grown';return 'both'}
function load(){return fetch(FEED).then(function(r){return r.json()}).then(function(j){MAP={};((j&&j.result&&j.result.posts)||[]).forEach(function(p){var f=p.fields||{};MAP[norm(f.title)]=aud(f.audience)})})}
function apply(){var el=D.querySelector('.teo-el');if(!el||!MAP)return;
[].forEach.call(el.querySelectorAll('.teo-tk'),function(tk){var h=tk.querySelector('.teo-tk-title'),a=h?MAP[norm(h.textContent)]:null;var show=cur==='all'||!a||a==='both'||a===cur;tk.classList.toggle('teo-af-off',!show)});
[].forEach.call(el.querySelectorAll('.teo-el-mg'),function(g){var any=g.querySelector('.teo-tk:not(.teo-af-off)');g.classList.toggle('teo-af-off',!any&&!!g.querySelector('.teo-tk'))});
[].forEach.call(el.querySelectorAll('.teo-el-panel'),function(p){var e=p.querySelector('.teo-af-empty'),has=!!p.querySelector('.teo-tk'),vis=!!p.querySelector('.teo-tk:not(.teo-af-off)');
if(cur!=='all'&&has&&!vis){var msg='Nothing here for '+KEYS[cur].toLowerCase()+' yet. ';if(!e){e=D.createElement('p');e.className='teo-af-empty';e.appendChild(D.createTextNode(msg));var b=D.createElement('button');b.type='button';b.textContent='Show all events';b.addEventListener('click',function(){set('all')});e.appendChild(b);p.insertBefore(e,p.firstChild)}else e.firstChild.textContent=msg}else if(e)e.remove()})}
function set(k){cur=k;if(bar)[].forEach.call(bar.querySelectorAll('button'),function(b){b.setAttribute('aria-pressed',b.dataset.k===k?'true':'false')});apply();
try{var u=new URL(location.href);if(k==='all')u.searchParams.delete('for');else u.searchParams.set('for',k);history.replaceState(history.state,'',u)}catch(e){}}
function build(){var el=D.querySelector('.teo-el'),tabs=el&&el.querySelector('.teo-el-tabs');if(!tabs||bar)return !!bar;
bar=D.createElement('div');bar.className='teo-af';bar.setAttribute('role','group');bar.setAttribute('aria-label','Who it is for');
Object.keys(KEYS).forEach(function(k){var b=D.createElement('button');b.type='button';b.dataset.k=k;b.textContent=KEYS[k];b.setAttribute('aria-pressed','false');b.addEventListener('click',function(){set(k)});bar.appendChild(b)});
tabs.parentNode.insertBefore(bar,tabs.nextSibling);
var q='';try{q=new URLSearchParams(location.search).get('for')||''}catch(e){}set(KEYS[q]?q:'all');
new MutationObserver(function(){apply()}).observe(el,{childList:true,subtree:true});return true}
function start(){load().then(function(){var n=0;(function w(){if(build()||++n>60){apply();return}setTimeout(w,250)})()}).catch(function(){})}
if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',start);else start();
})();;

/* ---------- TEO audit fixes v4 (2026-12-01). (1) U-07: on /books, a line under the language filter saying the online catalogue is part of the shelves and the shop holds more books in all three languages. (2) U-08 and U-04: under every journal article, a block with the publication date and author (TEO team) from the journal feed, "Books from this story" (catalogue books named in the article: cover, author, price, Buy on Wolt; matched by title from the Books feed) and "Next story" (the next article in feed order, wrapping to the first). Delete this block to roll back. */
(function(){
if(window.__teoFix4)return;window.__teoFix4=1;
var D=document,P=location.pathname.replace(/\/+$/,'');
var BOOKS='https://feeds.tildaapi.com/api/v2/getfeed/?feeduid=848983918733&projectid=55467503&size=100&slice=',JOUR='https://feeds.tildaapi.com/api/v2/getfeed/?feeduid=107279362163&projectid=55467503&size=100&slice=1';
function dec(s){var t=D.createElement('textarea');t.innerHTML=s||'';return t.value}
function norm(s){return (s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^0-9a-zͰ-ϿЀ-ӿ]+/g,' ').trim()}
function el(t,c,txt){var e=D.createElement(t);if(c)e.className=c;if(txt!=null)e.textContent=txt;return e}
/* (1) U-07 on /books */
if(P==='/books'){
  var NOTE='Online you see part of our shelves. At TEO there are more books in Greek, English and Russian.';
  var put=function(){var bc=D.querySelector('.teo-bc2');if(!bc)return;var chip=[].find.call(bc.querySelectorAll('.teo-bc2-chip'),function(c){return /^\s*Greek\b/.test(c.textContent)});if(!chip)return;var g=chip.parentElement;if(g.nextElementSibling&&g.nextElementSibling.classList.contains('teo-bc2-langnote'))return;var p=el('p','teo-bc2-langnote',NOTE);g.parentNode.insertBefore(p,g.nextSibling)};
  var mo=new MutationObserver(function(){put()});
  var go=function(){put();var bc=D.querySelector('.teo-bc2');if(bc)mo.observe(bc,{childList:true,subtree:true});else setTimeout(go,400)};
  if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',go);else go();
  return}
/* (2) U-08 + U-04 under journal articles */
var m=P.match(/^\/journal\/([^\/]+)$/);if(!m)return;var slug=m[1];
function feed(u){return fetch(u).then(function(r){return r.json()}).then(function(j){return (j&&j.result&&j.result.posts)||[]})}
function books(){var all=[],s=1;function next(){return feed(BOOKS+s).then(function(p){all=all.concat(p);if(p.length===100&&s<8){s++;return next()}return all})}return next()}
function fmt(iso){var d=new Date(iso);if(isNaN(d))return '';try{return new Intl.DateTimeFormat('en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'Europe/Athens'}).format(d)}catch(e){return d.toDateString()}}
function art(){return [].find.call(D.querySelectorAll('#allrecords > .t-rec'),function(r){return /\d+\s*min read/.test(r.textContent)})}
function build(jp,bk){var rec=art();if(!rec||D.querySelector('.teo-js'))return;
  jp=jp.filter(function(p){return p.status==1}).sort(function(a,b){return (+a.fields.sort||0)-(+b.fields.sort||0)});
  var i=-1;jp.forEach(function(p,k){var u=(p.fields.link&&p.fields.link.url)||'';if(u.replace(/\/+$/,'').split('/').pop()===slug)i=k});
  var me=i>=0?jp[i]:null,nx=jp.length>1&&i>=0?jp[(i+1)%jp.length]:null;
  /* column: line up with the article's body text */
  var ref=[].slice.call(rec.querySelectorAll('.tn-elem[data-elem-type="text"]')).filter(function(e){return e.offsetHeight>60}).sort(function(a,b){return b.offsetWidth-a.offsetWidth})[0];
  var box=el('section','teo-js');box.setAttribute('aria-label','About this story');var inn=el('div','teo-js-in');box.appendChild(inn);
  function fit(){if(!ref)return;var r=ref.getBoundingClientRect();if(r.width>200){inn.style.maxWidth=Math.round(r.width+40)+'px';inn.style.marginLeft=Math.max(0,Math.round(r.left-20))+'px';inn.style.marginRight='auto'}}
  var meta=el('div','teo-js-meta');if(me&&me.fields.date)meta.appendChild(el('span','', 'Published '+fmt(me.fields.date)));meta.appendChild(el('span','','Words by TEO team'));if(me&&me.fields.readtime)meta.appendChild(el('span','',dec(me.fields.readtime)));inn.appendChild(meta);
  /* books named in the article */
  var txt=' '+norm(rec.textContent)+' ',seen={},hit=[];
  bk.forEach(function(p){var f=p.fields||{};if(p.status!=1||f.soldout)return;var t=norm(dec(f.title));if(t.length<10||t.indexOf(' ')<0||seen[t])return;if(txt.indexOf(' '+t+' ')>=0){seen[t]=1;hit.push(p)}});
  if(hit.length){inn.appendChild(el('h2','teo-js-h','Books from this story'));var g=el('div','teo-js-books');hit.slice(0,8).forEach(function(p){var f=p.fields,b=el('div','teo-js-bk'),cv=el('span','teo-js-cv');var src=(f.cover&&f.cover.url)||f.cover||f.coverurl;if(typeof src==='string'&&src){var im=el('img');im.src=src.split('#')[0];im.alt='';im.loading='lazy';var cr=(src.match(/#crop=([\d.,]+)/)||[])[1];if(cr){var q=cr.split(',').map(Number),T=q[0]||0,R=q[1]||0,B=q[2]||0,L=q[3]||0,W=100-L-R,H=100-T-B;if(W>10&&H>10){if(q[4])cv.style.aspectRatio=String(q[4]);im.style.cssText='position:absolute;max-width:none;object-fit:fill;width:'+(10000/W)+'%;height:'+(10000/H)+'%;left:'+(-100*L/W)+'%;top:'+(-100*T/H)+'%'}}cv.appendChild(im)}b.appendChild(cv);b.appendChild(el('span','teo-js-bt',dec(f.title)));if(f.author)b.appendChild(el('span','teo-js-ba',dec(f.author)));var row=el('span','teo-js-br');row.appendChild(el('span','',f.price||''));var w=f.wolt&&(f.wolt.url||f.wolt);if(typeof w==='string'&&w){var a=el('a','','Buy →');a.href=w;a.target='_blank';a.rel='noopener';a.setAttribute('aria-label','Buy '+dec(f.title)+' on Wolt');row.appendChild(a)}b.appendChild(row);g.appendChild(b)});inn.appendChild(g)}
  /* next story */
  if(nx){var nf=nx.fields,u=((nf.link&&nf.link.url)||'').replace(/\/+$/,'').split('/').pop();var a=el('a','teo-js-nx');a.style.marginTop='56px';a.href='/journal/'+u;var c=nf.cover&&(nf.cover.url||nf.cover);if(typeof c==='string'&&c){var im=el('img');im.src=c;im.alt='';im.loading='lazy';a.appendChild(im)}var tx=el('span');tx.appendChild(el('span','teo-js-nl','Next story'));tx.appendChild(el('span','teo-js-nt',dec(nf.cardtitle||nf.title)));if(nf.excerpt)tx.appendChild(el('span','teo-js-ne',dec(nf.excerpt)));a.appendChild(tx);inn.appendChild(a)}
  rec.parentNode.insertBefore(box,rec.nextSibling);fit();addEventListener('resize',fit,{passive:true});setTimeout(fit,800);setTimeout(fit,2500)}
function start(){Promise.all([feed(JOUR),books().catch(function(){return []})]).then(function(r){var n=0;(function w(){if(art()){build(r[0],r[1]);return}if(++n<40)setTimeout(w,250)})()}).catch(function(){})}
if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',start);else start();
})();;

/* ---------- TEO tablet links v1.0 (2026-12-01). At 480-1199 px text links that end with a typed arrow get the drawn 12 px arrow and underline, as on desktop and phones (the desktop links code skips scaled tablet layouts). The arrow drawing is read from the links code of the page. Delete: tablets show the typed arrow again. */
(function(){var A,T;function arr(){if(!A)[].some.call(document.scripts,function(s){var m=s.textContent.match(/ARROW='(<svg[^']+)'/);return m&&(A=m[1])});return A}
function fix(a,z){var t=a.textContent.replace(/\s+/g,' ').trim(),m=t.match(/\s*(→|->)$/);if(!m||t.length>60)return;var c=getComputedStyle(a);if(!z&&(parseFloat(c.borderTopWidth)>0||!/rgba\(0, 0, 0, 0\)|transparent/.test(c.backgroundColor)))return;a.dataset.teoL='1';a.textContent='';var u=document.createElement('span'),s=document.createElement('span');u.className='teo-tl-u';u.textContent=t.slice(0,m.index);s.className='teo-tl-a';s.setAttribute('aria-hidden','true');s.innerHTML=A;a.appendChild(u);a.appendChild(s);a.style.cssText+=';white-space:nowrap;text-decoration:none'+(z?';font-weight:400':'')}
function run(){if(!arr())return;var w=innerWidth;[].forEach.call(document.querySelectorAll('#allrecords a'),function(a){if(a.dataset.teoL||!a.offsetWidth||a.querySelector('svg,img')||a.closest('.teo-mc-ov,.teo-cm-rec,#rec5763439603'))return;var el=a.closest('.tn-elem');if(el){if(w>1199||el.getAttribute('data-elem-type')!=='text')return;fix(a,1)}else fix(a,0)})}
function later(){clearTimeout(T);T=setTimeout(run,400)}
addEventListener('load',function(){setTimeout(run,2200)});setTimeout(run,2200);addEventListener('scroll',later,{passive:true});addEventListener('resize',later,{passive:true})})();;
