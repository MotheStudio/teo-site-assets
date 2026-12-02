/* TEO header & menu v1.0, moved 2026-12-02 from Tilda T131 blocks (16 identical copies, one per page) to GitHub MotheStudio/teo-site-assets, served by jsDelivr.
   The Tilda block now holds only the <script src> line, at the same place on the page. This file runs there synchronously, like the old inline code:
   it inserts each <style> right before its own <script> tag, in the original order, then runs each part in turn.
   One orange (2026-12-02): the dark orange #B8461C in the styles is written as the brand #D65323 (the "one orange" script used to swap it at runtime). Notes below still mention #B8461C where they describe the old design. */
(function(){
var S=document.currentScript,P=S&&S.parentNode;
function __teoCss(c){var e=document.createElement("style");e.textContent=c;if(P)P.insertBefore(e,S);else document.head.appendChild(e)}
/* RU: TEO header & menu v1.0 · все страницы с шапкой и меню, один блок вместо девяти. Части идут подряд, у каждой ниже своё описание: menu button v2.3 · menu hover v3.3 · header logo v1.1 · header underlay v1.2 · menu grid align v1.3 · menu wipe v1.3 · logo scroll v1.0 · menu phone v1.1 · phone header v1.0. Правим на Home, обновляем запись «TEO header & menu» в библиотеке блоков и заменяем копии на страницах.
     EN: TEO header & menu v1.0 · every page with the header and the menu, one block instead of nine. The parts follow one another, each with its own description below: menu button v2.3 · menu hover v3.3 · header logo v1.1 · header underlay v1.2 · menu grid align v1.3 · menu wipe v1.3 · logo scroll v1.0 · menu phone v1.1 · phone header v1.0. Edit on Home, sync the "TEO header & menu" entry in the block library and replace the copies on the pages. */
/* RU: TEO menu button v2.3 · все страницы, один код. Кнопка «Menu / Close» в шапке: стоит на месте бургера из Zero (правый край и вертикальный центр), старые элементы со ссылкой #menu и старый крестик #menu-close скрыты; открывает и закрывает полноэкранное меню, содержимое меню проявляется колонка за колонкой. Крестик Close при наведении поворачивается на 8° (200 мс туда, 160 мс обратно), при «уменьшении движения» без поворота.
     EN: TEO menu button v2.3 · every page, one code. The "Menu / Close" button in the header: it sits where the Zero burger was (right edge and vertical centre), the old elements linking to #menu and the old #menu-close cross are hidden; it opens and closes the fullscreen menu, the menu content fades up column by column. The Close cross turns 8° on hover (200 ms in, 160 ms out), no turn with reduced motion. */
__teoCss("\n#teo-mc{--k:1;--pl:20px;--pr:20px;font-family:'Work Sans',sans-serif}#teo-mc{position:fixed;top:calc(34px + (40px*var(--k) - 44px)/2);right:calc(var(--pr) - 10px);z-index:100000;display:inline-flex;align-items:center;gap:12px;min-width:44px;height:44px;padding:0 10px;margin:0;border:0;border-radius:6px;background:transparent;color:#0f0f0f;font:400 calc(16px*var(--k))/1 'Work Sans',sans-serif;letter-spacing:0;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:color .25s ease,opacity .28s ease,transform .3s cubic-bezier(.65,0,.35,1)}#teo-mc.hide{opacity:0;transform:translateY(-130%);pointer-events:none}#teo-mc.away{opacity:0;visibility:hidden;pointer-events:none;transition:color .3s ease,opacity .25s ease,visibility 0s linear .25s}#teo-mc.lt{color:#fefcf6}#teo-mc.open{color:#0f0f0f}#teo-mc .mc-lb{display:inline-grid;height:1.25em;overflow:hidden;line-height:1.25em;transition:color .25s ease}#teo-mc .mc-lb span{display:block;transition:transform .42s cubic-bezier(.65,0,.35,1),opacity .3s ease}#teo-mc .mc-lb span{grid-area:1/1;white-space:nowrap}#teo-mc .mc-lb span+span{transform:translateY(100%);opacity:0}#teo-mc.open .mc-lb span:first-child{transform:translateY(-100%);opacity:0}#teo-mc.open .mc-lb span+span{transform:none;opacity:1}#teo-mc svg{display:block;width:38px;height:27px;overflow:visible}#teo-mc .xg{opacity:0}#teo-mc .xg path{fill:currentColor;stroke:currentColor;stroke-width:7;stroke-linejoin:round}#teo-mc svg>path{fill:none;stroke:currentColor;stroke-width:.9;stroke-linecap:round;stroke-linejoin:round}#teo-mc svg{color:inherit;transition:color .25s ease}#teo-mc.open:focus-visible,#teo-mc.open:focus-visible svg{color:#d65323}#teo-mc.open:focus-visible .mc-lb{color:#d65323}@media(hover:hover){#teo-mc.open:hover,#teo-mc.open:hover svg{color:#d65323}#teo-mc.open:hover .mc-lb{color:#d65323}}#teo-mc:focus{outline:none}#teo-mc:focus-visible{outline:2px solid #d65323;outline-offset:2px}\n#teo-mc .mc-lb{color:inherit}\nbody.teo-mc-on .teo-menu-trigger,body.teo-mc-on .teo-mc-old{opacity:0!important;pointer-events:none!important}\nbody.teo-mc-on .teo-menu-trigger *,body.teo-mc-on .teo-mc-old *{pointer-events:none!important}\n.teo-mc-ov{-webkit-clip-path:inset(0 100% 0 0);clip-path:inset(0 100% 0 0);transition:clip-path .6s cubic-bezier(.65,0,.35,1),-webkit-clip-path .6s cubic-bezier(.65,0,.35,1)}\nbody.teo-nv-on #allrecords .teo-mc-ov{transform:none!important;visibility:visible!important}\nbody.teo-nv-on #allrecords .teo-mc-ov *{visibility:inherit!important}\nbody.teo-nv-vis #allrecords .teo-mc-ov{-webkit-clip-path:inset(0 0 0 0);clip-path:inset(0 0 0 0)}\nbody.teo-nv-closing #allrecords .teo-mc-ov{transition-duration:.42s;pointer-events:none!important}\nbody.teo-nv-closing #allrecords .teo-mc-ov *{pointer-events:none!important}\n.teo-mc-ov .teo-mc-in{opacity:0;translate:0 14px;transition:opacity .45s ease,translate .55s cubic-bezier(.2,.75,.25,1)}\nbody.teo-nv-vis .teo-mc-ov .teo-mc-in{opacity:1;translate:0 0}\nbody.teo-nv-closing .teo-mc-ov .teo-mc-in{transition-delay:0s!important}\n@media(prefers-reduced-motion:reduce){#teo-mc,#teo-mc *,.teo-mc-ov,.teo-mc-ov *{transition-duration:.01ms!important;transition-delay:0s!important}.teo-mc-ov{-webkit-clip-path:none!important;clip-path:none!important}}\n\n/* Close cross answers like the popup cards: 8° turn, 200 ms in / 160 ms out; reduced motion: none */#teo-mc .xf{transform-box:fill-box;transform-origin:50% 50%;transition:transform .16s cubic-bezier(.22,1,.36,1)}@media(hover:hover){#teo-mc.open:hover .xf{transform:rotate(8deg);transition-duration:.2s}}#teo-mc.open:focus-visible .xf{transform:rotate(8deg)}@media(prefers-reduced-motion:reduce){#teo-mc .xf{transition:none!important;transform:none!important}}\n");
try{(function(){
if(window.teoMcV2)return;window.teoMcV2=1;
var D=document,H=D.documentElement,B=function(){return D.body},OPEN='teo-menu-open',
RM=window.matchMedia?matchMedia('(prefers-reduced-motion:reduce)'):{matches:false},
btn,paths,xg,ov,trig,isOpen=false,closeT=0,raf=0,hid=0,lastY=0,dn=0,up=0,pos=null,last=null;
var J=[[[-.6,0,.4,.3],[.9,.9,-.3,1.1],[0,-.7,1.2,-.5],[2.5,.35,.2,.2]],[[.2,.2,-.5,-.2],[-.4,-.9,.6,-.6],[1.1,.8,1.6,.9],[0,-.3,3.5,0]],[[-.3,-.1,.6,.2],[.7,1,-.5,.7],[-.6,-.6,1.3,-.9],[1.8,.4,-.2,.5]]];var ST={d:[{a:[3,5.6],b:[31,5],c:[.5,-.4]},{a:[3.4,12.3],b:[30.4,11.7],c:[-.6,.6]},{a:[4.2,18.7],b:[31,18.9],c:[.4,-.5]}],h:[{a:[3,6.4],b:[31,4.2],c:[1.9,-1.6]},{a:[3.4,13.1],b:[30.8,10.9],c:[2.1,-1.7]},{a:[4.2,19.6],b:[31,17.6],c:[1.8,-1.5]}],o:[{a:[7.5,3.8],b:[26.5,20.2],c:[.6,-.5]},{a:[16,12],b:[18,12],c:[0,0]},{a:[7.5,20.2],b:[26.5,3.8],c:[-.5,.6]}]};var cur={h:0,o:0},tgt={h:0,o:0},anim={};function sm(t){t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)}
function mix(a,b,t){return a+(b-a)*t}
function ease(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}
function mixS(s1,s2,t){return{a:[mix(s1.a[0],s2.a[0],t),mix(s1.a[1],s2.a[1],t)],b:[mix(s1.b[0],s2.b[0],t),mix(s1.b[1],s2.b[1],t)],c:[mix(s1.c[0],s2.c[0],t),mix(s1.c[1],s2.c[1],t)]}}
function pt(p){return p[0].toFixed(2)+' '+p[1].toFixed(2)}
function strokeD(s,jit,amp){amp=amp==null?1:amp;var ax=s.a[0],ay=s.a[1],bx=s.b[0],by=s.b[1],dx=bx-ax,dy=by-ay,len=Math.sqrt(dx*dx+dy*dy)||1,nx=-dy/len,ny=dx/len,ux=dx/len,uy=dy/len,d='',prevE=null,prevDir=null;for(var k=0;k<jit.length;k++){var j=jit[k],fw=k%2===0,A=[ax+ux*j[0]*amp+nx*j[1]*amp,ay+uy*j[0]*amp+ny*j[1]*amp],B=[bx-ux*j[2]*amp+nx*j[3]*amp,by-uy*j[2]*amp+ny*j[3]*amp];var S=fw?A:B,E=fw?B:A,sg=fw?1:-1,c0=s.c[0]*amp,c1=s.c[1]*amp,P1=[A[0]+(B[0]-A[0])/3+nx*c0,A[1]+(B[1]-A[1])/3+ny*c0],P2=[A[0]+2*(B[0]-A[0])/3+nx*c1,A[1]+2*(B[1]-A[1])/3+ny*c1];if(!fw){var t=P1;P1=P2;P2=t};if(k===0)d+='M'+pt(S);else{var o=1.5*amp;d+='C'+pt([prevE[0]+ux*o*prevDir,prevE[1]+uy*o*prevDir])+' '+pt([S[0]+ux*o*prevDir,S[1]+uy*o*prevDir])+' '+pt(S)}
d+='C'+pt(P1)+' '+pt(P2)+' '+pt(E);prevE=E;prevDir=sg}
return d}
function render(){var h=cur.h*(1-cur.o),o=ease(Math.max(0,Math.min(1,cur.o)));for(var i=0;i<3;i++){var s=mixS(ST.d[i],ST.h[i],h);s=mixS(s,ST.o[i],o);if(i===1){s.b[0]=mix(mix(ST.d[1].b[0],ST.h[1].b[0],h),17.5,Math.min(1,o*1.25));paths[i].style.opacity=Math.max(0,1-o*1.8)}
paths[i].setAttribute('d',strokeD(s,J[i],mix(1.25,.5,o)));if(i!==1)paths[i].style.opacity=1-sm((o-.5)/.45)}
var xo=sm((o-.4)/.55),hv=0,sc=.056*(.88+.12*xo)*(1+.03*hv),sy=.056*(.88+.12*xo)*(1-.02*hv);xg.style.opacity=xo;xg.setAttribute('transform','translate('+(17+.4*hv).toFixed(3)+' '+(12-.3*hv).toFixed(3)+') scale('+sc.toFixed(5)+' '+sy.toFixed(5)+') translate(-209.55 -205.15)')}
function tween(key,to,dur){tgt[key]=to;if(RM.matches){cur[key]=to;render();return}
var from=cur[key],t0=null,span=Math.abs(to-from);if(!span)return;dur=dur*Math.max(.35,span);anim[key]=function(ts){if(t0===null)t0=ts;var t=Math.min(1,(ts-t0)/dur),e=key==='h'?(1-Math.pow(1-t,3)):t;cur[key]=from+(to-from)*e;render();if(t<1&&tgt[key]===to)requestAnimationFrame(anim[key])};requestAnimationFrame(anim[key])}
var rt=0;function retrace(){var x=xg&&xg.querySelector('.xf');if(!isOpen||RM.matches||!x||!x.animate)return;var n=Date.now();if(n-rt<350)return;rt=n;0/* the hover jiggle is gone; the X turns 8° in CSS like the card crosses */}

/* every Zero Block element linking to #menu (burger + its "Menu" text) is hidden; the rightmost one is the anchor for the position */
function findTrig(){var a=D.querySelectorAll('a[href="#menu"]'),best=null,br=-1e9;for(var i=0;i<a.length;i++){var e=a[i].closest('.tn-elem');if(!e||(ov&&ov.contains(e)))continue;e.classList.add('teo-mc-old');var r=e.getBoundingClientRect().right;if(!best||r>br){best=e;br=r}}return best}
function findOv(){var a=D.querySelector('a[href="#menu-close"]');return a&&a.closest('.r')}
/* button sits where the old burger was: right edge and vertical centre of the Zero Block burger */
function measure(){if(!btn)return;var cw=H.clientWidth,r=trig&&trig.getBoundingClientRect();
 var hdr=trig&&trig.closest('.teo-smart-header'),ok=!hdr||hdr.classList.contains('is-visible'),ty=0;if(hdr){try{ty=new DOMMatrix(getComputedStyle(hdr).transform).m42||0}catch(x){}}
 if(r&&r.width&&r.height&&getComputedStyle(trig).display!=='none'&&r.bottom>0&&r.top<innerHeight&&(ok||!pos)){pos={pr:Math.max(12,cw-r.right),top:r.top-ty+r.height/2-22,ok:ok}}
 if(!pos)pos={pr:Math.max(16,(cw-1200)/2+20),top:32};
 btn.style.setProperty('--pr',pos.pr.toFixed(1)+'px');btn.style.top=pos.top.toFixed(1)+'px'}
/* hide the old close X: the #menu-close hit area and the small elements under it */
function hideOldClose(){if(!ov||ov._mcHid)return;var a=ov.querySelector('a[href="#menu-close"]'),c=a&&a.closest('.tn-elem');if(!c)return;var cr=c.getBoundingClientRect();if(!cr.width)return;ov._mcHid=1;c.classList.add('teo-mc-old');
 [].forEach.call(ov.querySelectorAll('.tn-elem'),function(e){if(e===c)return;var r=e.getBoundingClientRect();if(!r.width||r.width>90||r.height>90)return;var x=r.left+r.width/2,y=r.top+r.height/2;if(x>cr.left-30&&x<cr.right+30&&y>cr.top-30&&y<cr.bottom+40)e.classList.add('teo-mc-old')})}
/* stagger: content fades up column by column, top to bottom (like /v1: heading .22s, links .3s+) */
function stagger(){if(!ov||ov._mcSt)return;var els=[].filter.call(ov.querySelectorAll('.tn-elem'),function(e){if(e.classList.contains('teo-mc-old'))return false;var r=e.getBoundingClientRect();return r.width&&r.height&&r.width<innerWidth*.9&&r.height<innerHeight*.9});if(!els.length)return;ov._mcSt=1;
 var mid=innerWidth/2;els.map(function(e){var r=e.getBoundingClientRect();return {e:e,y:r.top,col:(r.left+r.width/2)<mid?0:1}}).sort(function(a,b){return a.col-b.col||a.y-b.y}).forEach(function(o,i,arr){var n=arr.filter(function(p){return p.col===o.col&&p.y<o.y-4}).length;var dl=(o.col?.3:.22)+Math.min(n,10)*.05;o.e.classList.add('teo-mc-in');o.e.style.transitionDelay=dl.toFixed(2)+'s,'+dl.toFixed(2)+'s'})}
function lum(c){var m=c.match(/[\d.]+/g);if(!m)return null;if(m.length>3&&+m[3]<.5)return null;var f=function(v){v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)};return .2126*f(+m[0])+.7152*f(+m[1])+.0722*f(+m[2])}
function reveal(){if(hid){hid=0;btn.classList.remove('hide')}dn=0;up=0}
function smart(){var y=pageYOffset,d=y-lastY;lastY=y;if(y<=24){reveal();return}if(y<innerHeight){reveal();return}if(d>0){up=0;dn+=d;if(dn>14&&!hid){hid=1;btn.classList.add('hide')}}else if(d<0){dn=0;up-=d;if(up>56&&hid)reveal()}}
function blocked(){var b=B();return b.classList.contains('teo-cafe-open')||b.classList.contains('teo-news-open')}
function tone(){raf=0;if(!btn)return;if(isOpen){btn.classList.remove('away','hide','lt');lastY=pageYOffset;return}
 var hdr=trig&&trig.closest('.teo-smart-header'),away=blocked();
 if(hdr){away=away||!hdr.classList.contains('is-visible');btn.classList.remove('hide')}else smart();
 if(!away&&!(pos&&pos.ok))measure();btn.classList.toggle('away',away);if(away||hid)return;
 var r=btn.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,els=D.elementsFromPoint?D.elementsFromPoint(x,y):[],l=null;
 for(var i=0;i<els.length&&l===null;i++){var e=els[i];if(e===btn||btn.contains(e)||(e.closest&&e.closest('.teo-mc-old,.teo-menu-trigger')))continue;var tr=trig&&trig.closest('.r'),inT=tr&&tr.contains(e);for(var n=e;n&&n.nodeType===1&&l===null;n=n.parentElement){if(inT&&n===tr.parentElement)break;l=lum(getComputedStyle(n).backgroundColor)}}/* a transparent floating header is looked through */
 btn.classList.toggle('lt',l!==null&&l<.25)}/* <.25: cream ink on orange, olive and black (never dark text on orange) */
function q(){if(!raf)raf=requestAnimationFrame(tone)}
function sync(){var o=B().classList.contains(OPEN);if(o===isOpen)return;isOpen=o;clearTimeout(closeT);
 if(o){last=D.activeElement!==btn?D.activeElement:null;B().classList.remove('teo-nv-closing');B().classList.add('teo-nv-on');if(ov){ov.getBoundingClientRect();hideOldClose();stagger()}
  btn.classList.add('open');btn.classList.remove('lt','hide','away');btn.setAttribute('aria-expanded','true');btn.setAttribute('aria-label','Close menu');tween('o',1,420);
  requestAnimationFrame(function(){requestAnimationFrame(function(){if(isOpen)B().classList.add('teo-nv-vis')})})}
 else{B().classList.add('teo-nv-closing');B().classList.remove('teo-nv-vis');btn.classList.remove('open');btn.setAttribute('aria-expanded','false');btn.setAttribute('aria-label','Open menu');tween('o',0,400);
  closeT=setTimeout(function(){if(!isOpen){B().classList.remove('teo-nv-on','teo-nv-closing');q()}},RM.matches?0:460);
  if(last&&last.focus&&D.contains(last))last.focus({preventScroll:true})}}
function toggle(){var b=B();b.classList.toggle(OPEN,!b.classList.contains(OPEN))}
function init(){if(D.getElementById('teo-mc'))return true;ov=findOv();trig=findTrig();if(!trig||!ov)return false;
 ov.classList.add('teo-mc-ov');
 btn=D.createElement('button');btn.id='teo-mc';btn.className='away';btn.type='button';btn.setAttribute('aria-haspopup','dialog');if(ov.id)btn.setAttribute('aria-controls',ov.id);btn.setAttribute('aria-expanded','false');btn.setAttribute('aria-label','Open menu');
 btn.innerHTML='<span class="mc-lb" aria-hidden="true"><span>Menu</span><span>Close</span></span><svg viewBox="0 0 34 24" aria-hidden="true" focusable="false"><path/><path/><path/><g class="xg"><path class="xf" d="M 328.8 291.7 C 353.2 318.4 377.6 345.3 402.0 372.5 C 407.6 378.8 411.8 383.7 414.4 387.3 C 415.3 388.5 415.6 389.8 415.3 391.3 C 414.3 395.9 409.1 395.3 406.2 392.9 C 394.2 383.0 380.6 370.7 372.7 363.8 C 369.9 366.4 366.8 366.8 363.4 364.9 C 354.8 360.1 346.4 354.4 338.2 347.8 C 311.4 326.4 286.1 304.4 262.2 282.1 C 277.9 298.3 291.7 313.0 303.7 326.2 C 313.2 336.8 320.9 344.9 326.7 350.5 C 334.0 357.4 343.6 366.1 354.2 376.1 C 354.9 376.8 355.8 377.7 356.8 378.9 C 359.3 382.1 363.9 387.6 370.5 395.6 C 370.8 396.9 370.3 397.5 369.2 397.1 C 360.5 391.2 353.7 386.0 345.8 378.6 C 325.0 359.4 308.1 342.7 294.9 328.6 C 271.6 303.7 246.0 276.8 218.1 248.0 C 187.2 282.4 153.6 318.0 117.5 354.7 C 107.6 364.6 95.3 376.4 80.4 389.8 C 74.8 394.8 69.3 399.4 63.8 403.4 C 58.7 407.1 51.0 413.7 46.2 408.2 C 44.3 406.0 44.9 402.1 45.9 399.8 C 49.6 390.9 54.6 382.4 60.9 374.2 C 52.7 371.3 55.6 365.4 58.5 359.9 C 60.8 355.7 63.4 351.6 66.3 347.7 C 72.8 338.9 79.7 330.3 87.1 322.0 C 100.0 307.4 112.1 294.3 123.4 282.6 C 123.8 282.1 124.6 280.9 125.8 279.7 C 123.1 282.6 121.4 284.5 120.6 285.2 C 96.3 309.8 76.4 329.6 55.2 351.4 C 39.7 367.4 29.2 378.1 23.6 383.5 C 18.0 388.8 12.1 394.6 5.8 401.0 C 4.3 402.2 2.5 402.0 1.1 400.9 C 0.4 400.2 0.0 399.3 0.0 398.4 C 0.0 397.5 0.3 396.6 0.9 395.9 C 7.7 388.4 11.9 383.5 13.4 381.3 C 15.8 377.7 20.4 372.0 27.0 364.4 C 65.2 320.4 91.0 291.0 104.4 276.0 C 115.4 263.7 137.4 239.3 170.6 203.0 C 140.2 174.5 109.9 145.6 79.9 116.4 C 61.7 98.8 44.7 80.7 29.0 62.1 C 25.3 57.7 13.3 43.4 18.2 38.6 C 22.5 34.3 29.3 36.8 34.0 39.3 C 38.1 41.4 42.1 43.8 46.4 47.1 C 46.0 46.2 45.7 45.5 45.2 44.7 C 43.9 43.0 44.9 41.1 46.3 39.6 C 50.5 35.3 55.0 41.3 58.5 44.9 C 69.2 55.8 78.6 65.6 86.7 74.3 C 91.3 79.2 96.5 84.1 102.3 89.2 C 124.0 108.1 150.7 132.4 182.5 162.1 C 190.8 169.9 195.5 174.1 196.5 174.7 C 194.7 172.8 192.9 171.2 191.2 169.5 C 160.2 140.1 130.8 111.1 102.9 82.5 C 83.4 62.5 69.7 48.1 55.4 28.9 C 52.4 24.9 49.8 21.0 47.5 17.0 C 46.7 15.5 46.8 14.1 48.0 12.8 C 49.7 10.9 51.8 10.7 54.2 12.0 C 68.1 20.0 80.8 31.1 92.1 41.4 C 118.4 65.3 143.6 89.9 167.7 115.3 C 182.8 131.1 196.8 146.1 210.4 160.6 C 245.4 122.2 280.1 84.0 317.5 48.1 C 323.0 42.7 328.4 37.8 333.7 33.4 C 347.9 21.3 360.8 10.3 376.0 1.2 C 377.4 0.3 379.0 -0.6 380.8 0.5 C 382.6 1.6 383.1 3.4 382.1 5.7 C 381.0 8.1 379.9 10.2 378.6 11.9 C 381.0 12.0 382.9 13.0 384.6 14.7 C 388.8 19.2 387.1 26.3 384.4 31.8 L 411.9 9.9 C 412.8 9.2 413.8 8.9 414.9 9.0 C 416.0 9.1 417.0 9.6 417.8 10.4 L 418.0 10.6 C 418.3 11.0 418.6 11.4 418.8 11.9 C 419.0 12.4 419.1 12.9 419.1 13.5 C 419.1 14.0 419.0 14.5 418.8 15.0 C 418.5 15.5 418.2 16.0 417.9 16.3 C 414.1 19.9 410.5 23.1 407.0 25.9 C 391.5 38.5 380.2 47.6 373.1 53.5 C 372.2 54.2 371.4 55.1 370.8 56.0 C 355.7 79.8 338.7 99.6 318.4 121.8 C 298.4 143.6 274.3 169.3 246.0 198.8 L 249.6 202.3 C 271.1 178.9 292.4 156.2 313.6 134.0 C 341.3 105.1 367.3 82.1 401.4 51.8 C 404.3 49.1 407.6 46.5 411.1 43.9 L 411.5 44.3 C 410.6 45.8 409.3 47.2 407.8 48.7 C 376.6 78.8 351.4 103.7 321.1 136.0 C 299.2 159.5 277.0 183.5 254.4 208.1 C 270.7 226.0 280.4 237.0 283.8 241.1 C 287.3 245.5 291.1 249.5 295.2 252.9 C 314.7 269.6 334.6 285.7 354.4 302.6 C 363.9 310.6 372.2 319.0 381.7 327.9 C 386.5 332.3 391.8 338.4 397.6 346.0 C 399.1 348.0 401.1 351.0 398.8 353.2 C 397.2 354.7 395.1 355.0 392.7 354.0 C 388.2 352.2 383.8 349.9 379.3 347.1 C 377.1 345.8 376.7 343.0 379.4 341.4 C 383.1 342.3 385.3 344.3 388.4 345.8 C 388.6 345.7 388.6 345.6 388.6 345.5 C 386.2 343.0 383.4 340.3 380.1 337.4 C 371.9 330.0 363.8 322.6 355.7 315.1 C 349.9 309.6 341.0 301.9 328.8 291.7 Z M 315.1 88.2 C 316.3 87.0 317.2 86.1 317.8 85.5 C 334.5 70.9 351.0 57.0 367.2 43.9 C 371.8 38.4 378.8 28.4 379.0 20.8 C 376.0 19.4 373.6 19.8 371.7 21.9 C 368.8 25.4 366.2 28.6 363.9 31.3 C 346.2 52.8 330.7 70.9 317.4 85.8 C 316.7 86.6 315.9 87.4 315.1 88.2 Z M 359.7 24.5 C 337.7 41.7 316.3 61.7 297.2 81.6 C 275.4 104.4 248.7 133.1 217.1 167.7 L 221.7 172.3 C 243.3 151.8 262.6 132.9 279.7 115.6 C 281.9 113.3 294.4 99.8 317.3 74.9 C 323.8 67.8 331.1 59.5 339.1 50.0 C 340.1 48.7 346.9 40.4 359.7 24.6 Z M 64.8 27.9 C 68.0 32.1 71.4 36.2 75.1 40.4 C 84.7 51.0 94.2 61.2 103.8 70.9 C 124.9 92.4 145.9 113.4 166.9 133.9 C 181.4 148.1 193.3 159.8 202.6 169.1 L 204.6 166.9 C 176.5 135.6 147.4 104.9 117.0 75.0 C 102.5 60.6 87.5 46.8 72.1 33.5 C 70.8 32.3 68.4 30.5 64.8 27.9 Z M 128.3 151.5 C 113.2 135.0 104.4 125.4 101.8 122.6 C 95.5 115.8 87.0 105.9 76.2 92.8 C 68.2 83.0 61.0 73.0 54.8 62.8 C 47.8 57.2 40.8 52.1 33.5 47.5 C 31.0 45.8 28.2 44.4 25.3 43.3 C 27.0 46.1 29.5 49.8 33.0 54.3 C 37.9 60.8 43.6 67.5 50.1 74.4 C 75.8 101.4 101.7 127.2 128.0 151.8 Z M 346.8 75.0 C 315.6 101.7 285.1 129.0 257.5 158.9 C 252.3 164.5 244.2 173.2 233.3 185.1 C 235.9 187.3 238.0 190.3 240.6 192.5 C 279.1 151.8 314.4 115.5 346.8 75.0 Z M 180.5 192.3 L 189.2 183.6 C 162.2 158.7 146.2 143.7 140.9 138.6 C 114.4 112.7 100.0 98.7 97.7 96.3 C 90.4 89.2 84.4 84.6 74.1 76.2 C 82.0 86.0 89.0 94.3 95.0 101.1 C 123.4 133.1 151.9 163.5 180.5 192.3 Z M 140.9 249.1 C 153.6 236.2 166.8 223.7 180.4 211.5 L 177.7 209.0 L 140.9 249.0 Z M 87.8 350.3 C 105.1 335.1 121.7 319.3 137.6 302.7 C 156.9 282.5 178.7 259.4 202.9 233.3 L 195.8 226.1 C 157.4 267.9 121.4 309.3 87.8 350.2 Z M 336.6 334.7 C 331.7 329.7 325.9 323.7 319.2 316.6 C 296.3 292.1 274.8 268.8 254.7 246.8 C 248.4 239.8 242.4 233.6 236.8 228.0 L 227.5 238.2 C 250.1 259.2 272.2 279.4 293.7 298.8 C 307.9 311.5 322.2 323.5 336.6 334.7 Z M 176.4 236.6 C 173.4 239.7 170.6 242.5 168.2 245.2 C 163.0 250.9 160.1 254.1 159.7 254.6 C 135.5 280.3 112.1 305.9 89.5 331.4 C 82.9 338.8 76.8 346.2 71.2 353.6 C 67.9 358.1 65.1 362.7 62.8 367.4 C 64.6 366.5 65.9 365.3 66.9 364.0 C 99.2 321.0 136.4 280.4 176.4 236.6 Z M 54.3 400.0 C 54.3 400.1 54.3 400.2 54.4 400.3 C 54.5 400.3 54.6 400.3 54.7 400.3 C 64.9 392.5 74.8 384.2 84.4 375.1 C 92.9 367.0 103.0 357.6 109.5 351.2 C 145.4 315.5 179.6 279.3 212.3 242.6 L 208.5 238.8 C 181.3 268.1 158.8 291.9 140.9 310.3 C 122.3 329.4 104.7 347.1 84.5 363.4 C 79.9 367.2 75.6 369.8 71.9 371.2 C 65.2 380.5 59.3 390.1 54.3 400.0 Z M 354.8 334.6 C 350.5 330.3 342.9 321.9 332.0 309.6 C 318.5 294.2 304.2 280.0 289.1 267.0 C 297.4 275.8 313.7 293.1 338.2 318.9 C 346.4 327.6 351.9 332.9 354.5 334.9 C 354.7 335.0 354.8 334.9 354.8 334.6 Z"/></g></svg>';
 B().appendChild(btn);paths=btn.querySelectorAll('svg>path');xg=btn.querySelector('.xg');render();measure();B().classList.add('teo-mc-on');
 btn.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();toggle()});
 btn.addEventListener('pointerenter',function(e){if(e.pointerType!=='touch'){tween('h',1,260);retrace()}});
 btn.addEventListener('pointerleave',function(){tween('h',0,320)});
 btn.addEventListener('focus',function(){if(btn.matches(':focus-visible')){tween('h',1,260);retrace()}reveal()});
 btn.addEventListener('blur',function(){tween('h',0,320)});
 new MutationObserver(function(){sync();q()}).observe(B(),{attributes:true,attributeFilter:['class']});
 new MutationObserver(q).observe(H,{attributes:true,attributeFilter:['class']});
 var hdr=trig.closest('.r');if(hdr)new MutationObserver(q).observe(hdr,{attributes:true,attributeFilter:['class','style']});
 addEventListener('scroll',q,{passive:true});addEventListener('resize',function(){var p=pos;pos=null;measure();if(!pos)pos=p;q()},{passive:true});
 D.addEventListener('keydown',function(e){if(e.key==='Tab'&&!isOpen)reveal()},true);
 sync();tone();setTimeout(function(){measure();q()},900);setTimeout(q,2500);return true}
function boot(n){if(!init()&&n<60)setTimeout(function(){boot(n+1)},150)}
if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',function(){boot(0)},{once:true});else boot(0);
})();
}catch(e){console.error("TEO header & menu v1.0",e)}
/* RU: TEO menu hover v3.3 · все страницы, блок меню. Загнутый уголок страницы выглядит как настоящая сложенная бумага: тень только под отгибом, мягко выпуклый сгиб, затенённый оборот с тонкой светлой линией и зерном бумаги. При наведении уголок отгибается дальше, как приподнятая страница (~700 мс, так же плавно обратно); клик по уголку закрывает меню. Правый край оглавления (номера 01–06) стоит на правом краю крестика Close. Наведение на строку: буквы по одной становятся курсивными и ржавыми (шаг 22 мс), слово сдвигается на 8 px. При «уменьшении движения» уголок статичен.
     EN: TEO menu hover v3.3 · every page, the menu block. The dog-ear looks like real folded paper: a shadow only under the flap, a gently convex crease, a shaded back with a thin bright line and paper grain. On hover the corner peels back like a lifted page (~700 ms, the same smooth way back); a click on the dog-ear closes the menu. The right edge of the contents list (numbers 01–06) sits on the right edge of the Close cross. Row hover: letters turn italic and rust one by one (22 ms steps), the word moves 8 px. Reduced motion: static corner. */
__teoCss("\n@media (hover:hover){\n.teo-mh-t .tn-atom,.teo-mh-n .tn-atom,.teo-mh-r .tn-atom{transition:color .2s ease-out,transform .2s ease-out!important}\n.teo-mh-t .tn-atom a{display:inline-block;white-space:nowrap}\n.teo-mh-ch{display:inline-block;transition:color .2s ease-out}\n.teo-mh-ch.on{font-style:italic;color:#d65323}\n.teo-mh-l .tn-atom{transition:opacity .2s ease-out,border-color .2s ease-out,clip-path .2s ease-out!important;clip-path:inset(0 0 0 0)}\n.teo-mh-on.teo-mh-n .tn-atom,.teo-mh-on.teo-mh-r .tn-atom{color:#d65323!important;transition-duration:.3s!important}\n.teo-mh-on.teo-mh-t .tn-atom{transform:translateX(8px);transition-duration:.3s!important}\n.teo-mh-on.teo-mh-n .tn-atom{transform:translateX(-4px)}\n.teo-mh-on.teo-mh-l .tn-atom{opacity:1!important;border-color:#d65323!important;clip-path:inset(0 0 0 var(--teo-mh-cut,8px));transition-duration:.3s!important}\n}\n@media (prefers-reduced-motion:reduce){\n.teo-mh-on.teo-mh-t .tn-atom,.teo-mh-on.teo-mh-n .tn-atom{transform:none}\n.teo-mh-on.teo-mh-l .tn-atom{clip-path:inset(0 0 0 var(--teo-mh-cut0,0px))}\n.teo-mh-ch{transition:none}\n}\n.teo-mh-pre{position:absolute;left:-9999px;top:0;font:italic 40px 'Instrument Serif',serif;visibility:hidden;pointer-events:none}\n/* spread centring: left group on the left page centre */\n@media (min-width:1201px){\n.r:has(.teo-menu-close) .tn-elem[data-elem-id=\"1794501000000000006\"],.r:has(.teo-menu-close) .tn-elem[data-elem-id=\"1794715700000000013\"],.r:has(.teo-menu-close) .tn-elem[data-elem-id=\"1794715700000000014\"],.r:has(.teo-menu-close) .tn-elem[data-elem-id=\"1794501000000000031\"],.r:has(.teo-menu-close) .tn-elem[data-elem-id=\"1794501000000000032\"],.r:has(.teo-menu-close) .tn-elem[data-elem-id=\"1794501000000000033\"],.r:has(.teo-menu-close) .tn-elem[data-elem-id=\"1794501000000000034\"],.r:has(.teo-menu-close) .tn-elem[data-elem-id=\"1794501000000000035\"],.r:has(.teo-menu-close) .tn-elem[data-elem-id=\"1794501000000000036\"]{margin-left:calc((1200px - 100vw)/4)!important}\n}\n\n/* dog-ear (desktop) */\n@property --teo-fold{syntax:'<length>';inherits:true;initial-value:76px}\n@media (min-width:1200px){\n.teo-mc-ov{--teo-fold:76px}\nhtml body .teo-mc-ov{background-color:transparent!important}\n.teo-mc-ov .t396__artboard{-webkit-clip-path:polygon(0 0,calc(100% - var(--teo-fold)) 0,100% var(--teo-fold),100% 100%,0 100%);clip-path:polygon(0 0,calc(100% - var(--teo-fold)) 0,100% var(--teo-fold),100% 100%,0 100%)}\n.teo-dogear{position:fixed;top:0;right:0;width:var(--teo-fold);height:var(--teo-fold);z-index:99990;pointer-events:none}\n.teo-dogear svg{display:block;width:100%;height:100%;overflow:visible}\n.teo-dogear-hit{position:fixed;top:0;right:0;width:calc(var(--teo-fold) + 8px);height:calc(var(--teo-fold) + 8px);min-width:44px;min-height:44px;z-index:99995;cursor:pointer;background:transparent;border:0;padding:0;margin:0}\n.teo-dogear-hit:focus{outline:none}\n}\n@media (max-width:1199px){.teo-dogear,.teo-dogear-hit{display:none}}\n");
try{(function(){
if(window.__teoMh)return;window.__teoMh=1;
var D=document,HOVER=!window.matchMedia||matchMedia('(hover:hover)').matches,SHIFT=8,STEP=22,BACK=14,RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)');
/* load the italic up front (the first hover must not flash a fallback font) */
try{if(D.fonts&&D.fonts.load)D.fonts.load("italic 40px 'Instrument Serif'")}catch(e){}
(function(){var p=D.createElement('span');p.className='teo-mh-pre';p.setAttribute('aria-hidden','true');p.textContent='About Books Events Café menu Journal Visit';(D.body||D.documentElement).appendChild(p)})();
function menus(){var out=[];[].forEach.call(D.querySelectorAll('.teo-menu-close'),function(c){var r=c.closest('.r');if(r&&out.indexOf(r)<0)out.push(r)});return out}
function box(e){return {l:e.offsetLeft,t:e.offsetTop,w:e.offsetWidth,h:e.offsetHeight}}
function rows(rec){
  var els=[].slice.call(rec.querySelectorAll('.tn-elem')).filter(function(e){return e.offsetWidth&&e.offsetHeight});
  /* the link area of a row: a transparent shape that is a link, wide and about one row tall */
  var hits=els.filter(function(e){var a=e.querySelector('.tn-atom');return e.getAttribute('data-elem-type')==='shape'&&a&&a.tagName==='A'&&e.offsetWidth>200&&e.offsetHeight<140&&!e.classList.contains('teo-menu-close')});
  return hits.map(function(h){var b=box(h),row={hit:h,all:[h]};
    els.forEach(function(e){if(e===h)return;var c=box(e),cy=c.t+c.h/2,cx=c.l+c.w/2;if(cy<b.t||cy>b.t+b.h||cx<b.l-40||cx>b.l+b.w+40)return;
      var type=e.getAttribute('data-elem-type'),txt=(e.textContent||'').trim();
      if(type==='shape'&&c.h<=4){row.line=e;e.classList.add('teo-mh-l')}
      else if(type==='text'&&/^\d+$/.test(txt)){row.num=e;e.classList.add('teo-mh-n')}
      else if(type==='text'&&/^[IVX]+$/.test(txt)){row.rom=e;e.classList.add('teo-mh-r')}
      else if(type==='text'&&txt&&(!row.title||c.h>row.title.offsetHeight)){row.title=e}
      else return;
      row.all.push(e)});
    if(row.title){row.title.classList.add('teo-mh-t');prep(row)}
    return row}).filter(function(r){return r.title});
}
function prep(row){var t=row.title,a=t.querySelector('.tn-atom a')||t.querySelector('.tn-atom');if(!a)return;
  if(!a.__teoCh){var txt=a.textContent;a.setAttribute('aria-label',txt.trim());a.textContent='';
    a.__teoCh=[].map.call(txt,function(c){var s=D.createElement('span');s.className='teo-mh-ch';s.setAttribute('aria-hidden','true');s.textContent=c===' '?' ':c;a.appendChild(s);return s})}
  row.ch=a.__teoCh;a.style.minWidth='';
  /* reserve the wider (italic) width so nothing after the word moves */
  var up=a.offsetWidth;row.ch.forEach(function(s){s.classList.add('on')});var it=a.offsetWidth;row.ch.forEach(function(s){s.classList.remove('on')});
  a.style.minWidth=Math.max(up,it)+'px';row.grow=Math.max(0,it-up)}
function set(row,on){
  if(row.line){row.line.style.setProperty('--teo-mh-cut',Math.min(row.line.offsetWidth,SHIFT+(row.grow||0)).toFixed(1)+'px');row.line.style.setProperty('--teo-mh-cut0',Math.min(row.line.offsetWidth,row.grow||0).toFixed(1)+'px')}
  row.all.forEach(function(e){e.classList.toggle('teo-mh-on',on)});
  /* the letter wave: each letter is either upright or italic, switched one after another */
  (row.tm||[]).forEach(clearTimeout);row.tm=[];var ch=row.ch||[],n=ch.length,fast=RM&&RM.matches;
  ch.forEach(function(s,i){var d=fast?0:(on?i*STEP:(n-1-i)*BACK);if(!d){s.classList.toggle('on',on);return}row.tm.push(setTimeout(function(){s.classList.toggle('on',on)},d))})}
function bind(rec){
  if(rec.__teoMh)return;rec.__teoMh=1;var list=[],cur=null;
  function build(){list.forEach(function(r){set(r,false)});list=rows(rec);cur=null}
  function find(el){var e=el&&el.closest&&el.closest('.tn-elem');if(!e)return null;for(var i=0;i<list.length;i++)if(list[i].all.indexOf(e)>=0)return list[i];return null}
  function go(r){if(r===cur)return;if(cur)set(cur,false);cur=r;if(r)set(r,true)}
  if(HOVER){rec.addEventListener('pointerover',function(e){if(e.pointerType==='touch')return;if(!list.length)build();go(find(e.target))});
    rec.addEventListener('pointerleave',function(){go(null)})}
  rec.addEventListener('focusin',function(e){if(!list.length)build();var r=find(e.target);if(r&&e.target.matches&&e.target.matches(':focus-visible'))go(r)});
  rec.addEventListener('focusout',function(){go(null)});
  var t=0;addEventListener('resize',function(){clearTimeout(t);t=setTimeout(function(){list.length&&build()},200)},{passive:true});
  /* rebuild whenever the menu opens (sizes are only real while it is visible) */
  new MutationObserver(function(){if(D.body.classList.contains('teo-menu-open'))setTimeout(build,60)}).observe(D.body,{attributes:true,attributeFilter:['class']});
}
function go(n){var m=menus();m.forEach(bind);if(!m.length&&n<40)setTimeout(function(){go(n+1)},250)}
if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',function(){go(0)});else go(0);

/* dog-ear: the page corner closes the menu; it peels back smoothly as the cursor comes near / over it or over Close */
(function(){
  if(window.__teoDogear)return;window.__teoDogear=1;
  function ov(){var a=D.querySelector('a[href="#menu-close"]');return a&&a.closest('.r')}
  function setup(n){var o=ov(),btn=D.getElementById('teo-mc');if(!o||!btn){if(n<40)setTimeout(function(){setup(n+1)},250);return}
    if(o.querySelector('.teo-dogear'))return;
    var ear=D.createElement('div');ear.className='teo-dogear';ear.setAttribute('aria-hidden','true');ear.innerHTML='<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false"><defs><linearGradient id="teoDeUnder" x1="50" y1="50" x2="100" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#0f0f0f" stop-opacity=".2"/><stop offset=".45" stop-color="#0f0f0f" stop-opacity=".06"/><stop offset="1" stop-color="#0f0f0f" stop-opacity="0"/></linearGradient><linearGradient id="teoDeFlap" x1="50" y1="50" x2="14" y2="86" gradientUnits="userSpaceOnUse"><stop class="g0" offset="0" stop-color="#ddd2bc"/><stop offset=".35" stop-color="#e9e1d0"/><stop class="g2" offset=".8" stop-color="#f5f0e5"/><stop offset="1" stop-color="#faf7f0"/></linearGradient><filter id="teoDeBlur" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur class="bl" stdDeviation="4"/></filter><filter id="teoDeGrain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="7" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 .36  0 0 0 0 .3  0 0 0 0 .22  0 0 0 .55 0"/></filter><clipPath id="teoDeClip"><path class="fc"/></clipPath></defs><path class="un" fill="url(#teoDeUnder)"/><path class="sh" filter="url(#teoDeBlur)" fill="#0f0f0f"/><path class="fl" fill="url(#teoDeFlap)"/><rect width="100" height="100" clip-path="url(#teoDeClip)" filter="url(#teoDeGrain)" opacity=".18"/><path class="cr" fill="none" stroke="#fffdf8" stroke-width="1.1" stroke-linecap="round" vector-effect="non-scaling-stroke" opacity=".95"/><path class="ci" fill="none" stroke="#0f0f0f" stroke-opacity=".06" stroke-width="2" vector-effect="non-scaling-stroke"/></svg>';
    var P={un:ear.querySelector('.un'),sh:ear.querySelector('.sh'),fl:ear.querySelector('.fl'),fc:ear.querySelector('.fc'),cr:ear.querySelector('.cr'),ci:ear.querySelector('.ci'),bl:ear.querySelector('.bl'),g0:ear.querySelector('.g0'),g2:ear.querySelector('.g2')};
    /* the peel: p = 0 resting fold (76 px) ... 1 fully lifted (~112 px); the shape, shading and shadow are functions of p */
    var BASE=76,GROW=36,p=0,tgt=0,raf=0,last=0,near=0,over=0,going=false,RMq=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)');
    function f(n){return (Math.round(n*100)/100).toString()}
    function shape(c){var b=5+7*c,tx=16+12*c,ty=84-12*c,
        cre='M0 0C'+f(30)+' '+f(30-b)+' '+f(60)+' '+f(60-b)+' 100 100',
        flap=cre+'C'+f(72)+' '+f(95-5*c)+' '+f(42+5*c)+' '+f(91-9*c)+' '+f(tx)+' '+f(ty)+'C'+f(9+7*c)+' '+f(58-4*c)+' '+f(4+3*c)+' '+f(28)+' 0 0Z';
      P.fl.setAttribute('d',flap);P.fc.setAttribute('d',flap);P.cr.setAttribute('d',cre);
      P.ci.setAttribute('d','M4 7C'+f(31)+' '+f(36-b)+' '+f(60)+' '+f(65-b)+' 93 95');
      P.un.setAttribute('d','M0 0H100V100C'+f(60)+' '+f(60-b)+' '+f(30)+' '+f(30-b)+' 0 0Z');
      var ox=-2-4*c,oy=3+5*c;P.sh.setAttribute('d',flap);P.sh.setAttribute('transform','translate('+f(ox)+' '+f(oy)+')');
      P.sh.setAttribute('opacity',f(.2+.06*c));P.bl.setAttribute('stdDeviation',f(3.5+3.5*c));
      P.g0.setAttribute('offset',f(.0+.08*c));P.g2.setAttribute('offset',f(.8-.15*c))}
    function frame(ts){raf=0;var dt=last?Math.min(64,ts-last):16;last=ts;var k=1-Math.exp(-dt/(going?110:230));
      p+=(tgt-p)*k;if(Math.abs(tgt-p)<.002)p=tgt;
      o.style.setProperty('--teo-fold',f(BASE+GROW*p)+'px');shape(Math.min(1.3,p));
      if(p!==tgt)raf=requestAnimationFrame(frame);else last=0}
    function aim(){var rm=RMq&&RMq.matches;tgt=rm?0:(going?1.6:Math.max(over,near));if(rm){p=0;o.style.setProperty('--teo-fold',BASE+'px');shape(0);return}if(!raf)raf=requestAnimationFrame(frame)}
    shape(0);
    var hit=D.createElement('button');hit.type='button';hit.className='teo-dogear-hit';hit.setAttribute('aria-label','Close menu');hit.tabIndex=-1;
    o.appendChild(ear);o.appendChild(hit);
    function isOpen(){return D.body.classList.contains('teo-menu-open')}
    hit.addEventListener('pointerenter',function(e){if(e.pointerType!=='touch'&&isOpen()){over=1;aim()}});
    btn.addEventListener('pointerenter',function(e){if(e.pointerType!=='touch'&&isOpen()){over=.55;aim()}});
    [hit,btn].forEach(function(el){el.addEventListener('pointerleave',function(){over=0;aim()})});
    /* lifts a little as the cursor approaches the corner (never jumps: the target is smoothed) */
    D.addEventListener('pointermove',function(e){if(e.pointerType==='touch'||!isOpen())return;var dx=innerWidth-e.clientX,dy=e.clientY,d=Math.sqrt(dx*dx+dy*dy),n=Math.max(0,Math.min(1,1-(d-BASE)/260))*.4;if(Math.abs(n-near)>.01){near=n;aim()}},{passive:true});
    hit.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();if(!isOpen())return;
      var rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
      if(rm){btn.click();return}
      going=true;aim();setTimeout(function(){btn.click()},160)});
    /* reset the fold whenever the menu closes */
    new MutationObserver(function(){if(!isOpen()&&(going||over||near||p)){over=0;near=0;setTimeout(function(){if(!isOpen()){going=false;p=0;tgt=0;o.style.setProperty('--teo-fold',BASE+'px');shape(0)}},500)}}).observe(D.body,{attributes:true,attributeFilter:['class']});
  }
  if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',function(){setup(0)});else setup(0);
})();
})();
}catch(e){console.error("TEO header & menu v1.0",e)}
/* RU: TEO header logo v1.1 · все страницы. Логотип TEO в шапке (фиксированный, слева на сетке 1200, в одной строке с кнопкой Menu): скрыт во время интро, уезжает при прокрутке вниз и возвращается при прокрутке вверх, после первого экрана уменьшается до 82 %, цвет следует за фоном. Пока открыто меню (десктоп от 1200 px), логотип гаснет вместе с раскрытием разворота и возвращается при закрытии — на левой странице меню вместо него стоит колонтитул «TEO · books & coffee» (он в Zero меню).
     EN: TEO header logo v1.1 · every page. The TEO logo in the header (fixed, left on the 1200 grid, on one row with the Menu button): hidden during the intro, slides away on scroll down and back on scroll up, shrinks to 82 % after the first screen, colour follows the background. While the menu is open (desktop from 1200 px) the logo fades out together with the spread opening and comes back on close — the left page of the menu shows the running head "TEO · books & coffee" instead (it lives in the menu Zero). */
__teoCss("\n#teo-logo{position:fixed;left:var(--tl-l,20px);top:var(--tl-t,20px);z-index:100000;display:block;width:132px;height:43px;color:#0f0f0f;transform-origin:0 50%;\n  transition:color .25s ease,opacity .28s ease,transform .35s cubic-bezier(.65,0,.35,1),visibility 0s linear 0s;-webkit-tap-highlight-color:transparent}\n#teo-logo svg{display:block;width:100%;height:100%;overflow:visible}\n#teo-logo path{fill:currentColor;transition:transform .45s cubic-bezier(.34,1.56,.64,1)}\n#teo-logo.small{transform:scale(.82)}\n#teo-logo.lt{color:#fefcf6}\n#teo-logo.ink{color:#0f0f0f!important}\n@media(min-width:1200px){#teo-logo.menu{opacity:0;pointer-events:none;visibility:hidden;transition:opacity .3s ease,visibility 0s linear .3s}}\n#teo-logo.hide{opacity:0;transform:translateY(-130%);pointer-events:none}\n#teo-logo.small.hide{transform:translateY(-130%) scale(.82)}\n#teo-logo.away{opacity:0;visibility:hidden;pointer-events:none;transition:opacity .25s ease,visibility 0s linear .25s}\n@media(hover:hover){#teo-logo:hover path:nth-child(1){transform:translateX(-3px)}#teo-logo:hover path:nth-child(3){transform:translateX(3px)}\n  #teo-logo:not(.lt):hover,#teo-logo.ink:hover{color:#d65323!important}}\n#teo-logo:focus{outline:none}#teo-logo:focus-visible{outline:2px solid #d65323;outline-offset:6px;border-radius:4px}\n.teo-logo-old{opacity:0!important;pointer-events:none!important}\n/* one header row on every page (desktop/tablet): logo and Menu share the same centre line, 41 px from the top, as on the inner pages */\n@media(min-width:768px){#teo-mc{top:19px!important}}\n@media(max-width:767px){#teo-logo{width:99px;height:32px}}\n@media(prefers-reduced-motion:reduce){#teo-logo,#teo-logo path{transition:none!important}}\n");
try{(function(){
if(window.__teoLogo)return;window.__teoLogo=1;
var D=document,SRC='https://static.tildacdn.net/tila3033-3663-4561-a533-666662326532/bfaae15f-6bc8-4f60-b.svg',a,btn,raf=0;
function isHome(){var p=location.pathname.replace(/\/+$/,'');return p===''||p==='/home'}
function lum(c){var m=c.match(/[\d.]+/g);if(!m)return null;if(m.length>3&&+m[3]<.5)return null;var f=function(v){v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)};return .2126*f(+m[0])+.7152*f(+m[1])+.0722*f(+m[2])}
function place(){if(!a||!btn)return;var cw=D.documentElement.clientWidth,mob=cw<768,h=mob?32:43,cy=mob?(parseFloat(btn.style.top)||11)+22:41;/* desktop: the shared header row; mobile: centre of the Menu button (44 px tall) */
  a.style.setProperty('--tl-l',Math.max(16,(cw-1200)/2+20).toFixed(1)+'px');a.style.setProperty('--tl-t',(cy-h/2).toFixed(1)+'px')}
function tone(){raf=0;if(!a||!btn)return;var c=btn.classList,open=c.contains('open');
  a.classList.toggle('away',c.contains('away')&&!open);a.classList.toggle('hide',c.contains('hide')&&!open);a.classList.toggle('ink',open);a.classList.toggle('menu',open);
  a.classList.toggle('small',!open&&pageYOffset>innerHeight*.5);
  if(open||c.contains('away'))return;
  var r=a.getBoundingClientRect(),els=D.elementsFromPoint?D.elementsFromPoint(r.left+r.width*.5,r.top+r.height*.5):[],l=null;
  for(var i=0;i<els.length&&l===null;i++){var e=els[i];if(e===a||a.contains(e)||e===btn||btn.contains(e)||(e.closest&&e.closest('.teo-logo-old,.teo-mc-old,.teo-menu-trigger')))continue;
    var tr=e.closest&&e.closest('.teo-smart-header');for(var n=e;n&&n.nodeType===1&&l===null;n=n.parentElement){if(tr&&n===tr.parentElement)break;l=lum(getComputedStyle(n).backgroundColor)}}
  a.classList.toggle('lt',l!==null&&l<.25)}
function q(){if(!raf)raf=requestAnimationFrame(tone)}
function build(svgText){
  btn=D.getElementById('teo-mc');if(!btn||D.getElementById('teo-logo'))return;
  /* hide the inner pages' own header logo (not the one inside the menu overlay) */
  [].forEach.call(D.querySelectorAll('#allrecords img'),function(im){var s=im.getAttribute('data-original')||im.src||'';if(!/bfaae15f/.test(s))return;var el=im.closest('.tn-elem');if(!el||el.closest('.teo-mc-ov'))return;el.classList.add('teo-logo-old')});
  a=D.createElement('a');a.id='teo-logo';a.href='/';a.setAttribute('aria-label','TEO — home');a.className='away';
  var doc=new DOMParser().parseFromString(svgText,'image/svg+xml').documentElement;
  var s=D.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('viewBox',doc.getAttribute('viewBox')||'0 0 121 40');s.setAttribute('aria-hidden','true');s.setAttribute('focusable','false');
  [].forEach.call(doc.querySelectorAll('path'),function(p){var c=D.importNode(p,true);c.removeAttribute('fill');s.appendChild(c)});
  a.appendChild(s);D.body.appendChild(a);
  a.addEventListener('click',function(e){if(e.metaKey||e.ctrlKey||e.shiftKey||e.button)return;var b=D.body;
    if(b.classList.contains('teo-menu-open'))b.classList.remove('teo-menu-open');
    if(isHome()){e.preventDefault();try{scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}catch(x){scrollTo(0,0)}}});
  new MutationObserver(function(){place();q()}).observe(btn,{attributes:true,attributeFilter:['class','style']});
  addEventListener('scroll',q,{passive:true});addEventListener('resize',function(){place();q()},{passive:true});
  place();tone();setTimeout(function(){place();q()},1000);
}
function go(n){if(D.getElementById('teo-mc')){fetch(SRC).then(function(r){return r.text()}).then(build).catch(function(){});return}if(n<60)setTimeout(function(){go(n+1)},200)}
if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',function(){go(0)});else go(0);
})();
}catch(e){console.error("TEO header & menu v1.0",e)}
/* RU: TEO header underlay v1.2 · все страницы: подложка за логотипом и Menu ниже 1200 px (цвет раздела под серединой полосы, без тёмного текста на оранжевом) и одно правило на любой ширине — логотип и Menu гаснут за 200 мс, когда верх футера ближе max(110 px, низ шапки + 48 px) к верху окна, и возвращаются при прокрутке вверх. Удалить блок — вернуть как было.
     EN: TEO header underlay v1.2 · every page: a bar behind the logo and Menu below 1200 px (colour of the section under the bar's midline, no dark text on orange) and one rule at every width — logo and Menu fade out in 200 ms once the footer top is closer than max(110 px, header bottom + 48 px) to the top of the window, and come back on scrolling up. Delete this block to revert. */
__teoCss("\n#teo-hbar{display:none}\n@media (max-width:1199px){\n  #teo-hbar{display:block;position:fixed;left:0;right:0;top:0;z-index:99999;height:calc(var(--hb-h,68px) + env(safe-area-inset-top,0px));background:var(--hb-bg,#fefcf6);box-shadow:inset 0 -1px 0 rgba(15,15,15,.08);opacity:0;transform:translate3d(0,0,0);pointer-events:none;\n    transition:opacity .2s cubic-bezier(.22,1,.36,1),transform .3s cubic-bezier(.65,0,.35,1),background-color .2s ease}\n  #teo-hbar.on{opacity:1}\n  #teo-hbar.on.hide{opacity:0;transform:translate3d(0,-100%,0)}\n  html.teo-hbar-dk #teo-logo,html.teo-hbar-dk #teo-mc:not(.open){color:#fefcf6!important}\n  html.teo-hbar-lt #teo-logo,html.teo-hbar-lt #teo-mc:not(.open){color:#0f0f0f!important}\n}\n/* every width */\nhtml.teo-hdr-off #teo-logo,html.teo-hdr-off #teo-mc:not(.open){opacity:0!important;visibility:hidden!important;pointer-events:none!important;transition:opacity .2s cubic-bezier(.22,1,.36,1),visibility 0s linear .2s!important}\n@media (prefers-reduced-motion:reduce){#teo-hbar,html.teo-hdr-off #teo-logo,html.teo-hdr-off #teo-mc:not(.open){transition:none!important}}\n");
try{(function(){
if(window.__teoHbar)return;window.__teoHbar=1;
/* MAP: record id -> bar colour for image-backed blocks / id записи -> цвет полосы для блоков с картинкой */
var MAP={
  'rec5763493503':'#fff3c0' /* Home · café collage (yellow paper is part of the image) */
};
var D=document,bar,btn,raf=0,foot=null;
function lum(c){var m=c.match(/[\d.]+/g);if(!m)return 1;if(c.charAt(0)==='#'){var h=c.slice(1);m=[parseInt(h.substr(0,2),16),parseInt(h.substr(2,2),16),parseInt(h.substr(4,2),16)]}var f=function(v){v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)};return .2126*f(+m[0])+.7152*f(+m[1])+.0722*f(+m[2])}
function bg(n){for(;n&&n.nodeType===1;n=n.parentElement){var c=getComputedStyle(n).backgroundColor,m=c.match(/[\d.]+/g);if(m&&!(m.length>3&&+m[3]<.5))return c}return null}
function inFixed(e){for(var n=e;n&&n.nodeType===1&&n!==D.body;n=n.parentElement){if(getComputedStyle(n).position==='fixed')return true}return false}
function footer(){if(foot)return foot;var l=D.querySelector('.tn-elem[data-elem-id="1794500900000000027"]');foot=l&&l.closest('.r');return foot}
function tick(){raf=0;if(!bar)return;
  btn=btn||D.getElementById('teo-mc');var b=D.body.classList,c=btn?btn.classList:null;
  var open=(c&&c.contains('open'))||b.contains('teo-menu-open')||b.contains('teo-cafe-open')||b.contains('teo-news-open');
  var lg=D.getElementById('teo-logo'),hb=0;[lg,btn].forEach(function(e){if(e){var r=e.getBoundingClientRect();if(r.height&&r.bottom>hb)hb=r.bottom}});
  var f=footer(),off=!!(f&&f.getBoundingClientRect().top<Math.max(110,hb+48))&&!open;
  D.documentElement.classList.toggle('teo-hdr-off',off);
  if(innerWidth>=1200){bar.className='';D.documentElement.classList.remove('teo-hbar-dk','teo-hbar-lt');return}
  var h=68;if(btn){var r=btn.getBoundingClientRect();if(r.height)h=Math.round(parseFloat(btn.style.top||getComputedStyle(btn).top)+r.height+12)}
  bar.style.setProperty('--hb-h',h+'px');
  var on=pageYOffset>8&&!open&&!off&&!(c&&c.contains('away'));
  if(on){var els=D.elementsFromPoint?D.elementsFromPoint(innerWidth/2,Math.round(h/2)):[],col=null;/* behind the middle of the bar */
    for(var i=0;i<els.length&&!col;i++){var e=els[i];if(e===bar||inFixed(e)||(e.closest&&e.closest('#teo-mc,#teo-logo,.teo-mc-ov,.t-popup')))continue;/* skip fixed layers */
      var rec=e.closest&&e.closest('.r');if(rec&&MAP[rec.id]){col=MAP[rec.id];break}
      var te=e.closest&&e.closest('.tn-elem');if(te&&te.getBoundingClientRect().width<innerWidth*.9)continue;/* section background, not a card passing under */col=bg(e)}
    if(col){bar.style.setProperty('--hb-bg',col);bar._dk=lum(col)<.25}}
  var h2=D.documentElement.classList,vis=on&&!(c&&c.contains('hide'));h2.toggle('teo-hbar-dk',vis&&!!bar._dk);h2.toggle('teo-hbar-lt',vis&&!bar._dk);/* no dark text on orange */
  bar.classList.toggle('on',on);bar.classList.toggle('hide',!!(c&&c.contains('hide')))}
function q(){if(!raf)raf=requestAnimationFrame(tick)}
function init(){if(D.getElementById('teo-hbar'))return;bar=D.createElement('div');bar.id='teo-hbar';bar.setAttribute('aria-hidden','true');D.body.appendChild(bar);
  addEventListener('scroll',q,{passive:true});addEventListener('resize',q,{passive:true});
  new MutationObserver(q).observe(D.body,{attributes:true,attributeFilter:['class']});
  (function w(n){var m=D.getElementById('teo-mc');if(m){btn=m;new MutationObserver(q).observe(m,{attributes:true,attributeFilter:['class','style']});q()}else if(n<60)setTimeout(function(){w(n+1)},200)})(0);
  q()}
if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',init);else init();
})();
}catch(e){console.error("TEO header & menu v1.0",e)}
/* RU: TEO menu grid align v1.3 — сетка меню; при открытом меню Tab ходит только по меню.
     EN: TEO menu grid align v1.3 — menu grid; while the menu is open, Tab stays inside it. */
__teoCss("\nhtml body.teo-menu-open #teo-logo{opacity:0!important;visibility:hidden!important;pointer-events:none!important;transition:opacity .3s ease,visibility 0s linear .3s}\n@media (min-width:1200px){\n  /* the icon's right edge = grid inner edge ((viewport − 1200) / 2 + 20); the pill has 10 px padding */\n  html body #teo-mc{right:calc((100% - 1200px) / 2 + 10px)!important}\n}\n");
try{(function(){
function items(){var m=document.querySelector('.t-rec:has(a[href="#menu-close"])');if(!m)return[];var W=innerWidth;
var L=[].slice.call(m.querySelectorAll('a[href]')).filter(function(a){var r=a.getBoundingClientRect(),cs=getComputedStyle(a);return a.getAttribute('href')!=='#menu-close'&&r.width>0&&r.height>0&&cs.visibility!=='hidden'&&cs.display!=='none'}).map(function(a){var r=a.getBoundingClientRect();return {a:a,k:[(W>=1200&&r.left+r.width/2<W/2)?1:0,Math.round(r.top),Math.round(r.left)]}});
var K=[];L.forEach(function(o){var h=o.a.getAttribute('href'),r=o.a.getBoundingClientRect();o.h=h;o.t=r.top;o.b=r.bottom;o.s=r.width*r.height;for(var j=0;j<K.length;j++){var q=K[j];if(q.h===h&&o.t<q.b&&o.b>q.t){if(o.s>q.s)K[j]=o;return}}K.push(o)});L=K;
L.sort(function(x,y){return x.k[0]-y.k[0]||x.k[1]-y.k[1]||x.k[2]-y.k[2]});
var c=document.getElementById('teo-mc');return (c?[c]:[]).concat(L.map(function(o){return o.a}))}
document.addEventListener('keydown',function(e){if(e.key!=='Tab'||!document.body.classList.contains('teo-menu-open'))return;var L=items();if(!L.length)return;
var i=L.indexOf(document.activeElement);e.preventDefault();var n=e.shiftKey?(i<=0?L.length-1:i-1):(i<0||i===L.length-1?0:i+1);try{L[n].focus({preventScroll:true})}catch(x){L[n].focus()}},true);
})();
}catch(e){console.error("TEO header & menu v1.0",e)}
/* RU: TEO menu wipe v1.3 · все страницы: меню открывается «шторкой» (сдвиг translateX по кремовой подложке), слой меню заранее прогрет. При открытии логотип гаснет ровно тогда, когда край листа доходит до его правого края (край измеряется каждый кадр, за 0,2 с); при закрытии без задержки. Запасной вариант через 0,9 с; при «уменьшении движения» сразу.
     EN: TEO menu wipe v1.3 · every page: the menu opens with a wipe (translateX over a cream backing), the menu layer is warmed up in advance. On open the logo fades exactly when the sheet's edge reaches its right edge (the edge is measured every frame, 0.2 s); no delay on close. Fallback after 0.9 s; with reduced motion at once. */
__teoCss("\n/* (b) the sheet and its counter-moving content */\nhtml body.teo-nv-on #allrecords .teo-mc-ov{-webkit-clip-path:none!important;clip-path:none!important;overflow-x:hidden!important;transform:translate3d(-100vw,0,0)!important;transition:transform .6s cubic-bezier(.65,0,.35,1)!important;will-change:transform}\nhtml body.teo-nv-on #allrecords .teo-mc-ov>.t396,html body.teo-nv-on #allrecords .teo-mc-ov>.teo-dogear,html body.teo-nv-on #allrecords .teo-mc-ov>.teo-dogear-hit,html body.teo-nv-on #allrecords .teo-mc-ov::before{transform:translate3d(100vw,0,0);transition:transform .6s cubic-bezier(.65,0,.35,1);will-change:transform}\nhtml body.teo-nv-on.teo-nv-vis #allrecords .teo-mc-ov{transform:translate3d(0,0,0)!important}\nhtml body.teo-nv-on.teo-nv-vis #allrecords .teo-mc-ov>.t396,html body.teo-nv-on.teo-nv-vis #allrecords .teo-mc-ov>.teo-dogear,html body.teo-nv-on.teo-nv-vis #allrecords .teo-mc-ov>.teo-dogear-hit,html body.teo-nv-on.teo-nv-vis #allrecords .teo-mc-ov::before{transform:translate3d(0,0,0)}\n/* the first frame of an open jumps to the closed position (no animation from the parked or warm state) */\nhtml body.teo-nv-on:not(.teo-nv-vis):not(.teo-nv-closing) #allrecords .teo-mc-ov,html body.teo-nv-on:not(.teo-nv-vis):not(.teo-nv-closing) #allrecords .teo-mc-ov>*,html body.teo-nv-on:not(.teo-nv-vis):not(.teo-nv-closing) #allrecords .teo-mc-ov::before{transition:none!important}\nhtml body.teo-nv-closing #allrecords .teo-mc-ov,html body.teo-nv-closing #allrecords .teo-mc-ov>.t396,html body.teo-nv-closing #allrecords .teo-mc-ov>.teo-dogear,html body.teo-nv-closing #allrecords .teo-mc-ov>.teo-dogear-hit,html body.teo-nv-closing #allrecords .teo-mc-ov::before{transition-duration:.42s!important}\n/* at rest: no transform at all, so the fixed dog-ear is anchored to the viewport again */\nhtml body.teo-mw-rest.teo-nv-vis #allrecords .teo-mc-ov,html body.teo-mw-rest.teo-nv-vis #allrecords .teo-mc-ov>*,html body.teo-mw-rest.teo-nv-vis #allrecords .teo-mc-ov::before{transform:none!important;will-change:auto!important}\n/* (c) opaque cream backing under the sheet */\n.teo-mc-ov::before{content:\"\";position:absolute;left:0;top:0;width:100%;height:100%;min-height:100vh;background:#FEFCF6;pointer-events:none;z-index:0}\n.teo-mc-ov>.t396{position:relative;z-index:1}\n@media (min-width:1200px){.teo-mc-ov::before{-webkit-clip-path:polygon(0 0,calc(100% - var(--teo-fold,76px)) 0,100% var(--teo-fold,76px),100% 100%,0 100%);clip-path:polygon(0 0,calc(100% - var(--teo-fold,76px)) 0,100% var(--teo-fold,76px),100% 100%,0 100%)}}\n/* (a) warm state (same as the Home warm-up), for every page */\nbody:not(.teo-menu-open) #allrecords .teo-mc-ov.teo-mc-warm{visibility:visible!important;opacity:.001!important;transform:none!important;-webkit-clip-path:inset(0 0 0 0)!important;clip-path:inset(0 0 0 0)!important;transition:none!important;pointer-events:none!important}\nbody:not(.teo-menu-open) #allrecords .teo-mc-ov.teo-mc-warm *{visibility:inherit!important;transition:none!important;pointer-events:none!important}\n/* (d) the header logo fades only after the sheet has covered it */\n/* the logo stays fully visible until the sheet's edge reaches its right edge (measured every frame, so it is right at any window width), then fades in 0.2 s; no delay on close */\n@media (min-width:1200px){html body.teo-menu-open.teo-nv-on:not(.teo-nv-closing):not(.teo-mw-loff) #teo-logo{opacity:1!important;visibility:visible!important;transition:none!important}\nhtml body.teo-menu-open.teo-nv-on.teo-mw-loff:not(.teo-nv-closing) #teo-logo{transition:opacity .2s ease,visibility 0s linear .2s!important}}\n@media (prefers-reduced-motion:reduce){html body.teo-nv-on #allrecords .teo-mc-ov,html body.teo-nv-on #allrecords .teo-mc-ov>*,html body.teo-nv-on #allrecords .teo-mc-ov::before{transform:none!important;transition:none!important}}\n");
try{(function(){
if(window.__teoMw)return;window.__teoMw=1;
var D=document,t=0,restT=0;
function ov(){var a=D.querySelector('a[href="#menu-close"]');return a&&a.closest('.r')}
function open(){return D.body.classList.contains('teo-menu-open')}
function warm(){var o=ov();if(!o||open())return;clearTimeout(t);o.classList.add('teo-mc-warm')}
function cool(){var o=ov();clearTimeout(t);if(o)o.classList.remove('teo-mc-warm')}
function later(){clearTimeout(t);t=setTimeout(cool,1500)}
function bind(){var b=D.getElementById('teo-mc');if(!b||b.__mw)return!!b;b.__mw=1;
  b.addEventListener('pointerenter',warm);b.addEventListener('focus',warm);b.addEventListener('pointerdown',warm);b.addEventListener('pointerleave',later);b.addEventListener('blur',later);
  /* the click: drop the warm state before the menu code opens, then force a reflow so the open starts from the closed position */
  b.addEventListener('click',function(){var o=ov();cool();if(o)o.getBoundingClientRect()},true);
  return true}
(function wait(n){if(bind()||n>60)return;setTimeout(function(){wait(n+1)},250)})(0);
/* watch the sheet's edge and let the logo go when the edge has covered it */
var lf=0;function edge(){var b=D.body;cancelAnimationFrame(lf);b.classList.remove('teo-mw-loff');
  if(!b.classList.contains('teo-menu-open')||b.classList.contains('teo-nv-closing'))return;
  var o=ov(),lg=D.getElementById('teo-logo'),t0=performance.now();
  if(!o||!lg||matchMedia('(prefers-reduced-motion: reduce)').matches){b.classList.add('teo-mw-loff');return}
  (function f(){if(!b.classList.contains('teo-menu-open')||b.classList.contains('teo-nv-closing'))return;
    var r=o.getBoundingClientRect(),l=lg.getBoundingClientRect(),moving=b.classList.contains('teo-nv-on')&&performance.now()-t0>16; /* the sheet is parked at full width for the first frame */
    if((moving&&r.right>=l.right)||performance.now()-t0>900){b.classList.add('teo-mw-loff');return}lf=requestAnimationFrame(f)})()}
var wasOpen=false;new MutationObserver(function(){var op=D.body.classList.contains('teo-menu-open')&&!D.body.classList.contains('teo-nv-closing');if(op!==wasOpen){wasOpen=op;edge()}}).observe(D.body,{attributes:true,attributeFilter:['class']});
/* at rest (after the 0.6 s open) the transforms are removed; they come back for the close */
new MutationObserver(function(){var b=D.body;clearTimeout(restT);
  if(b.classList.contains('teo-nv-vis')&&!b.classList.contains('teo-nv-closing')){if(!b.classList.contains('teo-mw-rest'))restT=setTimeout(function(){if(b.classList.contains('teo-nv-vis')&&!b.classList.contains('teo-mw-rest'))b.classList.add('teo-mw-rest')},650)/* only when it is not there yet; re-adding it rewrote the body class every 650 ms, and the menu hover rebuilt its rows and dropped the hover each time */}
  else if(b.classList.contains('teo-mw-rest'))b.classList.remove('teo-mw-rest')}).observe(D.body,{attributes:true,attributeFilter:['class']});
})();
}catch(e){console.error("TEO header & menu v1.0",e)}
try{(function(){
if(window.__teoMhs)return;window.__teoMhs=1;
if(!matchMedia('(hover:hover) and (pointer:fine)').matches)return;
var D=document,x=-1,y=-1,t1=0,t2=0;
addEventListener('pointermove',function(e){if(e.pointerType==='mouse'){x=e.clientX;y=e.clientY}},{passive:true,capture:true});
function open(){return D.body.classList.contains('teo-menu-open')}
/* the row under the pointer gets its hover back after a rebuild */
function rehover(){if(!open()||x<0)return;var el=D.elementFromPoint(x,y);if(!el||!el.closest('.teo-mc-ov'))return;
  var t=el.closest('.tn-elem');if(!t)return;
  try{el.dispatchEvent(new PointerEvent('pointerover',{bubbles:true,pointerType:'mouse',clientX:x,clientY:y}))}catch(e){}}
/* every word ends in one state */
function settle(){[].forEach.call(D.querySelectorAll('.teo-mc-ov .teo-mh-t'),function(t){var on=t.classList.contains('teo-mh-on');
  [].forEach.call(t.querySelectorAll('.teo-mh-ch'),function(s){if(s.classList.contains('on')!==on)s.classList.toggle('on',on)})})}
new MutationObserver(function(){if(!open())return;clearTimeout(t1);t1=setTimeout(rehover,140)}).observe(D.body,{attributes:true,attributeFilter:['class']});
new MutationObserver(function(ms){for(var i=0;i<ms.length;i++){var c=ms[i].target.classList;if(c&&(c.contains('teo-mh-ch')||c.contains('teo-mh-t'))){clearTimeout(t2);t2=setTimeout(settle,300);return}}}).observe(D.documentElement,{attributes:true,attributeFilter:['class'],subtree:true});
})();
}catch(e){console.error("TEO header & menu v1.0",e)}
/* RU: TEO logo scroll v1.0 — десктоп (от 1200 px): закреплённый логотип #teo-logo больше не ложится на заголовки страниц. У самого верха он виден; при прокрутке вниз дальше 40 px плавно скрывается (прозрачность и сдвиг вверх на 8 px, 0,25 с), при прокрутке вверх возвращается (там же уменьшение до 82 % после первого экрана, как было), но только если под ним в этот момент нет текста страницы (заголовки, подводки, карточки) — иначе ждёт, пока текст уйдёт. Кнопка Menu не меняется. При открытом меню логотип ведёт себя как раньше (код меню N1), после закрытия — в том состоянии, которое положено по прокрутке. «Уменьшение движения» — мгновенно, без сдвига. Ниже 1200 px ничего не меняется (там под шапкой подложка). Удалить блок — логотип как раньше.
     EN: TEO logo scroll v1.0 — desktop (1200 px and up): the fixed #teo-logo no longer sits on the page headings. At the very top it shows; scrolling down past 40 px it fades out (opacity and an 8 px lift, 0.25 s), scrolling up brings it back (with the existing 82 % size after the first screen), but only when no page text (headings, leads, cards) is under it at that moment; otherwise it waits until the text has passed. The Menu button is unchanged. With the menu open the logo behaves as before (menu code N1); after closing it is in whatever state the scroll position calls for. Reduced motion: instant, no lift. Below 1200 px nothing changes (the header underlay is there). Delete this block to get the old behaviour back. */
__teoCss("\n@media(min-width:1200px){\n#teo-logo{transition:color .25s ease,opacity .25s ease,transform .35s cubic-bezier(.65,0,.35,1),translate .25s cubic-bezier(.22,1,.36,1),visibility 0s linear 0s}\nbody:not(.teo-menu-open) #teo-logo.teo-ls-off{opacity:0!important;visibility:hidden;translate:0 -8px;pointer-events:none;transition:opacity .25s ease,translate .25s cubic-bezier(.22,1,.36,1),visibility 0s linear .25s}\n}\n@media(min-width:1200px) and (prefers-reduced-motion:reduce){#teo-logo{transition:none!important}body:not(.teo-menu-open) #teo-logo.teo-ls-off{translate:none}}\n");
try{(function(){
if(window.__teoLogoScroll)return;window.__teoLogoScroll=1;
var D=document,last=pageYOffset,raf=0,TH=40,big=[],bigT=0;
function L(){return D.getElementById('teo-logo')}
/* every line of page text (headings, leads, cards), kept as page coordinates; refreshed every 3 s and when scrolling settles */
function collect(){big=[];var w=D.createTreeWalker(D.getElementById('allrecords')||D.body,NodeFilter.SHOW_TEXT,null),n,g=D.createRange(),Y=pageYOffset;
  while((n=w.nextNode())){if(!/\S/.test(n.nodeValue))continue;var p=n.parentElement;if(!p||p.closest('.teo-mc-ov,.t-popup,#teo-logo,#teo-mc,script,style,noscript'))continue;
    g.selectNodeContents(n);var rs=g.getClientRects();for(var j=0;j<rs.length;j++){var b=rs[j];if(b.width>1&&b.height>1)big.push([b.left,b.top+Y,b.right,b.bottom+Y])}}}
function onText(a){var r0=a.getBoundingClientRect(),off=a.classList.contains('teo-ls-off')?8:0,cy=(r0.top+r0.bottom)/2+off,W=a.offsetWidth,H=a.offsetHeight,Y=pageYOffset,l=r0.left,rr=l+W,T=cy-H/2+Y,B=cy+H/2+Y; /* full-size box: the 82 % scale may be mid-transition */
  for(var i=0;i<big.length;i++){var b=big[i];if(b[0]<rr&&b[2]>l&&b[1]<B&&b[3]>T)return true}return false}
function step(){raf=0;var a=L(),y=pageYOffset,dy=y-last;if(!a){last=y;return}
  if(innerWidth<1200){a.classList.remove('teo-ls-off');last=y;return}
  if(D.body.classList.contains('teo-menu-open')){last=y;return}   /* the menu keeps its own logo fade (N1); state is kept for the close */
  if(performance.now()-bigT>3000){collect();bigT=performance.now()}
  var hide;if(dy>2&&y>TH)hide=true;else if(dy<-2||y<=TH)hide=onText(a);else hide=a.classList.contains('teo-ls-off')||onText(a);
  a.classList.toggle('teo-ls-off',hide);if(dy<-2)up=true;else if(dy>2)up=false;
  if(Math.abs(dy)>2||y<=TH)last=y;
  /* some headings keep moving for a moment after the scroll (parallax, sticky): look again when it settles */
  clearTimeout(t1);clearTimeout(t2);t1=setTimeout(settle,350);t2=setTimeout(settle,900)}
var t1=0,t2=0,up=true;
function settle(){var a=L();if(!a||innerWidth<1200||D.body.classList.contains('teo-menu-open'))return;
  if(pageYOffset>TH&&!up){a.classList.add('teo-ls-off');return}collect();bigT=performance.now();a.classList.toggle('teo-ls-off',onText(a))}
function q(){if(!raf)raf=requestAnimationFrame(step)}
addEventListener('scroll',q,{passive:true});addEventListener('resize',function(){bigT=0;q()},{passive:true});
/* a page opened mid-way (reload, anchor): hidden until the visitor scrolls up */
(function wait(n){var a=L();if(a){if(innerWidth>=1200&&pageYOffset>TH)a.classList.add('teo-ls-off');q();return}if(n<60)setTimeout(function(){wait(n+1)},200)})(0);
})();
}catch(e){console.error("TEO header & menu v1.0",e)}
/* RU: TEO menu phone v1.1 · все страницы, меню на телефоне (до 767 px): строки появляются одна за другой при каждом открытии; если окно ниже меню (короткие телефоны, панели браузера), строки сближаются, чтобы всё меню с адресом и часами поместилось; очень короткие экраны прокручиваются. Нижняя строка — адрес (его ставит «TEO polish»). Удалить блок — нет поочерёдного появления и подгонки по высоте.
     EN: TEO menu phone v1.1 · every page, the phone menu (up to 767 px): rows come in one after another on every opening; when the window is shorter than the menu (short phones, browser bars) the rows move closer together so the whole menu with the address and hours fits; very short screens scroll. The bottom line is the address (set by "TEO polish"). Delete this block: no stagger, no fit by height. */
__teoCss("\n@media (max-width:767px){\n@keyframes teoMi{0%{opacity:0;translate:0 18px}100%{opacity:1;translate:0 0}}\nbody.teo-menu-open.teo-mi-go .teo-mc-ov .tn-elem.teo-mi{animation:teoMi .45s cubic-bezier(.22,1,.36,1) both}\nbody.teo-menu-open.teo-mi-go .teo-mc-ov .teo-mi-2{animation-delay:.06s!important}\nbody.teo-menu-open.teo-mi-go .teo-mc-ov .teo-mi-3{animation-delay:.12s!important}\nbody.teo-menu-open.teo-mi-go .teo-mc-ov .teo-mi-4{animation-delay:.18s!important}\nbody.teo-menu-open.teo-mi-go .teo-mc-ov .teo-mi-5{animation-delay:.24s!important}\nbody.teo-menu-open.teo-mi-go .teo-mc-ov .teo-mi-6{animation-delay:.30s!important}\nbody.teo-menu-open.teo-mi-go .teo-mc-ov .teo-mi-7{animation-delay:.36s!important}\nbody.teo-menu-open.teo-mi-go .teo-mc-ov .teo-mi-8{animation-delay:.42s!important}\nbody.teo-menu-open.teo-mi-go .teo-mc-ov .teo-mi-9{animation-delay:.48s!important}\n/* fit by height — every step down the menu moves up by --teo-sq (set by the script, 0 when the menu fits) */\n.teo-mc-ov .tn-elem[data-elem-id=\"1794501000000000006\"]{margin-top:calc(var(--teo-sq,0px)*-.5)}\n.teo-mc-ov .teo-mi-1{margin-top:calc(var(--teo-sq,0px)*-1)}\n.teo-mc-ov .teo-mi-2{margin-top:calc(var(--teo-sq,0px)*-2)}\n.teo-mc-ov .teo-mi-3{margin-top:calc(var(--teo-sq,0px)*-3)}\n.teo-mc-ov .teo-mi-4{margin-top:calc(var(--teo-sq,0px)*-4)}\n.teo-mc-ov .teo-mi-5{margin-top:calc(var(--teo-sq,0px)*-5)}\n.teo-mc-ov .teo-mi-6{margin-top:calc(var(--teo-sq,0px)*-6)}\n.teo-mc-ov .teo-mi-7{margin-top:calc(var(--teo-sq,0px)*-7)}\n.teo-mc-ov .teo-mi-8,.teo-mc-ov .tn-elem[data-elem-id^=\"17954900000000001\"]{margin-top:calc(var(--teo-sq,0px)*-7.5)}\n.teo-mc-ov .teo-mi-9,.teo-mc-ov .tn-elem[data-elem-id=\"1794501000000000036\"]{margin-top:calc(var(--teo-sq,0px)*-8)}\n#allrecords .teo-mc-ov.teo-mc-fit{overflow-y:hidden!important}\n}\n@media (max-width:767px) and (prefers-reduced-motion:reduce){body.teo-menu-open.teo-mi-go .teo-mc-ov .tn-elem.teo-mi{animation:none}}\n");
try{(function(){
if(window.__teoMenuPh)return;window.__teoMenuPh=1;
var D=document,B=D.body,was=false,GAP=8,STEPS=8,MAX=11;
/* the menu layout is as tall as its artboard; when the visible window is shorter, the rows close up */
function fit(){var ov=D.querySelector('.teo-mc-ov');if(!ov)return;
  if(innerWidth>=768){ov.style.removeProperty('--teo-sq');ov.classList.remove('teo-mc-fit');return}
  var ab=ov.querySelector('.t396__artboard'),el=ov.querySelector('.tn-elem.teo-mi');if(!ab||!el||!ab.offsetHeight)return;
  var z=parseFloat(getComputedStyle(el).zoom)||1,vv=window.visualViewport;
  var vh=Math.min(innerHeight,ov.clientHeight||innerHeight,vv&&Math.abs(vv.scale-1)<.01?vv.height:innerHeight);
  var d=ab.offsetHeight+GAP-vh,s=Math.max(0,Math.min(d/STEPS,MAX)),ok=d>0&&d/STEPS<=MAX;
  ov.style.setProperty('--teo-sq',(s/z).toFixed(2)+'px');ov.classList.toggle('teo-mc-fit',ok);if(ok&&ov.scrollTop)ov.scrollTop=0}
/* restart the stagger on every opening */
function watch(){var on=B.classList.contains('teo-menu-open');if(on&&!was){fit();B.classList.remove('teo-mi-go');void B.offsetWidth;B.classList.add('teo-mi-go')}if(!on&&was)B.classList.remove('teo-mi-go');was=on}
new MutationObserver(watch).observe(B,{attributes:true,attributeFilter:['class']});
addEventListener('resize',fit);addEventListener('orientationchange',function(){setTimeout(fit,300)});
if(window.visualViewport)visualViewport.addEventListener('resize',fit);
fit();addEventListener('load',fit);
})();
}catch(e){console.error("TEO header & menu v1.0",e)}
/* RU: TEO phone header v1.0 · все страницы, до 639 px: шапка 56 px (плюс безопасная зона), логотип и Menu по центру высоты. В самом верху страницы без подложки; ниже — кремовая подложка rgba(254,252,246,.94), текст на ней всегда тёмный. При прокрутке вниз дальше 80 px логотип, Menu и подложка уезжают вверх (0,3 с), при прокрутке вверх возвращаются. При открытом меню, подписке или меню кафе шапка остаётся. Собственная полоса прокрутки сайта #teo-sb на телефоне выключена. При «уменьшении движения» без сдвига. Удалить блок — вернётся прежняя шапка.
     EN: TEO phone header v1.0 · every page, up to 639 px: a 56 px header (plus the safe area), logo and Menu centred in it. No backing at the very top; further down a cream rgba(254,252,246,.94) backing, text on it always dark. Scrolling down past 80 px the logo, Menu and backing slide up (0.3 s); scrolling up brings them back. With the menu, newsletter or café menu open the header always stays. The site's own #teo-sb scrollbar is off on phones. Reduced motion: no slide. Delete this block to get the old header back. */
__teoCss("\n@media (max-width:639px){\n  #teo-sb{display:none!important;pointer-events:none!important}\n  #teo-hbar{height:calc(56px + env(safe-area-inset-top,0px))!important;background:rgba(254,252,246,.94)!important;box-shadow:inset 0 -1px 0 rgba(15,15,15,.08)}\n  #teo-logo{top:calc(12px + env(safe-area-inset-top,0px))!important}\n  #teo-mc{top:calc(6px + env(safe-area-inset-top,0px))!important}\n  html.teo-hbar-dk #teo-logo,html.teo-hbar-dk #teo-mc:not(.open){color:#0f0f0f!important}/* the backing is cream now */\n  html.teo-ph-away:not(.teo-ph-keep) #teo-logo,html.teo-ph-away:not(.teo-ph-keep) #teo-mc:not(.open),html.teo-ph-away:not(.teo-ph-keep) #teo-hbar{translate:0 calc(-100% - 16px)!important;opacity:0!important;pointer-events:none!important;transition:translate .3s cubic-bezier(.65,0,.35,1),opacity .3s ease!important}\n  #teo-logo,#teo-mc,#teo-hbar.on{translate:0 0;transition:translate .3s cubic-bezier(.22,1,.36,1),opacity .3s ease,transform .3s ease,color .2s ease}\n}\n@media (max-width:639px) and (prefers-reduced-motion:reduce){html.teo-ph-away #teo-logo,html.teo-ph-away #teo-mc,html.teo-ph-away #teo-hbar,#teo-logo,#teo-mc,#teo-hbar{transition:none!important}}\n");
try{(function(){
if(window.__teoPhHdr)return;window.__teoPhHdr=1;
var D=document,H=D.documentElement,last=pageYOffset,raf=0;
function keep(){var b=D.body.classList,m=D.getElementById('teo-mc');return b.contains('teo-menu-open')||b.contains('teo-news-open')||b.contains('teo-cafe-open')||!!(m&&m.classList.contains('open'))||!!D.querySelector('.t-popup_show')}
function step(){raf=0;var y=pageYOffset,dy=y-last;
  if(innerWidth>=640){H.classList.remove('teo-ph-away','teo-ph-keep');last=y;return}
  H.classList.toggle('teo-ph-keep',keep());
  if(y<=80)H.classList.remove('teo-ph-away');else if(dy>4)H.classList.add('teo-ph-away');else if(dy<-4)H.classList.remove('teo-ph-away');
  if(Math.abs(dy)>4||y<=80)last=y}
function q(){if(!raf)raf=requestAnimationFrame(step)}
addEventListener('scroll',q,{passive:true});addEventListener('resize',q,{passive:true});
new MutationObserver(q).observe(D.body,{attributes:true,attributeFilter:['class']});
/* a menu opened from anywhere (a #menu link, the keyboard) brings the header back at once */
D.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('a[href="#menu"],#teo-mc'))H.classList.remove('teo-ph-away')},true);
q();
})();
}catch(e){console.error("TEO header & menu v1.0",e)}
__teoCss("\n@media (max-width:639px){\n  .teo-pr .tn-atom{opacity:0;translate:0 14px}\n  .teo-pr.teo-pr-in .tn-atom{opacity:1;translate:0 0;transition:opacity .45s cubic-bezier(.22,1,.36,1),translate .45s cubic-bezier(.22,1,.36,1)!important;transition-delay:var(--pr-t,0s)!important}\n  .tn-elem[data-elem-type=\"button\"] .tn-atom:active{scale:.98}\n  .tn-elem[data-elem-type=\"button\"] .tn-atom:active .tn-atom__button-icon{translate:4px 0}\n  .tn-elem[data-elem-type=\"button\"] .tn-atom,.tn-elem[data-elem-type=\"button\"] .tn-atom__button-icon{transition-property:scale,translate,background-color,color,border-color}\n}\n@media (prefers-reduced-motion:reduce){.teo-pr .tn-atom{opacity:1!important;translate:none!important;transition:none!important}.tn-elem[data-elem-type=\"button\"] .tn-atom:active{scale:none}}\n");
try{(function(){
if(window.__teoPr)return;window.__teoPr=1;
var D=document;if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
var SKIP_REC=/teo-main-record|teo-intro-record|teo-smart-header|teo-mc-ov|teo-pop|teo-news-pop/,FOOT='1794500900000000027',OWN=['rec5763382903','rec5763400603','rec5836665203','rec5836665303','rec5836665403','rec5836665503'];
var list=[],ck=0;
function skip(e){var r=e.closest('.r');if(!r||OWN.indexOf(r.id)>-1||SKIP_REC.test(r.className)||r.querySelector('.tn-elem[data-elem-id="'+FOOT+'"]'))return true;
  if(e.closest('.teo-shelf-scroll,.teo-jc-scroll,.tv-viewport'))return true;
  if(/teo-(tk-on|cs-|ab-|tc\b)/.test(e.className)||e.hasAttribute('data-animate-style')&&e.getAttribute('data-animate-style')!=='none')return true;
  var cs=getComputedStyle(e);if(cs.display==='none'||cs.position==='fixed')return true;var b=e.getBoundingClientRect();return !b.width||!b.height}
/* articles (/journal/…): only the first block (title, cover) and the last block before the footer; the long text stays still */
function allowedRecs(){if(!/^\/journal\/./.test(location.pathname))return null;var recs=[].filter.call(D.querySelectorAll('.r'),function(r){return r.querySelector('.t396')&&!SKIP_REC.test(r.className)&&!r.querySelector('.tn-elem[data-elem-id="'+FOOT+'"]')&&r.offsetHeight>0&&getComputedStyle(r).position!=='fixed'});return recs.length?[recs[0].id,recs[recs.length-1].id]:[]}
function setup(){if(innerWidth>=640)return;var rows={},ok=allowedRecs();
  [].forEach.call(D.querySelectorAll('.t396 .tn-elem[data-elem-type="text"],.t396 .tn-elem[data-elem-type="button"],.t396 .tn-elem[data-elem-type="image"]'),function(e){
    if(skip(e))return;if(ok&&ok.indexOf(e.closest('.r').id)<0)return;var b=e.getBoundingClientRect();
    if(ok){/* article: headings (24+), pictures, buttons and the end block move; body paragraphs stay */var rr=e.closest('.r').getBoundingClientRect(),t=e.getAttribute('data-elem-type'),fs=parseFloat(getComputedStyle(e.querySelector('.tn-atom')||e).fontSize)||0;
      if(t==='text'&&fs<24&&b.top<rr.bottom-600)return}if(b.top+pageYOffset<innerHeight)return;/* already on the first screen */
    var key=e.closest('.r').id+':'+Math.round((b.top+pageYOffset)/24);var n=rows[key]=(rows[key]||0)+1;
    e.classList.add('teo-pr');e.style.setProperty('--pr-t',((n-1)*.08).toFixed(2)+'s');list.push(e)});
  check()}
function check(){ck=0;list=list.filter(function(e){var r=e.getBoundingClientRect();if(r.top<innerHeight*.85){e.classList.add('teo-pr-in');return false}return true})}
addEventListener('scroll',function(){if(!ck)ck=requestAnimationFrame(check)},{passive:true});
if(D.readyState==='complete')setTimeout(setup,1800);else addEventListener('load',function(){setTimeout(setup,1800)});
})();
}catch(e){console.error("TEO header & menu v1.0",e)}
})();
