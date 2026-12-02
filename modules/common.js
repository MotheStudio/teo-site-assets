/* TEO common v1.0, moved 2026-12-02 from Tilda T131 blocks (16 identical copies, one per page) to GitHub MotheStudio/teo-site-assets, served by jsDelivr.
   The Tilda block now holds only the <script src> line, at the same place on the page. This file runs there synchronously, like the old inline code:
   it inserts each <style> right before its own <script> tag, in the original order, then runs each part in turn.
   One orange (2026-12-02): the dark orange #B8461C in the styles is written as the brand #D65323 (the "one orange" script used to swap it at runtime). Notes below still mention #B8461C where they describe the old design. */
(function(){
var S=document.currentScript,P=S&&S.parentNode;
function __teoCss(c){var e=document.createElement("style");e.textContent=c;if(P)P.insertBefore(e,S);else document.head.appendChild(e)}
/* the "tablet links" script in teo.js finds the drawn arrow by reading ARROW='<svg…' in a script tag; external code has no readable text, so a non-running copy of that line is placed on the page */
(function(){var t=document.createElement("script");t.type="text/plain";t.setAttribute("data-teo-arrow","");t.text="ARROW='"+"<svg viewBox=\"0 0 12 12\" width=\"12\" height=\"12\" aria-hidden=\"true\" focusable=\"false\"><path fill=\"currentColor\" d=\"M5.54955 0.93976L6.68469 0C7.27327 0.951808 7.84384 1.78313 8.3964 2.49398C8.94895 3.20482 9.51952 3.83735 10.1081 4.39157C10.6967 4.93374 11.3273 5.45181 12 5.94578V6.05422C11.3273 6.53615 10.6967 7.05422 10.1081 7.60843C9.51952 8.16265 8.94895 8.79518 8.3964 9.50602C7.84384 10.2048 7.27327 11.0361 6.68469 12L5.54955 11.0602C6.04204 10.3012 6.53454 9.62048 7.02703 9.01807C7.53153 8.40361 8.03003 7.86747 8.52252 7.40964C9.01502 6.95181 9.4955 6.57831 9.96397 6.28916C10.4324 6 10.8829 5.80121 11.3153 5.69277V6.30723C10.8829 6.1988 10.4324 6 9.96397 5.71084C9.4955 5.42169 9.01502 5.04819 8.52252 4.59036C8.03003 4.13253 7.53153 3.60241 7.02703 3C6.53454 2.38554 6.04204 1.6988 5.54955 0.93976ZM0 5.27711H6.3964C7.15315 5.27711 7.81381 5.29518 8.37838 5.33133C8.95496 5.36747 9.46547 5.40964 9.90991 5.45783L10.991 6L9.90991 6.54217C9.46547 6.59036 8.95496 6.63253 8.37838 6.66868C7.81381 6.70482 7.15315 6.72289 6.3964 6.72289H0V5.27711Z\"/></svg>"+"'";if(S&&S.parentNode)S.parentNode.insertBefore(t,S);})();
/* RU: TEO common v1.0 · все страницы с шапкой и футером, один блок вместо восьми. Части идут подряд, у каждой ниже своё описание: buttons rule v1.1 · buttons & links v1.2 · scrollbar v2.1 · paper texture v4.3 · mobile v1.2 · open pill v1.1 · page sheet v1.0 · phone polish v1.2. Правим на Home, обновляем запись «TEO common» в библиотеке блоков и заменяем копии на страницах.
     EN: TEO common v1.0 · every page with the header and the footer, one block instead of eight. The parts follow one another, each with its own description below: buttons rule v1.1 · buttons & links v1.2 · scrollbar v2.1 · paper texture v4.3 · mobile v1.2 · open pill v1.1 · page sheet v1.0 · phone polish v1.2. Edit on Home, sync the "TEO common" entry in the block library and replace the copies on the pages. */
/* RU: TEO buttons rule v1.1 · все страницы, одно правило для кнопок. Ошибка адреса в форме футера стоит под Subscribe, а не поверх; при наведении залитые кнопки не становятся белыми, жёлтые на оранжевом (Subscribe, See the full calendar…) остаются #fff3c0, текст #d65323 → #b8461c; стрелка у всех кнопок и ссылок сдвигается на 3 px; на телефоне Subscribe по центру под полем. При «уменьшении движения» стрелки не двигаются.
     EN: TEO buttons rule v1.1 · every page, one button rule. The footer form address error sits below Subscribe, not over it; on hover filled buttons never turn white, yellow-on-orange buttons (Subscribe, See the full calendar…) stay #fff3c0 with text #d65323 → #b8461c; every button and link arrow moves 3 px; on phone Subscribe is centred under the field. Reduced motion: arrows stay still. */
__teoCss("\n.tn-elem[data-elem-id=\"1794500900000000025\"] .teo-nf-msg{top:calc(100% + 10px)!important}\n/* yellow on orange stays yellow */\nhtml body .teo-b--inverse .tn-atom:hover,html body .t-submit.teo-b--inverse:hover,html body .tn-elem[data-elem-id=\"1794500900000000025\"] .t-submit:hover{background:#FFF3C0!important;background-color:#FFF3C0!important;color:#D65323!important}\n/* arrows: 3 px everywhere */\nhtml body .t396 .tn-atom:hover .tn-atom__button-icon,html body .t396 .tn-atom:focus-visible .tn-atom__button-icon{translate:3px!important}\nhtml body .t396 .tn-atom:hover .tn-atom__button-icon.teo-arrow-left{translate:-3px!important}\nhtml body .teo-nlf button:hover svg,html body #teo-nl .tn-btn:hover svg,html body #teo-nl .tn-back:hover svg,html body #teo-nav .nv-cta:hover svg,html body .teo-nlf button:focus-visible svg,html body #teo-nav .nv-cta:focus-visible svg{translate:3px!important}\n/* Subscribe: Tilda icon arrow moves 3 px and keeps its colour */\n.tn-elem[data-elem-id=\"1794500900000000025\"] .t-submit .t-submit__icon{transition:translate .16s cubic-bezier(.22,1,.36,1),transform .16s cubic-bezier(.22,1,.36,1)}\n.tn-elem[data-elem-id=\"1794500900000000025\"] .t-submit:hover .t-submit__icon,.tn-elem[data-elem-id=\"1794500900000000025\"] .t-submit:focus-visible .t-submit__icon{translate:3px;transition-duration:.2s;filter:none!important;opacity:1!important}\n.tn-elem[data-elem-id=\"1794500900000000025\"] .t-submit:hover .t-submit__icon::before,.tn-elem[data-elem-id=\"1794500900000000025\"] .t-submit:hover .t-submit__icon::after{color:#D65323!important;filter:none!important}\n/* phone: Subscribe centred under the full-width field */\n@media (max-width:639px){.tn-elem[data-elem-id=\"1794500900000000025\"] .tn-form__submit{display:flex!important;justify-content:center!important;width:100%!important}}\n@media (prefers-reduced-motion:reduce){html body .t396 .tn-atom:hover .tn-atom__button-icon,.tn-elem[data-elem-id=\"1794500900000000025\"] .t-submit:hover .t-submit__icon,html body #teo-nav .nv-cta:hover svg{translate:none!important}}\n");
/* RU: TEO buttons & links v1.2 · все страницы, десктоп от 961 px: один вид кнопок и текстовых ссылок по макету «Финальный Десктоп 1200». Кнопки: оранжевая #D65323 пилюля, Work Sans 16/1.3, стрелка 12 px через 8 px после текста; на оранжевом фоне — масляная #FFF3C0 с оранжевым текстом; контурная — 1 px #B8461C. Фильтры: выбранный залит, остальные с контуром 1 px #B8461C. Текстовые ссылки: Work Sans 16, слова подчёркнуты, затем та же стрелка (набранная «→» и отдельные картинки-стрелки становятся ею). Движение: 200 мс туда, 160 мс обратно, cubic-bezier(0.22, 1, 0.36, 1); стрелка сдвигается на 3 px, нажатие 0,98, рамка фокуса с клавиатуры. Наведение: кнопки #B8461C, ссылки оранжевые. При «уменьшении движения» меняется только цвет. Размер и место кнопок — в Zero.
     EN: TEO buttons & links v1.2 · every page, desktop from 961 px: one look for buttons and text links per the "Финальный Десктоп 1200" layout. Buttons: orange #D65323 pill, Work Sans 16/1.3, the 12 px arrow 8 px after the label; on orange: butter #FFF3C0 with orange text; outline: 1 px #B8461C. Filters: the selected one filled, the others with a 1 px #B8461C outline. Text links: Work Sans 16, the words underlined, then the same arrow (a typed "→" and separate arrow pictures become it). Motion: 200 ms in, 160 ms out, cubic-bezier(0.22, 1, 0.36, 1); the arrow slides 3 px, 0.98 press, keyboard focus ring. Hover: buttons #B8461C, links orange. Reduced motion: colour only. Size and place of each button live in Zero. */
__teoCss("\n@media (min-width:961px){\n.teo-b .tn-atom,.teo-b.t-submit{display:flex!important;align-items:center!important;justify-content:center!important;box-sizing:border-box!important;border-radius:50px!important;font-family:'Work Sans',Arial,sans-serif!important;font-size:16px!important;font-weight:400!important;line-height:1.3!important;letter-spacing:0!important;white-space:nowrap!important;cursor:pointer;text-decoration:none!important;box-shadow:none!important;\n  transition:background-color .16s cubic-bezier(.22,1,.36,1),color .16s cubic-bezier(.22,1,.36,1),border-color .16s cubic-bezier(.22,1,.36,1),transform .12s cubic-bezier(.22,1,.36,1)!important}\n.teo-b .tn-atom__button-content{display:flex!important;align-items:center;padding:0!important}\n.teo-b .tn-atom__button-icon,.teo-b .tn-atom__button-border{display:none!important}\n.teo-b .tn-atom__button-text,.teo-b .tn-atom__button-content,.teo-chip .tn-atom__button-text,.teo-chip .tn-atom__button-content{color:inherit!important;font:inherit!important;letter-spacing:0!important;text-decoration:none!important;transition:none!important}\n.teo-b--primary .tn-atom,.t-submit.teo-b--primary{background:#D65323!important;color:#FEFCF6!important;border:0!important}\n.teo-b--primary .tn-atom:hover,.t-submit.teo-b--primary:hover{background:#D65323!important;color:#FEFCF6!important}\n.teo-b--primary .tn-atom:active,.t-submit.teo-b--primary:active{background:#993814!important}\n.teo-b--inverse .tn-atom,.t-submit.teo-b--inverse{background:#FFF3C0!important;color:#D65323!important;border:0!important}\n.teo-b--inverse .tn-atom:hover,.t-submit.teo-b--inverse:hover{background:#FEFCF6!important;color:#D65323!important}\n.teo-b--inverse .tn-atom:active,.t-submit.teo-b--inverse:active{background:#FFE9A3!important}\n.teo-b--outline .tn-atom{background:transparent!important;color:#D65323!important;border:1px solid #D65323!important}\n.teo-b--outline .tn-atom:hover{background:#FFF3C0!important}\n.teo-b--outline.teo-on-butter .tn-atom:hover{background:#FEFCF6!important}\n.teo-b .tn-atom:hover,.teo-b.t-submit:hover{transition-duration:.2s!important}\n.teo-b .tn-atom:active,.teo-b.t-submit:active{transform:scale(.98)}\n.teo-b .tn-atom:focus-visible,.teo-b.t-submit:focus-visible{outline:2px solid #0F0F0F!important;outline-offset:3px}\n.teo-b.teo-on-orange .tn-atom:focus-visible,.teo-on-orange.t-submit:focus-visible{outline-color:#FFF3C0!important}\n.teo-arw{display:inline-block;flex:none;width:12px;height:12px;margin-left:8px;vertical-align:-1px;transition:transform .16s cubic-bezier(.22,1,.36,1)}\n.teo-b .tn-atom:hover .teo-arw,.teo-l a:hover .teo-arw{transition-duration:.2s}\n.teo-arw svg{display:block;width:12px;height:12px}\n.teo-b .tn-atom:hover .teo-arw,.teo-l a:hover .teo-arw{transform:translateX(3px)}\n.teo-chip .tn-atom{display:flex!important;align-items:center!important;justify-content:center!important;box-sizing:border-box!important;border-radius:50px!important;font-family:'Work Sans',Arial,sans-serif!important;font-size:16px!important;font-weight:400!important;line-height:1.3!important;white-space:nowrap!important;cursor:pointer;\n  background:transparent!important;color:#D65323!important;border:1px solid #D65323!important;box-shadow:none!important;transition:background-color .16s cubic-bezier(.22,1,.36,1),color .16s cubic-bezier(.22,1,.36,1),transform .12s cubic-bezier(.22,1,.36,1)!important}\n.teo-chip .tn-atom__button-border,.teo-chip .tn-atom__button-icon{display:none!important}\n.teo-chip .tn-atom:hover{background:#FFF3C0!important}\n.teo-chip.is-active .tn-atom,.teo-chip.is-active .tn-atom:hover{background:#0F0F0F!important;color:#FEFCF6!important;border-color:#0F0F0F!important}\n.teo-chip .tn-atom:active{transform:scale(.98)}\n.teo-chip .tn-atom:focus-visible{outline:2px solid #0F0F0F!important;outline-offset:3px}\n.teo-l a{font-weight:400!important;text-decoration:none!important;color:var(--teo-lc)!important;transition:color .16s cubic-bezier(.22,1,.36,1)!important;white-space:nowrap}\n.teo-l a:hover,.teo-nav a:hover{transition-duration:.2s!important}\n.teo-l a:hover{color:var(--teo-lh)!important}\n.teo-l u{text-decoration:none!important}\n.teo-ul{text-decoration:underline!important;text-decoration-thickness:1px!important;text-underline-offset:3px!important}\n.teo-l a:focus-visible,.teo-nav a:focus-visible{outline:2px solid currentColor;outline-offset:3px;border-radius:2px}\n.teo-nav a{transition:color .16s cubic-bezier(.22,1,.36,1)!important}\n.teo-nav a:hover{color:var(--teo-lh)!important}\n.teo-arrow-img{display:none!important}\n}\n@media (min-width:961px) and (prefers-reduced-motion:reduce){\n.teo-b .tn-atom,.teo-chip .tn-atom,.teo-b.t-submit{transition:background-color .2s,color .2s,border-color .2s!important}\n.teo-arw{transition:none}.teo-b .tn-atom:hover .teo-arw,.teo-l a:hover .teo-arw{transform:none}\n.teo-b .tn-atom:active,.teo-chip .tn-atom:active,.teo-b.t-submit:active{transform:none}\n}\n");
try{(function(){
  var MIN_W=961;
  /* the 12px arrow of the Figma layout ("Label / Book an event"), drawn in the colour of its text */
  var ARROW='<svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true" focusable="false"><path fill="currentColor" d="M5.54955 0.93976L6.68469 0C7.27327 0.951808 7.84384 1.78313 8.3964 2.49398C8.94895 3.20482 9.51952 3.83735 10.1081 4.39157C10.6967 4.93374 11.3273 5.45181 12 5.94578V6.05422C11.3273 6.53615 10.6967 7.05422 10.1081 7.60843C9.51952 8.16265 8.94895 8.79518 8.3964 9.50602C7.84384 10.2048 7.27327 11.0361 6.68469 12L5.54955 11.0602C6.04204 10.3012 6.53454 9.62048 7.02703 9.01807C7.53153 8.40361 8.03003 7.86747 8.52252 7.40964C9.01502 6.95181 9.4955 6.57831 9.96397 6.28916C10.4324 6 10.8829 5.80121 11.3153 5.69277V6.30723C10.8829 6.1988 10.4324 6 9.96397 5.71084C9.4955 5.42169 9.01502 5.04819 8.52252 4.59036C8.03003 4.13253 7.53153 3.60241 7.02703 3C6.53454 2.38554 6.04204 1.6988 5.54955 0.93976ZM0 5.27711H6.3964C7.15315 5.27711 7.81381 5.29518 8.37838 5.33133C8.95496 5.36747 9.46547 5.40964 9.90991 5.45783L10.991 6L9.90991 6.54217C9.46547 6.59036 8.95496 6.63253 8.37838 6.66868C7.81381 6.70482 7.15315 6.72289 6.3964 6.72289H0V5.27711Z"/></svg>';
  function rgb(c){var m=(c||'').match(/[\d.]+/g);return m?m.map(Number):[0,0,0,0]}
  function isOrange(c){var v=rgb(c);return (v.length<4||v[3]>.5)&&v[0]>150&&v[1]<120&&v[2]<90}
  function isButter(c){var v=rgb(c);return (v.length<4||v[3]>.5)&&v[0]>245&&v[1]>230&&v[1]<248&&v[2]>170&&v[2]<210}
  function isLight(c){var v=rgb(c);return (.3*v[0]+.59*v[1]+.11*v[2])>170}
  function opaque(c){var v=rgb(c);return v.length<4||v[3]>.5}
  /* the colour really behind a point of an element: the topmost filled shape under it (below the element), else the block background */
  function bgAt(el,x,y){
    var ab=el.closest('.t396__artboard'),z0=+getComputedStyle(el).zIndex||0,best=null,bz=-1e9;
    if(ab){[].forEach.call(ab.querySelectorAll('.tn-elem[data-elem-type="shape"]'),function(s){if(s===el||s.contains(el)||!s.offsetWidth)return;var z=+getComputedStyle(s).zIndex||0;if(z>z0)return;var r=s.getBoundingClientRect();if(x<r.left||x>r.right||y<r.top||y>r.bottom)return;var c=getComputedStyle(s.querySelector('.tn-atom')||s).backgroundColor;if(!opaque(c))return;if(z>=bz){bz=z;best=c}});if(best)return best}
    for(var p=ab||el.parentElement;p&&p!==document.documentElement;p=p.parentElement){var c=getComputedStyle(p).backgroundColor;if(opaque(c))return c}
    return 'rgb(254,252,246)'}
  function splitArrow(txt){var t=txt.replace(/\s+/g,' ').trim(),a='';var m=t.match(/\s*([→↗➔⟶>]|->)\s*$/);if(m){a=m[1];t=t.slice(0,m.index).trim()}return {t:t,a:a}}
  function arrowSpan(){var s=document.createElement('span');s.className='teo-arw';s.setAttribute('aria-hidden','true');s.innerHTML=ARROW;return s}

  function setupButtons(){
    document.querySelectorAll('.tn-elem[data-elem-type="button"]').forEach(function(el){
      if(el.dataset.teoB)return;var atom=el.querySelector('.tn-atom');if(!atom||!el.offsetWidth)return;
      /* menu / café / news overlays (hidden until opened) keep their own look */
      if(el.closest('#rec5763554903,#rec5836606703,#rec5842798803')||getComputedStyle(el).visibility==='hidden'){el.dataset.teoB='skip';return}
      /* status pills and tags that are not links ("Sold out", "Games · Ages 6+") are labels, not buttons */
      if(atom.tagName!=='A'&&atom.tagName!=='BUTTON'){
        /* ...unless it is one of a row of three or more small buttons: that is a filter row */
        var row=0,ab0=el.closest('.t396__artboard');if(el.offsetHeight<=40&&ab0)[].forEach.call(ab0.querySelectorAll('.tn-elem[data-elem-type="button"]'),function(o){if(o.offsetWidth&&o.offsetHeight<=40&&Math.abs(o.offsetTop-el.offsetTop)<4)row++});
        if(row<3){el.dataset.teoB='skip';return}
      }
      if(!(atom.textContent||'').trim()){el.dataset.teoB='skip';return}
      el.dataset.teoB='1';
      var cs=getComputedStyle(atom),txtEl=atom.querySelector('.tn-atom__button-text')||atom;
      var r=el.getBoundingClientRect(),under=bgAt(el,r.left+2,r.top+r.height/2);
      var onOrange=isOrange(under),onButter=isButter(under);
      var label=splitArrow(txtEl.textContent);
      var ic=atom.querySelector('.tn-atom__button-icon'),hasIcon=!!(ic&&ic.offsetWidth>0);
      if(el.offsetHeight<=40){el.classList.add('teo-chip');if(opaque(cs.backgroundColor))el.classList.add('is-active');
        var ab=el.closest('.t396__artboard');if(ab&&!ab.dataset.teoChips){ab.dataset.teoChips='1';ab.addEventListener('click',function(e){var c=e.target.closest('.teo-chip');if(!c)return;[].forEach.call(ab.querySelectorAll('.teo-chip'),function(o){if(Math.abs(o.offsetTop-c.offsetTop)<6)o.classList.toggle('is-active',o===c)})},true)}
        return}
      var kind=onOrange?'inverse':((!opaque(cs.backgroundColor)&&parseFloat(cs.borderTopWidth)>0)?'outline':'primary');
      el.classList.add('teo-b','teo-b--'+kind);if(onOrange)el.classList.add('teo-on-orange');if(onButter)el.classList.add('teo-on-butter');
      txtEl.textContent=label.t;
      if(label.a||hasIcon)txtEl.appendChild(arrowSpan());
    });
    /* footer / form submit buttons */
    document.querySelectorAll('.t-submit').forEach(function(b){
      if(b.dataset.teoB||!b.offsetWidth)return;if(getComputedStyle(b).visibility==='hidden'){b.dataset.teoB='skip';return}b.dataset.teoB='1';
      var r=b.getBoundingClientRect(),under=bgAt(b,r.left-4,r.top+r.height/2);
      b.classList.add('teo-b',isOrange(under)?'teo-b--inverse':'teo-b--primary');if(isOrange(under))b.classList.add('teo-on-orange');
    });
  }

  /* text links: one look; separate little arrow pictures and typed arrows become the arrow icon */
  function setupLinks(){
    var arrows=[].filter.call(document.querySelectorAll('.tn-elem[data-elem-type="image"]'),function(e){return e.offsetWidth&&e.offsetWidth<=16&&e.offsetHeight<=16});
    document.querySelectorAll('.tn-elem[data-elem-type="text"]').forEach(function(el){
      if(el.dataset.teoL||!el.offsetWidth)return;if(getComputedStyle(el).visibility==='hidden'){el.dataset.teoL='skip';return}
      if(el.closest('#rec5763554903,#rec5836606703,#rec5842798803,#rec5763439603'))return; /* overlays and the book shelf (spines have their own hover) */
      var tf=getComputedStyle(el).transform,tfa=getComputedStyle(el.querySelector('.tn-atom')||el).transform;if((tf&&tf!=='none'&&!/^matrix\(1, 0, 0, 1,/.test(tf))||(tfa&&tfa!=='none'&&!/^matrix\(1, 0, 0, 1,/.test(tfa)))return; /* rotated labels */
      var a=el.querySelector('a');if(!a)return;var txt=a.textContent.replace(/\s+/g,' ').trim();if(!txt||txt.length>60)return;
      if(parseFloat(getComputedStyle(a).fontSize)>20)return; /* headings / titles that happen to be links */
      el.dataset.teoL='1';
      var color=getComputedStyle(a).color,light=isLight(color);
      el.style.setProperty('--teo-lc',light?color:'#0F0F0F');el.style.setProperty('--teo-lh',light?'#FFF3C0':'#D65323');
      var label=splitArrow(txt),underlined=!!a.querySelector('u')||getComputedStyle(a).textDecorationLine.indexOf('underline')>-1;
      /* layout positions (not screen rects: reveal animations move elements while they wait) */
      var R={l:el.offsetLeft,r:el.offsetLeft+el.offsetWidth,t:el.offsetTop,b:el.offsetTop+el.offsetHeight},img=null;
      arrows.forEach(function(i){if(i.offsetParent!==el.offsetParent)return;var l=i.offsetLeft,tp=i.offsetTop,bt=tp+i.offsetHeight;if(l>=R.r-4&&l-R.r<28&&tp<R.b&&bt>R.t)img=i});
      if(!underlined&&!label.a&&!img){el.classList.add('teo-nav');return}
      el.classList.add('teo-l');
      a.textContent='';var u=document.createElement('span');u.className='teo-ul';u.textContent=label.t;a.appendChild(u);
      if(label.a||img)a.appendChild(arrowSpan());
      if(img){img.classList.add('teo-arrow-img');img.setAttribute('aria-hidden','true')}
    });
  }

  /* new elements (forms and blocks that render late) are picked up while scrolling */
  function pick(){if(innerWidth<MIN_W)return;setupButtons();setupLinks()}
  var st=0;function onScroll(){if(st)return;st=setTimeout(function(){st=0;pick()},250)}
  function start(){pick();setTimeout(pick,700);setTimeout(pick,1800);addEventListener('load',pick);addEventListener('resize',onScroll,{passive:true});addEventListener('scroll',onScroll,{passive:true})}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(start,60)});else setTimeout(start,60);
})();
}catch(e){console.error("TEO common v1.0",e)}
/* RU: TEO scrollbar v2.1 — полоса прокрутки страницы на всех страницах, десктоп (мышь/трекпад). Вариант «поверх контента»: своя лёгкая полоса (~2 КБ, без библиотек) вместо OverlayScrollbars из кода andreyGRODZ. Нативная полоса страницы скрыта, scrollbar-gutter убран — поэтому нет дорожки справа, меню, попапы и галерея доходят до настоящего края окна и ничего не сдвигается при блокировке прокрутки. Бегунок: видимая ширина 6 px, зона 24 px у правого края, отступы 6 px; чернила #0f0f0f 28 %, при наведении 45 %, при перетаскивании #b8461c; размер и положение — requestAnimationFrame + ResizeObserver; можно тянуть, клик по дорожке переносит туда страницу. Виден только во время прокрутки (колесо, трекпад, клавиши, якоря), когда курсор у правого края и пока его тянут; через ~1 с полностью исчезает. Один раз после загрузки (не во время прелоадера) показывается на ~1,5 с. Появление 150 мс, исчезание 400 мс, только прозрачность; «уменьшение движения» — без анимации. Скрыт, пока открыты меню, меню кафе, попап новостей, галерея или идёт прелоадер. Блокировка прокрутки под меню / меню кафе / попапом сохранена. Внутренние прокручиваемые области (меню кафе) — тонкая нативная полоса. На тач-устройствах — обычная полоса браузера.
     EN: TEO scrollbar v2.1 — the page scrollbar on every page, desktop (mouse/trackpad). "Over the content" option: a small custom bar (~2 KB, no library) instead of OverlayScrollbars from the andreyGRODZ code. The native page bar is hidden and scrollbar-gutter removed, so there is no lane on the right, the menu, popups and gallery reach the real window edge and nothing shifts when scrolling is locked. Thumb: 6 px visible, 24 px zone at the right edge, 6 px insets; ink #0f0f0f 28 %, 45 % on hover, #b8461c while dragged; size/position via requestAnimationFrame + ResizeObserver; draggable, a track click jumps there. Visible only while scrolling (wheel, trackpad, keys, anchors), while the pointer is at the right edge and while dragging; fully hidden ~1 s later. Shown once for ~1.5 s after load (not during the preloader). Fade in 150 ms, out 400 ms, opacity only; reduced motion: instant. Hidden while the menu, café menu, news popup, gallery or preloader are on. The scroll lock behind the menu / café menu / popup is kept. Inner scrollable areas (café menu) keep a thin native bar. Touch devices: the browser's own bar. */
__teoCss("\n@media (hover:hover) and (pointer:fine){\n  html{scrollbar-width:none!important;scrollbar-gutter:auto!important}\n  html::-webkit-scrollbar{display:none!important;width:0!important;height:0!important}\n}\n/* inner scrollable areas: thin native bar (Firefox / others) */\n@supports not selector(::-webkit-scrollbar){*{scrollbar-width:thin;scrollbar-color:rgba(15,15,15,.28) transparent}}\n/* inner scrollable areas: thin native bar (Chrome, Edge, Safari) */\n::-webkit-scrollbar{width:10px;height:10px;background:transparent}\n::-webkit-scrollbar-track,::-webkit-scrollbar-corner{background:transparent}\n::-webkit-scrollbar-thumb{background-color:rgba(15,15,15,.28);border:2px solid transparent;border-top-width:6px;border-bottom-width:6px;background-clip:padding-box;border-radius:10px;min-height:48px}\n::-webkit-scrollbar-thumb:hover{background-color:rgba(15,15,15,.45)}\n::-webkit-scrollbar-thumb:active{background-color:#d65323}\n/* the menu / news popup layers never show a native bar of their own (they reach the real window edge) */\n#rec5763554903,#rec5842798803{scrollbar-width:none}\n#rec5763554903::-webkit-scrollbar,#rec5842798803::-webkit-scrollbar{display:none}\n#teo-sb{position:fixed;top:0;right:0;bottom:0;width:24px;z-index:9000;touch-action:none;cursor:default}\n#teo-sb.off{pointer-events:none}\n#teo-sb i{position:absolute;right:4px;top:6px;width:6px;min-height:40px;border-radius:3px;background:rgba(15,15,15,.28);opacity:0;pointer-events:none;transition:opacity .4s cubic-bezier(.22,1,.36,1),background-color .2s ease}\n#teo-sb.show:not(.off) i{opacity:1;pointer-events:auto;transition:opacity .15s ease-out,background-color .2s ease}\n#teo-sb i:hover{background:rgba(15,15,15,.45)}\n#teo-sb.drag i{background:#d65323}\n@media (prefers-reduced-motion:reduce){#teo-sb i,#teo-sb.show:not(.off) i{transition:none}}\n");
try{(function(){
if(window.__teoSb2)return;window.__teoSb2=1;
var D=document,H=D.documentElement;
/* keep the page still behind the menu / café menu / news popup (their overlays can still scroll) */
var LOCK=/(^|\s)teo-(menu|cafe|news)-open(\s|$)/,KEYS={32:1,33:1,34:1,35:1,36:1,38:1,40:1};
function locked(){return LOCK.test(D.body.className)}
function scroller(t){for(var n=t;n&&n!==D.body&&n.nodeType===1;n=n.parentElement){var cs=getComputedStyle(n);if(/(auto|scroll)/.test(cs.overflowY)&&n.scrollHeight>n.clientHeight+1)return n}return null}
addEventListener('wheel',function(e){if(!locked())return;var s=scroller(e.target);if(s){var up=e.deltaY<0;if((up&&s.scrollTop>0)||(!up&&s.scrollTop+s.clientHeight<s.scrollHeight-1))return}e.preventDefault()},{passive:false,capture:true});
addEventListener('keydown',function(e){if(!locked()||!KEYS[e.keyCode])return;var a=D.activeElement;if(a&&/INPUT|TEXTAREA|SELECT/.test(a.tagName))return;if(scroller(a))return;e.preventDefault()},true);
/* the overlay bar (fine pointers only) */
if(!(window.matchMedia&&matchMedia('(hover:hover) and (pointer:fine)').matches))return;
var bar,th,raf=0,hideT=0,drag=null,zone=false,INS=6,MIN=40,HIDE=1000;
function hidden(){return locked()||H.classList.contains('teo-v20-running')||getComputedStyle(H).overflow==='hidden'||getComputedStyle(D.body).overflowY==='hidden'}
function geo(){var vh=innerHeight,sh=Math.max(H.scrollHeight,D.body.scrollHeight),track=vh-2*INS,h=Math.max(MIN,Math.round(track*vh/Math.max(sh,1))),max=Math.max(1,sh-vh);return {vh:vh,sh:sh,track:track,h:h,max:max}}
function draw(){raf=0;var g=geo();if(g.sh<=g.vh+1||hidden()){bar.classList.add('off');return}bar.classList.remove('off');
  var y=Math.min(1,Math.max(0,(scrollY||H.scrollTop)/g.max));th.style.height=g.h+'px';th.style.transform='translate3d(0,'+((g.track-g.h)*y).toFixed(1)+'px,0)'}
function q(){if(!raf)raf=requestAnimationFrame(draw)}
/* visible only while scrolling, near the right edge, over / dragging the thumb; hidden ~1 s after that */
function show(ms){bar.classList.add('show');clearTimeout(hideT);hideT=setTimeout(maybeHide,ms||HIDE)}
function maybeHide(){if(drag||zone){clearTimeout(hideT);return}bar.classList.remove('show')}
function init(){if(!D.body||D.getElementById('teo-sb'))return;
  bar=D.createElement('div');bar.id='teo-sb';bar.setAttribute('aria-hidden','true');th=D.createElement('i');bar.appendChild(th);D.body.appendChild(bar);
  addEventListener('scroll',function(){q();show()},{passive:true});addEventListener('resize',q,{passive:true});
  if(window.ResizeObserver){var ro=new ResizeObserver(q);ro.observe(D.body);ro.observe(H)}
  new MutationObserver(q).observe(D.body,{attributes:true,attributeFilter:['class','style']});
  /* once after load (not during the preloader): show the page length for ~1.5 s */
  var greeted=false;function greet(){if(greeted||H.classList.contains('teo-v20-running'))return;greeted=true;q();show(1500)}
  new MutationObserver(function(){q();greet()}).observe(H,{attributes:true,attributeFilter:['class','style']});
  if(D.readyState==='complete')setTimeout(greet,300);else addEventListener('load',function(){setTimeout(greet,300)});
  bar.addEventListener('pointerenter',function(e){if(e.pointerType==='touch')return;zone=true;show()});
  bar.addEventListener('pointerleave',function(){zone=false;if(!drag)show()});
  th.addEventListener('pointerdown',function(e){if(e.button!==0)return;e.preventDefault();e.stopPropagation();var g=geo();drag={y:e.clientY,s:scrollY,k:g.max/Math.max(1,g.track-g.h)};bar.classList.add('drag');th.setPointerCapture(e.pointerId);show()});
  th.addEventListener('pointermove',function(e){if(!drag)return;scrollTo(0,drag.s+(e.clientY-drag.y)*drag.k)});
  function end(){if(!drag)return;drag=null;bar.classList.remove('drag');show()}
  th.addEventListener('pointerup',end);th.addEventListener('pointercancel',end);th.addEventListener('lostpointercapture',end);
  bar.addEventListener('pointerdown',function(e){if(e.target!==bar||e.button!==0||!bar.classList.contains('show'))return;e.preventDefault();var g=geo(),y=(e.clientY-INS-g.h/2)/Math.max(1,g.track-g.h);scrollTo(0,Math.min(1,Math.max(0,y))*g.max);show()});
  q()}
if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',init);else init();
})();
}catch(e){console.error("TEO common v1.0",e)}
/* RU: TEO paper texture v4.3 · все страницы: мелкое чёткое зерно бумаги поверх оранжевых (#D65323) блоков и фигур. Зерно считается попиксельно в JavaScript (без SVG-фильтра, который в Safari и на части видеокарт выглядит мутными пятнами). Кнопки не текстурируются ни на какой ширине; на Home первый проход ждёт конца прелоадера и идёт порциями в простое браузера.
     EN: TEO paper texture v4.3 · every page: fine crisp paper grain over the orange (#D65323) blocks and shapes. The grain is computed pixel by pixel in JavaScript (no SVG filter, which Safari and some GPUs render as soft blotches). Buttons are never textured at any width; on Home the first scan waits for the preloader end and runs in idle chunks. */
__teoCss("\n.teo-paper{background-image:var(--teo-grain,none)!important;background-repeat:repeat!important;background-size:var(--teo-grain-size,160px) var(--teo-grain-size,160px)!important;background-position:0 0!important;background-blend-mode:soft-light!important}\n.teo-paper::before{background-image:none!important}/* the old grey grain layer (\"A place to stay\") */\n");
try{(function(){
if(window.__teoPaper)return;window.__teoPaper=1;
var ORANGE='rgb(214, 83, 35)',MIN=24,OLD=/teo-fine-paper-grain|teo-paper-320|teo-paper-orange|data:image\/png/;
var SEL='.r, .t396__artboard, .tn-atom, .teo-stay-story, .teo-stay-pin';/* buttons are never textured */
var BTN='button,.t-submit,.t-btn,.tn-elem[data-elem-type="button"] .tn-atom,.teo-b,a.tn-atom[class*="btn"]';
var CSS=160,AMP=13;/* tile size in CSS px; grain strength (grey levels around 128) */
function grain(){/* the grain is computed pixel by pixel in plain JavaScript (no SVG filter), so every browser draws the same crisp tile */
  var dpr=Math.min(3,Math.max(1,Math.round((window.devicePixelRatio||1)*2)/2)),N=Math.round(CSS*dpr);if(N%2)N++;
  var c=document.createElement('canvas');c.width=c.height=N;var x=c.getContext('2d');if(!x)return;
  var d=x.createImageData(N,N),p=d.data,n=N*N,h=N>>1,seed=7;
  function rnd(){seed=(seed*1664525+1013904223)>>>0;return seed/4294967296}
  function g(){return rnd()+rnd()+rnd()-1.5}/* ~gaussian, mean 0 */
  var fine=new Float32Array(n),coarse=new Float32Array(h*h),i,j,s=0,s2=0;
  for(i=0;i<h*h;i++)coarse[i]=g();
  for(j=0;j<N;j++)for(i=0;i<N;i++){var k=j*N+i,v=g()*.85+coarse[(j>>1)*h+(i>>1)]*.5;fine[k]=v;s+=v;s2+=v*v}/* one-pixel tooth + a softer two-pixel fibre; both tile seamlessly */
  var m=s/n,sd=Math.sqrt(Math.max(1e-6,s2/n-m*m));
  for(i=0;i<n;i++){var q=128+(fine[i]-m)/sd*AMP;q=q<0?0:q>255?255:q;p[i*4]=p[i*4+1]=p[i*4+2]=q;p[i*4+3]=255}/* neutral grey, mean 128: soft-light keeps the orange */
  x.putImageData(d,0,0);
  var r=document.documentElement.style;r.setProperty('--teo-grain','url('+c.toDataURL('image/png')+')');r.setProperty('--teo-grain-size',CSS+'px');
}
var busy=false;
function scan(){
  if(busy||document.documentElement.classList.contains('teo-v20-running'))return;/* never while the Home preloader runs */
  var root=document.getElementById('allrecords');if(!root)return;
  var list=root.querySelectorAll(SEL),i=0;busy=true;
  /* in small chunks when the browser is idle, so it never blocks scrolling or an animation */
  var idle=window.requestIdleCallback||function(f){return setTimeout(function(){f({timeRemaining:function(){return 8}})},16)};
  (function chunk(dl){var end=Math.min(list.length,i+120);for(;i<end;i++)one(list[i]);if(i<list.length)idle(chunk,{timeout:300});else busy=false})({timeRemaining:function(){return 8}});
}
function one(e){var on=e.classList.contains('teo-paper');
    if(e.matches(BTN)||e.closest('.tn-elem[data-elem-type="button"]')){if(on)e.classList.remove('teo-paper');return}
    if(!on&&e.classList.contains('tn-atom')&&!e.getClientRects().length)return;/* atoms of hidden elements are skipped */
    if(on&&e.matches(':hover,:focus-within'))return;/* a hovered button shows its hover colour under the grain: keep it */
    var cs=getComputedStyle(e),ok=cs.backgroundColor===ORANGE;
    if(ok&&!on){var bi=cs.backgroundImage;if(bi&&bi!=='none'&&!OLD.test(bi))ok=false;/* never cover a real image or gradient */
      else if(e.offsetWidth<MIN||e.offsetHeight<MIN)ok=false}
    if(ok!==on)e.classList.toggle('teo-paper',ok)}
var t=0;function later(){clearTimeout(t);t=setTimeout(scan,250)}
function teoAfterIntro(fn){var d=document.documentElement;if(!d.classList.contains('teo-v20-running')){fn();return}var go=false;function run(){if(go)return;go=true;fn()}document.addEventListener('teo:intro-done',run,{once:true});setTimeout(run,6000)}
function start(){teoAfterIntro(function(){grain();scan();setTimeout(scan,1500);setTimeout(scan,4000)})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
addEventListener('load',later);addEventListener('resize',later,{passive:true});
if(window.matchMedia){try{matchMedia('(resolution: '+(window.devicePixelRatio||1)+'dppx)').addEventListener('change',grain)}catch(e){}}/* moved to a screen with another density */
new MutationObserver(later).observe(document.body,{attributes:true,attributeFilter:['class']});
})();
}catch(e){console.error("TEO common v1.0",e)}
/* RU: TEO mobile v1.2 · все страницы: общие правила для планшета и телефона (до 1199 px), сенсорных экранов и клавиатуры. Первый экран Home не ниже окна и не короче своего макета (телефон 752 единицы сетки, планшет 860 px). Нет лишнего отступа у блока журнала на Home, нет подчёркивания у заголовков-ссылок на телефоне, отклик на нажатие у кнопок и зоны нажатия 44 px у ссылок, порядок Tab (сначала логотип и Menu), рамка фокуса у Email.
     EN: TEO mobile v1.2 · every page: shared rules for tablet and phone (up to 1199 px), touch screens and keyboard. The Home first screen is at least the window and never shorter than its own layout (phone 752 grid units, tablet 860 px). No extra padding on the Home journal block, no underline on link titles on phones, press feedback on touch buttons and 44 px tap areas on links, Tab order (logo and Menu first), focus ring on Email. */
__teoCss("\n#rec5763506903{padding-top:0!important;padding-bottom:0!important}\n@media (max-width:1199px){\n  #rec5763506903 .tn-elem[data-elem-type=\"text\"] .tn-atom>a,#rec5842666103 .tn-elem[data-elem-type=\"text\"] .tn-atom>a,#rec5763458503 .tn-elem[data-elem-type=\"text\"] .tn-atom>a,#rec5842685503 .tn-elem[data-elem-type=\"text\"] .tn-atom>a{text-decoration:none}\n  @supports (height:100svh){\n    .teo-master-shell,.teo-main-record,.teo-intro-record,.teo-main-record .t396,.teo-intro-record .t396{height:auto!important;min-height:100svh!important}.teo-main-record .t396__artboard,.teo-intro-record .t396__artboard{min-height:100svh!important}\n  }\n}\n@media (min-width:768px) and (max-width:1199px){\n  /* tablet hero = the taller of the window and its own layout (860 px), so a short landscape tablet scrolls instead of cutting the hero */\n  html body .teo-master-stage,html body .teo-master-shell,html body .teo-main-record,html body .teo-intro-record,html body .teo-main-record .t396{height:max(100svh,860px)!important;min-height:0!important}\n}\n@media (max-width:767px){\n  /* Home hero on phones = the taller of the window and its own layout (752 units of the 360 grid, scaled to the screen width), so short phones scroll instead of cutting the hero */\n  html body .teo-master-stage,html body .teo-master-shell,html body .teo-main-record,html body .teo-intro-record,html body .teo-main-record .t396,html body .teo-main-record .t396__artboard,html body #rec5763382903 .t396__artboard,html body #rec5763382903 .t396__carrier,html body #rec5763382903 .t396__filter{height:max(100svh,208.9vw)!important;min-height:0!important}\n}\n@media (hover:none){\n  .tn-elem[data-elem-type=\"button\"] .tn-atom,.tn-elem[data-elem-type=\"button\"] .t-submit,.t-submit{transition:transform .12s cubic-bezier(.22,1,.36,1)}\n  .tn-elem[data-elem-type=\"button\"] .tn-atom:active,.t-submit:active{transform:scale(.98)}\n  .tn-elem[data-elem-type=\"text\"] .tn-atom a{position:relative}\n  .tn-elem[data-elem-type=\"text\"] .tn-atom a::after{content:\"\";position:absolute;left:-4px;right:-4px;top:50%;height:44px;min-height:100%;transform:translateY(-50%)}\n}\n@media (hover:none) and (prefers-reduced-motion:reduce){\n  .tn-elem[data-elem-type=\"button\"] .tn-atom:active,.t-submit:active{transform:none}\n}\n@media all{\n  .tn-elem[data-elem-id=\"1794500900000000025\"] .t-input:focus-visible{outline:2px solid #fefcf6!important;outline-offset:2px}\n}\n");
try{(function(){
if(window.__teoKbd)return;window.__teoKbd=1;
var D=document;
function fix(){
  /* hidden copies of the old Zero logo / burger: out of the Tab order and out of the accessibility tree */
  [].forEach.call(D.querySelectorAll('.teo-mc-old a,.teo-mc-old button,.teo-logo-old a,.teo-mc-old [tabindex],.teo-logo-old [tabindex]'),function(a){a.setAttribute('tabindex','-1');a.setAttribute('aria-hidden','true')});
  /* fixed logo and Menu button first in the Tab order (they are appended at the end of <body> by their codes) */
  var l=D.getElementById('teo-logo'),m=D.getElementById('teo-mc'),b=D.body;
  if(m&&b.firstElementChild!==m&&!(l&&b.firstElementChild===l&&l.nextElementSibling===m)){b.insertBefore(m,b.firstChild)}
  if(l&&b.firstElementChild!==l){b.insertBefore(l,b.firstChild)}
}
var n=0;(function t(){fix();if(++n<12)setTimeout(t,500)})();
})();
}catch(e){console.error("TEO common v1.0",e)}
/* RU: TEO open pill v1.1 · телефон (до 639 px): чёрная плашка часов работы внизу (48 px, отступы 12 + безопасная зона), точка #9BC46A / #FFA07D, текст по времени Афин (пн–сб 08–22, вс 11–22), кнопка Directions на Google Maps. Видна после первого экрана, прячется у футера, при меню, окнах и плашке cookie. Состояние считается не чаще раза за кадр, поиск окон — не чаще раза в 500 мс; на десктопе (от 640 px) прокрутку не слушает. Удалить блок — плашки нет.
     EN: TEO open pill v1.1 · phones (up to 639 px): a black opening-hours pill at the bottom (48 px, 12 insets + safe area), #9BC46A / #FFA07D dot, Athens-time text (Mon–Sat 08–22, Sun 11–22), a Directions button to Google Maps. Shows after the first screen, hides at the footer, with the menu, popups and a cookie banner. It updates at most once per frame, the popup search runs at most every 500 ms; on desktop (640 px and up) it does not listen to scroll. Delete this block to remove it. */
__teoCss("\n.teo-open{display:none}\n@media (max-width:639px){\n.teo-open{display:flex;align-items:center;gap:10px;position:fixed;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom,0px));height:48px;box-sizing:border-box;padding:0 6px 0 16px;border-radius:24px;background:#0f0f0f;color:#fefcf6;font:400 14px/1.3 'Work Sans',var(--t-text-font,Arial),sans-serif;z-index:9990;box-shadow:0 6px 20px rgba(15,15,15,.22);transform:translateY(calc(100% + 24px));opacity:0;visibility:hidden;transition:transform .35s cubic-bezier(.22,1,.36,1),opacity .25s ease,visibility 0s linear .35s}\n.teo-open.is-on{transform:none;opacity:1;visibility:visible;transition:transform .35s cubic-bezier(.22,1,.36,1),opacity .25s ease,visibility 0s}\n.teo-open__dot{flex:0 0 8px;width:8px;height:8px;border-radius:50%;background:#ffa07d}\n.teo-open.is-open .teo-open__dot{background:#9bc46a}\n.teo-open__txt{flex:1 1 auto;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.teo-open__btn{flex:0 0 auto;display:inline-flex;align-items:center;height:36px;padding:0 14px;border-radius:18px;background:#fefcf6;color:#0f0f0f!important;text-decoration:none!important;font:inherit;white-space:nowrap}\n.teo-open__btn:active{transform:scale(.98)}\n.teo-open__btn:focus-visible{outline:2px solid #fefcf6;outline-offset:2px}\n}\n@media (max-width:639px) and (prefers-reduced-motion:reduce){.teo-open,.teo-open.is-on{transition:none;transform:none}}\n");
try{(function(){
if(window.__teoOpen)return;window.__teoOpen=1;
var D=document,MAPS='https://maps.app.goo.gl/ZQ3iXF6AgEHZetyR9',FOOT='1794500900000000027',el,txt,footIn=false;
function athens(){var p={};try{new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Athens',weekday:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).forEach(function(x){p[x.type]=x.value})}catch(e){var d=new Date();p={weekday:['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][d.getDay()],hour:String(d.getHours()),minute:String(d.getMinutes())}}
  return {day:p.weekday,min:(+p.hour%24)*60+(+p.minute)}}
/* Mon–Sat 08:00–22:00, Sun 11:00–22:00 */
function state(){var a=athens(),sun=a.day==='Sun',open=sun?660:480,close=1320;
  if(a.min>=open&&a.min<close)return [true,'Open now · until 22:00'];
  if(a.min<open)return [false,sun?'Closed · opens 11:00':'Closed · opens 08:00'];
  return [false,a.day==='Sat'?'Closed · opens Sun 11:00':'Closed · opens 08:00']}
function paint(){var s=state();el.classList.toggle('is-open',s[0]);if(txt.textContent!==s[1])txt.textContent=s[1]}
function vis(e){if(!e)return false;var cs=getComputedStyle(e);if(cs.display==='none'||cs.visibility==='hidden'||+cs.opacity===0)return false;var r=e.getBoundingClientRect();return r.width>0&&r.height>0&&r.bottom>0&&r.top<innerHeight}
var bT=0,bV=false;function blocked(){var b=D.body;if(b.classList.contains('teo-menu-open')||b.classList.contains('teo-news-open'))return true;var now=Date.now();if(now-bT<500)return bV;bT=now;return bV=blocked2()}
function blocked2(){var b=D.body;
  if(D.querySelector('.t-popup_show'))return true;
  return [].some.call(D.querySelectorAll('.t657,[class*="cookie" i]'),function(e){return !el.contains(e)&&vis(e)})}
function upd(){if(!el)return;var on=innerWidth<640&&pageYOffset>innerHeight*.8&&!footIn&&!blocked();
  if(el.classList.contains('is-on')!==on){el.classList.toggle('is-on',on);el.setAttribute('aria-hidden',on?'false':'true');el.querySelector('a').tabIndex=on?0:-1}}
function build(){if(el)return;el=D.createElement('div');el.className='teo-open';el.setAttribute('aria-hidden','true');
  el.innerHTML='<span class="teo-open__dot" aria-hidden="true"></span><span class="teo-open__txt"></span><a class="teo-open__btn" href="'+MAPS+'" target="_blank" rel="noopener" tabindex="-1">Directions</a>';
  D.body.appendChild(el);txt=el.querySelector('.teo-open__txt');paint();setInterval(paint,60000);
  var f=D.querySelector('.tn-elem[data-elem-id="'+FOOT+'"]'),rec=f&&f.closest('.r');
  if(rec&&'IntersectionObserver' in window)new IntersectionObserver(function(en){footIn=en[0].isIntersecting;upd()},{threshold:0}).observe(rec);
  new MutationObserver(upd).observe(D.body,{attributes:true,attributeFilter:['class']});
  var raf=0;function sch(){if(raf||innerWidth>=640)return;raf=requestAnimationFrame(function(){raf=0;upd()})}addEventListener('scroll',sch,{passive:true});addEventListener('resize',upd,{passive:true});setInterval(upd,1000);upd()}
if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',build);else build();
})();
}catch(e){console.error("TEO common v1.0",e)}
/* RU: TEO page sheet v1.0 · все страницы, только телефон до 639 px: нажатие на ссылку на другую страницу сайта поднимает снизу оранжевый лист #d65323 во весь экран за 0,3 с, новая страница открывается через 0,3 с (задержка не больше 350 мс). Без листа: Wolt, карты, почта и телефон, внешние сайты, ссылки в новой вкладке, якоря на той же странице, #menu и окна, клики с Ctrl/Cmd/Shift, ссылки, которые уже обрабатывает другой код (галерея, полка, билеты), и пока открыта подписка или меню кафе. При «уменьшении движения» листа нет. Возврат кнопкой «Назад» сразу убирает лист; если переход не случился за 4 с, лист тоже убирается. Удалить блок — обычная навигация.
     EN: TEO page sheet v1.0 · every page, phones up to 639 px only: tapping a link to another page of the site slides a full-screen orange sheet #d65323 up from the bottom in 0.3 s, and the new page opens after 0.3 s (delay never above 350 ms). No sheet for: Wolt, maps, mail and phone links, external sites, links opening a new tab, same-page anchors, #menu and popups, Ctrl/Cmd/Shift clicks, links another code already handles (gallery, shelf, tickets), and while the newsletter or café menu is open. Reduced motion: no sheet. Coming back with Back removes the sheet at once; if the navigation has not happened within 4 s the sheet is removed too. Delete this block for plain navigation. */
__teoCss("\n#teo-sheet{position:fixed;left:0;right:0;top:0;height:100vh;height:100lvh;z-index:2147483600;background:#d65323;translate:0 100%;pointer-events:none;visibility:hidden}\n#teo-sheet.on{visibility:visible;pointer-events:auto;translate:0 0;transition:translate .3s cubic-bezier(.65,0,.35,1)}\n@media (min-width:640px){#teo-sheet{display:none!important}}\n@media (prefers-reduced-motion:reduce){#teo-sheet{display:none!important}}\n");
try{(function(){
if(window.__teoSheet)return;window.__teoSheet=1;
var D=document,sheet=null,timer=0,safety=0,MS=300;
var SKIP=/wolt\.com|maps\.app\.goo\.gl|goo\.gl\/maps|google\.[a-z.]+\/maps|maps\.google|maps\.apple|^mailto:|^tel:|^sms:|^javascript:/i;
function reduced(){return window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches}
function busy(){var b=D.body.classList;return b.contains('teo-news-open')||b.contains('teo-cafe-open')||!!D.querySelector('.t-popup_show')}
function make(){if(sheet)return sheet;sheet=D.createElement('div');sheet.id='teo-sheet';sheet.setAttribute('aria-hidden','true');D.body.appendChild(sheet);sheet.getBoundingClientRect();return sheet}
function reset(){clearTimeout(timer);clearTimeout(safety);if(sheet){sheet.classList.remove('on');sheet.style.transition='none';sheet.getBoundingClientRect();sheet.style.transition=''}}
D.addEventListener('click',function(e){
  if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  if(window.innerWidth>=640||reduced()||busy())return;
  var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;
  var raw=a.getAttribute('href')||'';if(!raw||raw.charAt(0)==='#'||SKIP.test(raw)||SKIP.test(a.href))return;
  if(a.target&&a.target!=='_self'||a.hasAttribute('download'))return;
  var u;try{u=new URL(a.href,location.href)}catch(x){return}
  if(u.origin!==location.origin||!/^https?:$/.test(u.protocol))return;
  if(u.pathname===location.pathname&&u.search===location.search)return;/* same page, only an anchor */
  e.preventDefault();var href=u.href;
  make();sheet.classList.add('on');
  timer=setTimeout(function(){location.href=href},MS);
  safety=setTimeout(reset,4000);/* the navigation did not happen */
},false);
window.addEventListener('pageshow',function(e){if(e.persisted)reset()});/* Back / Forward from the cache */
})();
}catch(e){console.error("TEO common v1.0",e)}
/* RU: TEO phone polish v1.2 — телефон. До 639 px: кнопка меню только иконкой 44×44, ссылки политик в подвале 16 px. Просмотр фото «Come / Find us»: до 767 px крестик — такая же круглая кнопка, как стрелки; на сенсорных экранах и до 767 px касание самого фото закрывает просмотр (листание — свайпом или стрелками); после касания или клика крестик и стрелки не показывают кольцо фокуса (оно остаётся для клавиатуры); лента фото не показывает синюю рамку после закрытия.
     EN: TEO phone polish v1.2 — phones. Up to 639 px: icon-only 44×44 menu button, 16 px footer policy links. "Come / Find us" photo viewer: up to 767 px Close is the same round button as the arrows; on touch screens and up to 767 px a tap on the photo itself closes the viewer (swipe or the arrows change photos); after a tap or click Close and the arrows show no focus ring (it stays for the keyboard); the photo strip shows no blue outline after the viewer closes. */
__teoCss("\n@media (max-width:639px){\nhtml body #teo-mc{gap:0!important;width:44px!important;min-width:44px!important;padding:0!important;justify-content:center!important;right:calc(var(--pr) - 3px)!important}\nhtml body #teo-mc .mc-lb{display:none!important}\nhtml body #allrecords .teo-fr__legal li,html body #allrecords .teo-fr__legal a,html body #allrecords .teo-fr__legal span,html body #allrecords .teo-fr__list li,html body #allrecords .teo-fr__list a{font-size:16px!important;line-height:22px!important}\nhtml body #allrecords .tn-elem[data-elem-id=\"1794500900000000029\"] .tn-atom,html body #allrecords .tn-elem[data-elem-id=\"1794500900000000030\"] .tn-atom,html body #allrecords .tn-elem[data-elem-id=\"1794500900000000031\"] .tn-atom,html body #allrecords .tn-elem[data-elem-id=\"1794500900000000032\"] .tn-atom{font-size:16px!important;line-height:22px!important}\n}\n@media (max-width:767px){\n#teo-visit-lightbox .tv-close{box-sizing:content-box!important;width:52px!important;height:52px!important;padding:0!important;justify-content:center!important;top:6px!important;right:6px!important;background:rgba(15,15,15,.35)!important;border:1px solid rgba(254,252,246,.5)!important}\n#teo-visit-lightbox .tv-close svg{width:24px!important;height:22px!important}\n}\n#rec5763524503 .tv-viewport{outline:none!important;-webkit-tap-highlight-color:transparent}\nhtml.teo-ptr #teo-visit-lightbox .tv-close:focus-visible,html.teo-ptr #teo-visit-lightbox .tv-nav:focus-visible{outline:none!important}\nhtml.teo-ptr #teo-visit-lightbox .tv-close:focus-visible{color:#fefcf6!important}\nhtml.teo-ptr #teo-visit-lightbox .tv-close:focus-visible svg{transform:none!important}\n@media (hover:none){#teo-visit-lightbox .tv-close:hover{color:#fefcf6!important}#teo-visit-lightbox .tv-close:hover svg{transform:none!important}}\n");
try{(function(){
if(window.__teoPtr)return;window.__teoPtr=1;
var H=document.documentElement;
addEventListener('pointerdown',function(){H.classList.add('teo-ptr')},true);
addEventListener('keydown',function(e){var k=e.key||'';if(k==='Tab'||k.indexOf('Arrow')===0)H.classList.remove('teo-ptr')},true);
document.addEventListener('click',function(e){
  var im=e.target&&e.target.closest?e.target.closest('#teo-visit-lightbox .tv-large'):null;if(!im)return;
  if(!(innerWidth<768||(window.matchMedia&&matchMedia('(hover: none)').matches)))return;
  var c=document.querySelector('#teo-visit-lightbox .tv-close');if(c)c.click();
});
})();
}catch(e){console.error("TEO common v1.0",e)}
})();
