/* Fit to screen (laptops, desktops and tablets held sideways: 1001px wide and up).
   Each section below the hero is sized so the whole of it fits on one screen under the navigation: when a section is
   taller than that, its content column (the section's .wrap) is scaled down with CSS zoom. Zoom changes the layout
   itself, not just the picture, so the page gets shorter with it and nothing overlaps. It never goes below MIN, so
   the text stays readable; a section that still does not fit at MIN keeps that size and scrolls as before.
   - Sections are fitted as they are laid out (sg-landing.js renders them one by one: the .cv-on class), and all of
     them again when the window changes size or the web fonts arrive.
   - Each fitted section carries data-fit="<zoom>", so scripts that turn screen positions into CSS lengths inside it
     (the plane in How it works, the card spotlights) can divide by it: see tcZoomOf() below.
   - Short windows (760px tall or less, e.g. a 1366x768 laptop once the browser's bars are counted): the navigation
     bar and its progress line slide away while the page scrolls down and come back as soon as it scrolls up, a nav
     link gets keyboard focus, or the page is back near the top (html.tc-autonav, html.nav-away). Sections then fit
     the whole window, and in-page links land 12px from the top (tcNavOffset(), used by sg-landing.js).
   - Phones and tablets (1000px wide and down) are fitted the same way, so each section fits the screen there too:
     the bar slides away while the page scrolls down (as on short windows), a phone's bottom bar is kept clear, and
     the zoom never goes below MIN_SMALL. The enquiry form is not scaled below 1001px: its fields must keep their
     16px text, or phones zoom the page in when one is tapped.
   Sizes and spacing for these screens are in sg-sections.css ("One section, one screen", "Phones: one section, one
   screen" and the blocks after them). */
(function(){
  'use strict';
  var root=document.documentElement;
  var nav=document.getElementById('nav');
  /* the zoom an element is drawn at (1 outside a fitted section); used by sg-landing.js */
  window.tcZoomOf=function(el){var s=el&&el.closest?el.closest('[data-fit]'):null;return s?(parseFloat(s.getAttribute('data-fit'))||1):1;};
  if(!window.matchMedia)return;

  /* ---- the navigation bar on short windows ---- */
  var shortMq=matchMedia('(min-width: 1001px) and (max-height: 760px), (max-width: 1000px)');
  /* lastY starts at 0: reading the scroll position here would force a layout while the page is still loading */
  var away=false,lastY=0,lockUntil=0;
  function auto(){return root.classList.contains('tc-autonav');}
  function setAway(v){if(v===away)return;away=v;root.classList.toggle('nav-away',v);}
  function navBusy(){return !!nav&&(nav.classList.contains('open')||nav.contains(document.activeElement));}
  function onScroll(){
    if(!auto())return;
    var y=window.scrollY||0,dy=y-lastY;
    if(y<120){setAway(false);lastY=y;return;}
    if(Date.now()<lockUntil){setAway(true);lastY=y;return;}
    if(dy>6){if(!navBusy())setAway(true);lastY=y;}
    else if(dy<-6){setAway(false);lastY=y;}
  }
  function syncAuto(){root.classList.toggle('tc-autonav',shortMq.matches);if(!shortMq.matches)setAway(false);}
  syncAuto();
  if(shortMq.addEventListener)shortMq.addEventListener('change',syncAuto);
  window.addEventListener('scroll',onScroll,{passive:true});
  if(nav)nav.addEventListener('focusin',function(){setAway(false);});
  /* where an in-page link lands: under the navigation bar, or 12px from the top while the bar steps aside; a jump
     keeps the bar out of the way until it has landed */
  window.tcNavOffset=function(){
    if(auto()){lockUntil=Date.now()+2000;setAway(true);return 12;}
    return (nav?nav.getBoundingClientRect().bottom:80)+12;
  };

  /* ---- sections that fit the screen ---- */
  if(!window.CSS||!CSS.supports||!CSS.supports('zoom','0.9'))return;
  var mq=matchMedia('all'),wide=matchMedia('(min-width: 1001px)'),phone=matchMedia('(max-width: 640px)'),MIN_WIDE=0.78,MIN_SMALL=0.8,MIN=MIN_WIDE;
  var mbar=document.getElementById('mBar');
  var secs=[].slice.call(document.querySelectorAll('main > section:not(#home)'));
  /* the screen height a section has: under the navigation bar, with the same 12px margin in-page links land on
     (the whole window, less 12px above and below, while the bar steps aside on a short window) */
  function room(){
    /* a phone's bottom bar covers the foot of the screen once the page is past the first screen */
    if(phone.matches&&mbar)return window.innerHeight-(mbar.offsetHeight||76)-24;
    if(auto())return window.innerHeight-24;
    var b=nav?nav.getBoundingClientRect().bottom:80;b=Math.max(56,Math.min(b,120));return window.innerHeight-b-12;
  }
  function wrapOf(s){for(var i=0;i<s.children.length;i++){if(s.children[i].classList.contains('wrap'))return s.children[i];}return null;}
  function setZ(s,w,z){if(z>=0.999){w.style.zoom='';s.removeAttribute('data-fit');}else{w.style.zoom=z.toFixed(3);s.setAttribute('data-fit',z.toFixed(3));}}
  function fit(s){
    var w=wrapOf(s);if(!w)return;
    if(!mq.matches||!s.classList.contains('cv-on')||!s.getClientRects().length||(!wide.matches&&s.id==='enquire')){setZ(s,w,1);return;}
    MIN=wide.matches?MIN_WIDE:MIN_SMALL;
    var cs=getComputedStyle(s),pad=(parseFloat(cs.paddingTop)||0)+(parseFloat(cs.paddingBottom)||0),r=room();
    /* every measurement is a layout of the whole section, and this often runs while the page is scrolling, so it
       takes as few as it can: the height at the current zoom gives the height at full size (content scales with the
       zoom), the first guess is checked once, and at most one pass each way corrects it. A section that fits at full
       size costs the one layout it needs anyway. */
    var cur=parseFloat(s.getAttribute('data-fit'))||1,h=s.offsetHeight,full=pad+(h-pad)/cur;
    if(full<=r){if(cur<1){setZ(s,w,1);if(s.offsetHeight>r)setZ(s,w,cur);}return;}
    var z=Math.max(MIN,Math.min(1,(r-pad)/Math.max(1,full-pad)));
    if(Math.abs(z-cur)<0.004&&h<=r)return;
    setZ(s,w,z);h=s.offsetHeight;
    if(h>r){if(z>MIN){z=Math.max(MIN,z*(r-pad)/Math.max(1,h-pad)-0.005);setZ(s,w,z);}return;}
    /* a narrower screen than the content column lets the zoomed text re-wrap into fewer lines, so the guess can be
       a little small: one step up when the gap is worth it */
    var next=Math.min(1,z*(r-pad)/Math.max(1,h-pad)-0.004);
    if(next-z>=0.012){setZ(s,w,next);if(s.offsetHeight>r)setZ(s,w,z);}
  }
  function fitRec(s){fit(s);s.__fitH=s.offsetHeight;}
  /* every section again (load, web fonts, resize): one section per task, the ones on screen first, so a refit never
     holds the page for all of them at once (each fit is a layout of its section, two or three when it rescales) */
  var fq=[],fT=0;
  function fitAll(){syncAuto();root.classList.toggle('tc-fit',mq.matches);
    var on=secs.filter(function(s){return !s.classList.contains('offscreen');});
    fq=on.concat(secs.filter(function(s){return on.indexOf(s)<0;}));if(!fT)fT=setTimeout(fitNext,0);}
  function fitNext(){fT=0;var t0=performance.now();while(fq.length){fitRec(fq.shift());if(performance.now()-t0>8)break;}
    if(fq.length)fT=setTimeout(fitNext,0);}
  root.classList.toggle('tc-fit',mq.matches);
  if(wide.addEventListener)wide.addEventListener('change',fitAll);
  /* fit each section when it is laid out */
  if(window.MutationObserver){var mo=new MutationObserver(function(list){list.forEach(function(m){var s=m.target;if(s.classList.contains('cv-on')&&!s.__fitted){s.__fitted=true;fitRec(s);}});});
    secs.forEach(function(s){mo.observe(s,{attributes:true,attributeFilter:['class']});if(s.classList.contains('cv-on')){s.__fitted=true;fitRec(s);}});}
  /* and again when a fitted section's content changes size after it was fitted (the enquiry form's custom
     dropdowns and boarding pass finish building after the section is first laid out, so the first measurement
     could be too short). Only a real change counts: the size the fit itself left is remembered, so its own zoom
     never triggers another pass. */
  if(window.ResizeObserver){var ro=new ResizeObserver(function(es){es.forEach(function(e){var s=e.target.parentNode;
      if(!s||!s.__fitted||!mq.matches)return;var h=s.offsetHeight;if(Math.abs(h-(s.__fitH||0))>2)fitRec(s);});});
    secs.forEach(function(s){var w=wrapOf(s);if(w)ro.observe(w);});}
  /* sg-landing.js renders the sections (.cv-on) one by one in idle moments, which never come while the page is
     scrolling: a visitor who scrolled straight down could reach a section before it was rendered and fitted, see it
     too tall, and watch it shrink a second later. So a section is also rendered as it comes within half a screen
     of the window, and is fitted (above) before it arrives. The browser renders it there anyway. */
  if(window.IntersectionObserver){var near=new IntersectionObserver(function(es){es.forEach(function(e){
      if(!e.isIntersecting||!mq.matches)return;near.unobserve(e.target);if(!e.target.classList.contains('cv-on'))e.target.classList.add('cv-on');});},{rootMargin:'50% 0px'});
    secs.forEach(function(s){near.observe(s);});}
  var t=0;function later(){clearTimeout(t);t=setTimeout(fitAll,150);}
  window.addEventListener('resize',later,{passive:true});
  if(mq.addEventListener){mq.addEventListener('change',fitAll);shortMq.addEventListener('change',fitAll);}
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(later);
  window.addEventListener('load',later,{once:true});
})();
