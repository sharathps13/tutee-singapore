window.__ORIGINS={"IN": {"name": "India", "dial": "+91"}, "MAA": {"name": "Chennai", "dial": "+91"}, "BLR": {"name": "Bengaluru", "dial": "+91"}, "HYD": {"name": "Hyderabad", "dial": "+91"}, "BOM": {"name": "Mumbai", "dial": "+91"}, "DEL": {"name": "New Delhi", "dial": "+91"}, "COK": {"name": "Kochi", "dial": "+91"}, "CCU": {"name": "Kolkata", "dial": "+91"}, "PNQ": {"name": "Pune", "dial": "+91"}, "AMD": {"name": "Ahmedabad", "dial": "+91"}, "CJB": {"name": "Coimbatore", "dial": "+91"}, "TRV": {"name": "Thiruvananthapuram", "dial": "+91"}, "DXB": {"name": "Dubai", "dial": "+971"}, "AUH": {"name": "Abu Dhabi", "dial": "+971"}, "SHJ": {"name": "Sharjah", "dial": "+971"}, "DOH": {"name": "Doha", "dial": "+974"}, "MCT": {"name": "Muscat", "dial": "+968"}, "RUH": {"name": "Riyadh", "dial": "+966"}, "JED": {"name": "Jeddah", "dial": "+966"}, "KWI": {"name": "Kuwait City", "dial": "+965"}, "BAH": {"name": "Bahrain", "dial": "+973"}, "CMB": {"name": "Colombo", "dial": "+94"}, "KTM": {"name": "Kathmandu", "dial": "+977"}, "DAC": {"name": "Dhaka", "dial": "+880"}, "MLE": {"name": "Mal\u00e9", "dial": "+960"}, "KUL": {"name": "Kuala Lumpur", "dial": "+60"}, "CGK": {"name": "Jakarta", "dial": "+62"}, "MNL": {"name": "Manila", "dial": "+63"}, "SGN": {"name": "Ho Chi Minh City", "dial": "+84"}, "LHR": {"name": "London", "dial": "+44"}, "NBO": {"name": "Nairobi", "dial": "+254"}, "LOS": {"name": "Lagos", "dial": "+234"}, "ANY": {"name": "Elsewhere", "dial": null}};
(function(){
  var $=function(s,r){return (r||document).querySelector(s);},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s));};
  var doc=document.documentElement;
  /* below-the-fold photos are fetched once the page has loaded AND its first frame is on screen (or after 3s): on a
     fast connection the load event can come before the first paint, and a photo started then would share the
     connection with the hero photo and be counted in the first paint's critical path */
  function afterPaint(fn){var done=false;function go(){if(!done){done=true;fn();}}
    function wait(){var sup=window.PerformanceObserver&&PerformanceObserver.supportedEntryTypes;
      if(sup&&sup.indexOf('paint')>=0){try{new PerformanceObserver(function(l,o){o.disconnect();setTimeout(go,0);}).observe({type:'paint',buffered:true});return;}catch(e){}}
      requestAnimationFrame(function(){setTimeout(go,0);});}
    if(document.readyState==='complete')wait();else window.addEventListener('load',wait,{once:true});
    setTimeout(go,3000);}
  /* the Why Singapore skyline (sg-landing.css: html.bg-on .why-bg, 140 KB) is one of them: the section is just below
     the first screen, so the browser would otherwise start it in the same moment as the hero photo */
  afterPaint(function(){doc.classList.add('bg-on');});
  function escH(t){return String(t==null?'':t).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
  /* analytics events go through tcTrack() from assets/js/analytics.js (GA4 behind consent, off until its GA_ID is set),
     which also records WhatsApp and phone taps and form_start by itself. Never any personal data */
  function track(ev,p){try{if(window.tcTrack)window.tcTrack(ev,p);else(window.dataLayer=window.dataLayer||[]).push(Object.assign({event:ev},p));}catch(e){}}
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine=window.matchMedia&&matchMedia('(hover: hover) and (pointer: fine)').matches;
  var hasIO='IntersectionObserver' in window;
  /* work queue: non-urgent setup runs one small job per idle slot, so first paint and early scrolling never wait on it */
  var Q=[],qOn=false,ric=window.requestIdleCallback||function(f){return setTimeout(function(){f({timeRemaining:function(){return 8;},didTimeout:true});},60);};
  var lastScroll=0,heroEl=null,scT=0;window.addEventListener('scroll',function(){lastScroll=window.__lastScroll=performance.now();
    /* hero loops hold still while the page is moving, so scrolling only composites, never repaints */
    if(heroEl){if(!scT)heroEl.classList.add('scrolling');clearTimeout(scT);scT=setTimeout(function(){scT=0;heroEl.classList.remove('scrolling');},200);}},{passive:true});
  function pump(dl){
    /* never run queued work while the user is actively scrolling: wait for a quiet moment */
    if(performance.now()-lastScroll<220){setTimeout(function(){ric(pump,{timeout:1500});},240);return;}
    var t0=performance.now();
    while(Q.length&&(dl.timeRemaining()>3||(dl.didTimeout&&performance.now()-t0<6))&&performance.now()-t0<10){try{Q.shift()();}catch(e){if(window.console)console.error(e);}}
    if(Q.length)ric(pump,{timeout:1500});else qOn=false;}
  function later(fn){Q.push(fn);if(!qOn){qOn=true;ric(pump,{timeout:1500});}}
  /* lite mode for low-power devices: same page, fewer continuous effects */
  var nav_=navigator,conn=nav_.connection||{};
  if(conn.saveData||(nav_.deviceMemory&&nav_.deviceMemory<=2))doc.classList.add('lite');
  function goLite(){if(doc.classList.contains('lite'))return;doc.classList.add('lite');
    doc.classList.remove('anim');[].forEach.call(document.querySelectorAll('main > section, footer'),function(x){x.classList.add('sec-in','sec-done');});}

  /* ---------- light / dark mode: set only by this toggle, never by the system theme ---------- */
  var tt=$('#themeToggle');
  function applyMode(m){if(window.__heroLoad)window.__heroLoad(m);doc.setAttribute('data-mode',m);tt.setAttribute('aria-pressed',m==='dark'?'true':'false');tt.setAttribute('aria-label',m==='dark'?'Switch to light mode':'Switch to dark mode');try{localStorage.setItem('tc-mode',m);}catch(e){}}
  applyMode(doc.getAttribute('data-mode')==='dark'?'dark':'light');
  /* a theme switch would otherwise start every colour transition on the page at once (about 450 of them: buttons,
     borders, cards), each restyling and repainting its element on every frame under the reveal. The reveal (or the
     instant switch) is the whole effect, so those jump straight to their end */
  var COLOR_T=/color|background|border|shadow|fill|stroke/;
  function settleColours(){if(!document.getAnimations)return;var an=document.getAnimations();
    for(var i=0;i<an.length;i++){var a=an[i];if(a.transitionProperty&&COLOR_T.test(a.transitionProperty))try{a.finish();}catch(e){}}}
  tt.addEventListener('click',function(){
    var next=doc.getAttribute('data-mode')==='dark'?'light':'dark';
    if(reduce){applyMode(next);settleColours();return;}
    if(document.startViewTransition&&!doc.classList.contains('lite')){
      var r=tt.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,rad=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));
      var t=document.startViewTransition(function(){applyMode(next);settleColours();});
      t.ready.then(function(){doc.animate({clipPath:['circle(0px at '+x+'px '+y+'px)','circle('+rad+'px at '+x+'px '+y+'px)']},{duration:420,easing:'cubic-bezier(.16,1,.3,1)',pseudoElement:'::view-transition-new(root)'});}).catch(function(){});
    }else if(doc.classList.contains('lite')){applyMode(next);settleColours();/* slow devices: switch at once; fading every colour on the page repaints it all for every frame */
    }else{doc.classList.add('theme-fade');applyMode(next);setTimeout(function(){doc.classList.remove('theme-fade');},400);}
  });

  /* ---------- nav menu ---------- */
  var nav=$('#nav'),menuBtn=$('#menuBtn');
  menuBtn.addEventListener('click',function(){var o=nav.classList.toggle('open');menuBtn.setAttribute('aria-expanded',o?'true':'false');});
  $$('#navLinks a').forEach(function(a){a.addEventListener('click',function(){nav.classList.remove('open');menuBtn.setAttribute('aria-expanded','false');});});

  /* ---------- in-page links: land exactly on the section even while far sections are still unrendered ---------- */
  function jumpTo(t,focusForm,instant){
    /* render every section first so nothing above the target can change height mid-scroll */
    $$('main > section, footer').forEach(function(sec){sec.classList.add('cv-on');});
    /* under the navigation bar; on a short window the bar steps aside and the link lands 12px from the top (sg-fit.js) */
    var off=window.tcNavOffset?window.tcNavOffset():((nav?nav.getBoundingClientRect().bottom:80)+12);
    /* layout position (ignores entrance-animation transforms, which would otherwise shift the landing spot) */
    function docTop(el){var y=0;while(el){y+=el.offsetTop;el=el.offsetParent;}return y;}
    function target(){return Math.max(0,docTop(t)-off);}
    window.scrollTo({top:target(),behavior:(reduce||instant)?'auto':'smooth'});
    var last=-1,still=0,tries=0;
    (function check(){tries++;var y=window.scrollY;if(Math.abs(y-last)<1)still++;else still=0;last=y;
      if(still>=3||tries>120){var d=target()-window.scrollY;if(Math.abs(d)>2)window.scrollTo({top:target(),behavior:'auto'});
        if(focusForm){var f=document.getElementById('f-name');if(f)try{f.focus({preventScroll:true});}catch(err){}}return;}
      requestAnimationFrame(check);})();
  }
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[href^="#"]');if(!a)return;var id=a.getAttribute('href').slice(1);if(!id)return;
    var t=document.getElementById(id);if(!t)return;e.preventDefault();
    var enq=t.id==='enquire';
    /* the free-consultation buttons land on the ticket itself; on one-column layouts the ticket sits below the heading */
    if(enq&&window.matchMedia('(max-width: 980px)').matches){var tk=document.getElementById('ticket');if(tk)t=tk;}
    jumpTo(t,enq);
    if(history.replaceState)history.replaceState(null,'','#'+id);
  });
  /* arriving with a section in the address (the institutions page's "Back to Study in Singapore", its "Free
     consultation" links, a shared link): the browser's own jump lands short, because the sections above are not
     rendered yet; so render them and land exactly on the section, again once fonts and images are in */
  /* a refresh always starts at the top of the page, wherever the visitor was (links that name a section still land on it) */
  var nav0=performance.getEntriesByType&&performance.getEntriesByType('navigation')[0];
  if(nav0&&nav0.type==='reload'){if('scrollRestoration' in history)history.scrollRestoration='manual';
    if(location.hash&&history.replaceState)history.replaceState(null,'',location.pathname+location.search);
    window.scrollTo(0,0);addEventListener('load',function(){window.scrollTo(0,0);},{once:true});}
  (function(){var id=decodeURIComponent(location.hash.slice(1));if(!id)return;var t=document.getElementById(id);if(!t||t.id==='home')return;
    if('scrollRestoration' in history)history.scrollRestoration='manual';
    if(t.id==='enquire'&&window.matchMedia('(max-width: 980px)').matches){var tk=document.getElementById('ticket');if(tk)t=tk;}
    var go=function(){jumpTo(t,false,true);};go();
    if(document.fonts&&document.fonts.ready)document.fonts.ready.then(go);
    if(document.readyState!=='complete')addEventListener('load',function(){setTimeout(go,60);},{once:true});})();

  /* ---------- floating CTA (desktop) and action bar (mobile): shown after the hero ---------- */
  var fc=$('#floatDock'),mb=$('#mBar'),heroVis=true,enqVis=false,dockOn=false,dockFns=[];
  function upd(){dockOn=!heroVis&&!enqVis;fc.classList.toggle('show',dockOn);mb.classList.toggle('show',dockOn);dockFns.forEach(function(f){f();});}
  if(hasIO){
    new IntersectionObserver(function(e){heroVis=e[0].isIntersecting;upd();},{threshold:.15}).observe($('#home'));
    new IntersectionObserver(function(e){enqVis=e[0].isIntersecting;upd();},{threshold:.1}).observe($('#enquire'));
  }

  /* ---------- stories rail arrows ---------- */
  $$('.rail-ctrl').forEach(function(c){var rail=document.getElementById(c.dataset.rail);
    c.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var card=rail.firstElementChild;
      rail.scrollBy({left:(card?card.getBoundingClientRect().width+16:300)*Number(b.dataset.dir),behavior:'smooth'});});});

  later(function(){
  /* ---------- services: tabs drive a photo panel ---------- */
  /* the nine services are written in the page (one .sp-content each, all but one hidden), so they read without the script */
  var panel=$('#svcPanel'),SVC=$$('.sp-content',panel),dots=$('#spDots'),tabs=$$('.svc-tab');
  var layers=$$('.sp-layer'),front=0,cur=-1,TONES=['teal','gold','teal','maroon','teal','gold','teal','maroon','gold'];
  dots.innerHTML=SVC.map(function(_,i){return '<i'+(i===0?' class="on"':'')+'></i>';}).join('');
  function showSvc(i,focus){
    if(i===cur)return;var first=cur<0;cur=i;
    tabs.forEach(function(t,j){t.setAttribute('aria-selected',j===i?'true':'false');t.tabIndex=j===i?0:-1;});
    var s=SVC[i];if(!s)return;
    /* crossfade to this service's photo, once it is decoded (so the fade never waits on a decode mid-frame) */
    /* the first photo is set while its section is still unrendered, far below the first screen: it needs no
       crossfade, so no forced reflow (which would style that section and fetch the photo during the first paint);
       it is fetched just after the first paint instead (preload(0) below) */
    var swap=function(){if(cur!==i)return;var next=layers[first?0:1-front];next.className='sp-layer svc-bg-'+i;if(!first)void next.offsetWidth;next.classList.add('on');
      if(!first)layers[front].classList.remove('on');front=first?0:1-front;};
    if(first)swap();else{var done=false,go=function(){if(!done){done=true;swap();}};preload(i).then(go,go);setTimeout(go,250);}
    panel.setAttribute('data-tone',TONES[i]);
    SVC.forEach(function(p,j){p.hidden=j!==i;});
    if(!first){s.classList.remove('swap');void s.offsetWidth;s.classList.add('swap');}
    panel.setAttribute('aria-labelledby',tabs[i].id);
    $$('i',dots).forEach(function(d,j){d.classList.toggle('on',j===i);});
    if(focus)tabs[i].focus();
  }
  showSvc(0);
  var pre={};function preload(i){if(pre[i])return pre[i];var im=new Image();im.src='assets/img/services/sg-service-'+(i+1)+'.webp';
    pre[i]=im.decode?im.decode().catch(function(){}):Promise.resolve();return pre[i];}
  afterPaint(function(){preload(0);});
  /* load a service's photo as soon as it is hovered, focused or touched, ahead of the click */
  tabs.forEach(function(t,i){t.addEventListener('pointerenter',function(){preload(i);});t.addEventListener('pointerdown',function(){preload(i);});t.addEventListener('focus',function(){preload(i);});});
  $('#spNext').addEventListener('pointerenter',function(){preload((cur+1)%SVC.length);});
  tabs.forEach(function(t,i){
    t.addEventListener('click',function(){showSvc(i);});
    t.addEventListener('keydown',function(e){var k=e.key,n=null;
      if(k==='ArrowDown'||k==='ArrowRight')n=(i+1)%tabs.length;if(k==='ArrowUp'||k==='ArrowLeft')n=(i-1+tabs.length)%tabs.length;
      if(k==='Home')n=0;if(k==='End')n=tabs.length-1;if(n!==null){e.preventDefault();showSvc(n,true);}});
  });
  $('#spPrev').addEventListener('click',function(){showSvc((cur-1+SVC.length)%SVC.length);});
  $('#spNext').addEventListener('click',function(){showSvc((cur+1)%SVC.length);});
  panel.setAttribute('aria-labelledby',tabs[0]?tabs[0].id:'');

  });
  later(function(){
  /* ---------- FAQ filter ---------- */
  $$('.faq-filters button').forEach(function(b){b.addEventListener('click',function(){
    var c=b.dataset.cat,k=0;$$('.faq-filters button').forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false');});
    /* a topic shows every one of its questions (the short list counts questions in page order, so it would hide some);
       "All" goes back to the short list unless "Show all" was used */
    var fl=$('#faqList'),fm=$('#faqMore');if(fl){var open=c!=='all'||fl.dataset.expanded==='1';fl.classList.toggle('all',open);if(fm)fm.parentNode.hidden=open;}
    $$('.faq-item').forEach(function(d){var on=(c==='all'||d.dataset.cat===c);d.hidden=!on;d.classList.remove('shown');if(on){d.style.setProperty('--i',String(k++));void d.offsetWidth;d.classList.add('shown');}});});});

  });
  later(function(){
  /* ---------- consultation pass: origin from the device time zone (no network call) ---------- */
  var ORIG=window.__ORIGINS||{};
  var TZ={'Asia/Kolkata':'IN','Asia/Calcutta':'IN','Asia/Dubai':'DXB','Asia/Muscat':'MCT','Asia/Qatar':'DOH','Asia/Riyadh':'RUH','Asia/Kuwait':'KWI','Asia/Bahrain':'BAH',
    'Asia/Colombo':'CMB','Asia/Kathmandu':'KTM','Asia/Katmandu':'KTM','Asia/Dhaka':'DAC','Asia/Dacca':'DAC','Indian/Maldives':'MLE','Asia/Kuala_Lumpur':'KUL','Asia/Jakarta':'CGK',
    'Asia/Manila':'MNL','Asia/Ho_Chi_Minh':'SGN','Asia/Saigon':'SGN','Europe/London':'LHR','Africa/Nairobi':'NBO','Africa/Lagos':'LOS'};
  var FALLBACK='IN'; /* main advertising market; set to 'DXB' for Gulf campaigns */
  var tz='';try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone||'';}catch(e){}
  var oSel=$('#f-origin'),cc=$('#f-cc'),phone=$('#f-phone');
  function setOrigin(k,fromUser){
    var o=ORIG[k]||ORIG[FALLBACK];oSel.value=ORIG[k]?k:FALLBACK;
    var key=ORIG[k]?k:FALLBACK,code=key==='IN'?'IND':(key==='ANY'?'ANY':key);
    var nm=$('#fromName');nm.textContent=o.name;$('#f-origin-h').value=o.name;$('#fromCode').textContent=code;drawBarcode();
    if(fromUser&&!reduce){nm.animate&&nm.animate([{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:350,easing:'cubic-bezier(.16,1,.3,1)'});}
    if(o.dial&&(!fromUser||!phone.value)){for(var i=0;i<cc.options.length;i++){if(cc.options[i].value===o.dial){cc.selectedIndex=i;break;}}}
    /* "Where do you live?": a device on Dubai time starts on "UAE - Dubai" (the visitor can change it) */
    if(!fromUser&&key==='DXB'&&tz==='Asia/Dubai'&&stSel&&!stSel.value)stSel.value='UAE - Dubai';
    uaeFirst();
  }
  /* with a +971 number and no choice yet, the "Where do you live?" list opens on the United Arab Emirates group (sg-select.js) */
  var stSel=$('#f-state');
  function uaeFirst(){if(!stSel)return;if(cc.value==='+971')stSel.setAttribute('data-dd-start','United Arab Emirates');else stSel.removeAttribute('data-dd-start');}
  cc.addEventListener('change',uaeFirst);
  /* live pass details, barcode and notch position */
  var passEl=$('#ticket');
  function drawBarcode(){
    var c=$('#barcode');if(!c||!c.getContext)return;var x=c.getContext('2d'),seed=($('#f-name').value||'tutee')+($('#fromCode')?$('#fromCode').textContent:''),h=2166136261;
    for(var i=0;i<seed.length;i++){h^=seed.charCodeAt(i);h=Math.imul(h,16777619);}
    x.clearRect(0,0,c.width,c.height);x.fillStyle='#0F2930';var p=0;
    while(p<c.width){h^=h<<13;h^=h>>>17;h^=h<<5;var w=2+((h>>>0)%3)*2,g=2+((h>>>8)%3)*2;if(p+w>c.width)break;x.fillRect(p,0,w,c.height);p+=w+g;}
  }
  function notch(){var t=passEl.querySelectorAll('.pass-tear');if(t[0])passEl.style.setProperty('--t1',(t[0].offsetTop+1)+'px');if(t[1]&&t[0]){var a=t[0].offsetTop+1,b=t[1].offsetTop+1,m=Math.round((a+b)/2);passEl.style.setProperty('--tm',m+'px');passEl.style.setProperty('--t2b',(b-m)+'px');}}
  if(window.ResizeObserver)new ResizeObserver(function(){requestAnimationFrame(notch);}).observe(passEl);
  $('#f-name').addEventListener('input',function(e){$('#s-name').textContent=e.target.value.trim()||'Future student';drawBarcode();});
  if($('#f-level'))$('#f-level').addEventListener('change',function(e){$('#s-class').textContent=(e.target.value||'Not sure yet').replace(' degree','').replace(' or polytechnic','');});
  $('#f-slot').addEventListener('change',function(e){$('#s-slot').textContent=e.target.value?e.target.value.replace(/\s*\(.*\)/,''):'Your chosen slot';});
  oSel.addEventListener('change',function(){setOrigin(oSel.value,true);});
  setOrigin(TZ[tz]||FALLBACK,false);

  /* ---------- enquiry: the same fields as the Finland and New Zealand forms, posted to this site's /api/enquiry,
     which adds the lead to the "Singapore Leads" sheet and emails the team. No URL or token is in the page. ---------- */
  var form=$('#enq'),btn=$('#f-submit'),box=$('#f-msg-box'),btnHTML=btn.innerHTML;
  /* field checks shared by the live hints and the submit; each returns an error message, or '' when the value is fine */
  var RULES={
    name:function(f){return f.name.value.trim().replace(/[^A-Za-zÀ-ɏ]/g,'').length>=2?'':'Please enter your full name.';},
    email:function(f){var v=f.email.value.trim();if(!v)return 'Please enter your email address.';
      return /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.[A-Za-z]{2,}$/.test(v)?'':'Enter a valid email address, like name@example.com.';},
    phone_number:function(f){var d=f.phone_number.value.replace(/\D/g,'');if(!d)return 'Please enter your phone number.';
      if(f.country_code.value==='+91')return /^[6-9]\d{9}$/.test(d)?'':'Indian mobile numbers have 10 digits and start with 6, 7, 8 or 9.';
      return /^\d{7,15}$/.test(d)?'':'Phone numbers have 7 to 15 digits.';},
    state:function(f){return f.state.value?'':'Please choose where you live.';}
  };
  function setErr(f,msg){var el=form.querySelector('[data-f="'+f+'"]'),inp=form.elements[f],dd=el.querySelector('.dd-btn');
    el.classList.toggle('bad',!!msg);el.classList.toggle('good',!msg&&!!String(inp.value).trim());$('#e-'+f).textContent=msg||'';
    [inp,dd].forEach(function(x){if(!x)return;x.setAttribute('aria-invalid',msg?'true':'false');if(msg)x.setAttribute('aria-describedby','e-'+f);else x.removeAttribute('aria-describedby');});}
  function check(f){var msg=RULES[f](form.elements);setErr(f,msg);return msg;}
  /* errors show as the visitor types (once a field has been visited) or leaves a field */
  var touched={};
  Object.keys(RULES).forEach(function(f){var inp=form.elements[f];
    if(f==='phone_number')inp.addEventListener('input',function(){var c=inp.value.replace(/\D/g,'').slice(0,15);if(c!==inp.value)inp.value=c;});
    inp.addEventListener('input',function(){if(touched[f])check(f);});
    inp.addEventListener('change',function(){touched[f]=true;check(f);});
    inp.addEventListener('blur',function(){if(String(inp.value).trim()){touched[f]=true;check(f);}});});
  form.elements.country_code.addEventListener('change',function(){if(touched.phone_number)check('phone_number');});
  form.addEventListener('input',function(){box.hidden=true;});
  function validateAll(){var first=null;Object.keys(RULES).forEach(function(f){touched[f]=true;if(check(f)&&!first)first=f;});return first;}

  /* campaign tags from the landing URL, kept for the visit */
  var UTM_KEYS=['utm_source','utm_medium','utm_campaign','utm_content','gclid'],UTM={};
  try{var qs=new URLSearchParams(location.search),st=JSON.parse(sessionStorage.getItem('tcUtm')||'{}');
    UTM_KEYS.forEach(function(k){if(qs.get(k))st[k]=qs.get(k).slice(0,100);});sessionStorage.setItem('tcUtm',JSON.stringify(st));UTM=st;}catch(e){}

  /* a sent form stays "Form completed" in this browser for 30 days, so the same person isn't asked again */
  var LEAD_DONE_KEY='tc_sg_lead_done',doneBox=$('#tDone');
  function leadDone(){try{var d=JSON.parse(localStorage.getItem(LEAD_DONE_KEY)||'null');return d&&Date.now()-d.at<30*864e5?d:null;}catch(e){return null;}}
  function showLeadDone(d,animate,preview){
    var first=String(d.name||'').trim().split(/\s+/)[0];
    $('#tDoneH').textContent='Your call is reserved'+(first?', '+first:'')+'!';
    var when=!d.call_time||/^any/i.test(d.call_time)?'':/^weekend/i.test(d.call_time)?' at the weekend':' in the '+d.call_time.replace(/\s*\(.*\)/,'').toLowerCase();
    $('#tDoneP').textContent=preview?'Preview copy of the page: nothing was sent. The form sends once the page is live on the site.'
      :'An advisor will call you'+when+' within one working day to plan your Singapore journey.';
    if(first)$('#s-name').textContent=d.name;
    form.hidden=true;doneBox.hidden=false;doneBox.classList.toggle('is-enter',!!animate&&!reduce);
    if(animate)doneBox.focus({preventScroll:true});
    notch();
  }
  /* "+ Submit another enquiry": forget the sent flag and bring back a fresh form */
  $('#tAgain').addEventListener('click',function(){
    try{localStorage.removeItem(LEAD_DONE_KEY);}catch(e){}
    form.reset();touched={};
    $$('select',form).forEach(function(s){s.dispatchEvent(new Event('change',{bubbles:true}));});
    Object.keys(RULES).forEach(function(f){setErr(f,'');form.querySelector('[data-f="'+f+'"]').classList.remove('good');});
    setOrigin(oSel.value,false);SL.set(SL.get());
    $('#s-name').textContent='Future student';drawBarcode();box.hidden=true;
    doneBox.hidden=true;doneBox.classList.remove('is-enter');form.hidden=false;notch();
    $('#f-name').focus({preventScroll:true});
  });
  var sent=leadDone();if(sent)showLeadDone(sent,false);

  form.addEventListener('submit',function(e){
    e.preventDefault();box.hidden=true;
    if(leadDone())return;
    var bad=validateAll();
    if(bad){var el=form.elements[bad],tgt=(el.closest('.dd')&&el.closest('.dd').querySelector('.dd-btn'))||el;
      tgt.focus({preventScroll:true});tgt.scrollIntoView({block:'center',behavior:reduce?'auto':'smooth'});return;}
    var data={};new FormData(form).forEach(function(v,k){data[k]=typeof v==='string'?v.trim():v;});
    data.phone=data.country_code+' '+data.phone_number;delete data.country_code;delete data.phone_number;
    if(data.botcheck!=='on')delete data.botcheck;
    try{data.page=location.host+location.pathname;}catch(err){}
    UTM_KEYS.forEach(function(k){if(UTM[k])data[k]=UTM[k];});
    var d={name:data.name,call_time:data.call_time||'',at:Date.now()};
    var live=/^https?:$/.test(location.protocol)&&!/claude|anthropic|usercontent/.test(location.hostname);
    if(!live){showLeadDone(d,true,true);return;}
    btn.disabled=true;btn.textContent='Reserving…';
    fetch('/api/enquiry',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(data)})
      .then(function(r){return r.json().catch(function(){return {success:false};});})
      .then(function(res){if(res&&res.success){try{localStorage.setItem(LEAD_DONE_KEY,JSON.stringify(d));}catch(err){}showLeadDone(d,true);
          var lp={form_location:data.form_location||'Consultation form',lead_id:res.lead_id||''},pa=window.tcP?window.tcP.attr():{};
          for(var pk in pa){if(pa[pk])lp[pk]=pa[pk];}
          track('generate_lead',lp);}
        else{box.textContent=(res&&res.message)||'We couldn’t send that just now. Try again, or WhatsApp us on +91 73583 64959.';box.hidden=false;}})
      .catch(function(){box.textContent='Your connection dropped before we got your details. Check it and try again, or WhatsApp us on +91 73583 64959.';box.hidden=false;})
      .then(function(){btn.disabled=false;btn.innerHTML=btnHTML;});
  });

  });
  /* =================== MOTION =================== */

  /* hero headline: split into words that rise out of a mask */
  var h1=$('.hero h1');
  if(h1&&!reduce){
    var wi=0;
    (function split(node){
      Array.prototype.slice.call(node.childNodes).forEach(function(n){
        if(n.nodeType===3){
          var frag=document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(function(part){
            if(!part)return;
            if(/^\s+$/.test(part)){frag.appendChild(document.createTextNode(' '));return;}
            var w=document.createElement('span');w.className='w';var inner=document.createElement('span');inner.textContent=part;inner.style.setProperty('--i',String(wi++));w.appendChild(inner);frag.appendChild(w);
          });
          node.replaceChild(frag,n);
        }else if(n.nodeType===1&&!n.classList.contains('rot')&&!n.classList.contains('soft')){split(n);}
      });
    })(h1);
    h1.classList.remove('rise','d1');h1.classList.add('split');
  }

  /* section-by-section entrances: each section animates as a whole when it arrives */
  var SECTIONS=$$('main > section, footer');
  if(!reduce&&hasIO){
    /* stagger indexes inside each group */
    [['.facts li'],['#why .wrap > .kicker, #why .wrap > h2, #why .wrap > .lede'],['#why .why-card'],['.jstep'],['#services .phase'],['.uni-card'],['.type'],['#costs .fund:not(.feature)'],
     ['.tl'],['.fam-grid > div:last-child > *'],['.v-card'],['.faq-item'],['.enq-copy > *'],['.f-cta, .f-cols > div, .f-bottom']].forEach(function(g){
      $$(g[0]).forEach(function(el,i){el.style.setProperty('--i',String(Math.min(i,5)));});
    });
    if(!doc.classList.contains('lite'))doc.classList.add('anim');
    function enter(sec){
      if(sec.classList.contains('sec-in'))return;
      sec.classList.add('sec-in');
      /* when the choreography is over, drop it so hover effects run freely */
      setTimeout(function(){sec.classList.add('sec-done');},2600);
    }
    var sio=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){enter(e.target);sio.unobserve(e.target);}});},{rootMargin:'0px 0px -12% 0px',threshold:0});
    SECTIONS.forEach(function(s){if(!s.classList.contains('hero'))sio.observe(s);});
    /* fast flings: once scrolling settles, enter any section already passed */
    /* fast flings: anything that has gone past the bottom edge is entered by the observer below */
    var pio2=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting&&e.boundingClientRect.top<0){enter(e.target);pio2.unobserve(e.target);}});});
    SECTIONS.forEach(function(s){if(!s.classList.contains('hero'))pio2.observe(s);});
    /* and a very fast fling can jump clean over a section without the observers ever seeing it on screen: once
       scrolling settles, enter every section that starts above the bottom of the screen (reads layout only then) */
    var settleT=0;addEventListener('scroll',function(){clearTimeout(settleT);settleT=setTimeout(function(){var vb=window.innerHeight;
      SECTIONS.forEach(function(s){if(!s.classList.contains('sec-in')&&!s.classList.contains('hero')&&s.getBoundingClientRect().top<vb)enter(s);});},140);},{passive:true});
  }

  /* counters: the final value is in the HTML; JS only animates it on arrival */
  var counters=$$('[data-count]');
  if(!reduce&&hasIO&&counters.length){
    var cio=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;cio.unobserve(e.target);
      var el=e.target,end=+el.dataset.count,t0=performance.now(),D=1200;
      (function step(t){var p=Math.min(1,(t-t0)/D),v=Math.round(end*(1-Math.pow(1-p,3)));el.textContent=v;if(p<1)requestAnimationFrame(step);})(t0);
    });},{threshold:.6});
    counters.forEach(function(c){cio.observe(c);});
  }

  /* progress track under the nav bar, with a plane that flies along it */
  var navTrack=document.createElement('div');navTrack.className='nav-track';
  navTrack.innerHTML='<i class="nav-fill" aria-hidden="true"></i><span class="nav-plane" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z"/></svg></span>';
  /* laptops and up: a vertical flight path down the left edge; phones: a thin line under the menu */
  var vertMQ={matches:false},vert=false; /* track sits under the nav bar on every screen */
  function mount(){vert=vertMQ.matches;navTrack.classList.toggle('side',vert);(vert?document.body:nav).appendChild(navTrack);fill.style.transform='';plane.style.transform='';stops&&stops.forEach(function(s){s.b.style.left='';s.b.style.top='';});}
  var fill=$('.nav-fill',navTrack),plane=$('.nav-plane',navTrack),trackW=0,stops=null;
  var docH=1;function measure(){trackW=vert?Math.max(0,navTrack.clientHeight):Math.max(0,navTrack.clientWidth-36-20);docH=Math.max(1,doc.scrollHeight-window.innerHeight);}
  later(measure);later(function(){req();});
  /* stops on the flight path: one per section, click to jump, hover for its name */
  var STOPS=[['why','Why Singapore'],['how','How it works'],['services','What we do'],['universities','Universities'],['costs','Funding'],['pathway','Pathway'],['family','Family'],['stories','Reviews'],['faq','FAQ'],['enquire','Free consultation']];
  stops=STOPS.map(function(s,i){var el=document.getElementById(s[0]);if(!el)return null;
    var b=document.createElement('button');b.type='button';b.className='nav-stop'+(i===STOPS.length-1?' last':'');b.setAttribute('aria-label','Go to '+s[1]);
    b.innerHTML='<span class="tip">'+s[1]+'</span>';navTrack.appendChild(b);
    b.addEventListener('click',function(){jumpTo(el,false);});
    return {el:el,b:b,p:0};}).filter(Boolean);
  mount();if(false)vertMQ.addEventListener('change',function(){mount();measure();placeStops();req();});
  function placeStops(){var h=doc.scrollHeight-window.innerHeight,off=parseFloat(getComputedStyle(doc).scrollPaddingTop)||96;
    /* a section hidden on the page (the placeholder stories under html.tc-live) has no box, so its top read 0 and its dot
       landed wherever the page happened to be scrolled: it gets no dot, and is never "passed" (Phase 13) */
    stops.forEach(function(s){var gone=!s.el.getClientRects().length;s.b.style.display=gone?'none':'';if(gone){s.p=2;return;}var top=s.el.getBoundingClientRect().top+window.scrollY-off;s.p=h>0?Math.min(1,Math.max(0,top/h)):0;if(vert)s.b.style.top=(s.p*trackW).toFixed(1)+'px';else s.b.style.left=(28+s.p*trackW).toFixed(1)+'px';});}
  /* batch pre-render: after the first screen is up, lay out the off-screen sections one at a time in idle
     moments, so scrolling into them later costs nothing (instead of laying them out mid-scroll) */
  var cn=navigator.connection||{},eagerImgs=!cn.saveData&&(!cn.effectiveType||cn.effectiveType==='4g')&&!(window.matchMedia&&matchMedia('(max-width: 760px)').matches);
  /* phones lay out only the sections the visitor is approaching (about a screen and a half ahead): laying out the whole
     page in the first seconds kept a slow phone's main thread busy just when the visitor starts to tap and scroll */
  var nearOnly=window.matchMedia&&matchMedia('(max-width: 760px)').matches&&'IntersectionObserver' in window;
  var preIO=nearOnly?new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;preIO.unobserve(e.target);var s=e.target;later(function(){if(s.classList.contains('cv-on'))return;s.classList.add('cv-on');void s.offsetHeight;});});},{rootMargin:'0px 0px 150% 0px'}):null;
  function prerender(){$$('main > section, footer').forEach(function(sec){if(preIO){preIO.observe(sec);return;}later(function(){if(sec.classList.contains('cv-on'))return;sec.classList.add('cv-on');void sec.offsetHeight;});
      /* and decode that section's first images ahead of time (one per idle slot), so they never decode mid-scroll */
      /* not on phones, slow connections or Save-Data: there the browser's own lazy loading is kinder to the data plan */
      if(eagerImgs)$$('img[loading="lazy"]',sec).slice(0,4).forEach(function(im){later(function(){if(im.closest('.fam-slides')&&!im.classList.contains('on'))return;im.loading='eager';if(im.decode)im.decode().catch(function(){});});});});
    later(measure);later(placeStops);later(function(){req();});
    /* the big city photo behind Why Singapore is decoded in a quiet moment, before the visitor scrolls to it */
    later(function(){var im=new Image();im.decoding='async';im.src=new URL('assets/img/sg-cbd.webp',document.baseURI).href;if(im.decode)im.decode().catch(function(){});});}
  if(document.readyState==='complete')setTimeout(prerender,400);else window.addEventListener('load',function(){setTimeout(prerender,400);},{once:true});
  /* sections grow as they render: re-measure (batched, at idle) when the page height changes, never during a scroll frame */
  if(window.ResizeObserver){var roT=0;new ResizeObserver(function(){clearTimeout(roT);roT=setTimeout(function(){later(measure);later(placeStops);later(req);},250);}).observe(document.body);}

  /* one rAF loop for everything scroll-linked */
  var smallScreen=window.matchMedia&&matchMedia('(max-width: 760px)').matches;
  var par=(reduce||smallScreen)?[]:[[$('.pano-bg'),.1]].filter(function(p){return p[0];});
  var heroBg=$('.hero-bg'),heroSettled=false;
  if(heroBg){heroBg.addEventListener('animationend',function(){heroBg.style.animation='none';heroSettled=true;frame();},{once:true});setTimeout(function(){heroSettled=true;},2600);}
  var ticking=false,navSc=null;
  function frame(){
    ticking=false;
    var y=window.scrollY,p=Math.min(1,Math.max(0,y/docH));
    if(vert){fill.style.transform='scaleY('+p.toFixed(4)+')';plane.style.transform='translate3d(0,'+(p*trackW).toFixed(1)+'px,0)';}
    else{fill.style.transform='scaleX('+p.toFixed(4)+')';plane.style.transform='translate3d('+(p*trackW).toFixed(1)+'px,0,0)';}
    for(var k=0;k<stops.length;k++){var on=p>=stops[k].p-0.002;if(on!==stops[k].on){stops[k].on=on;stops[k].b.classList.toggle('passed',on);}}
    var sc=y>40;if(sc!==navSc){navSc=sc;nav.classList.toggle('scrolled',sc);}
  }
  function req(){if(!ticking){ticking=true;requestAnimationFrame(frame);}}
  /* pause decorative loops while scrolling, so scrolling always gets the whole frame budget */
  window.addEventListener('scroll',req,{passive:true});
  var rsT=0;window.addEventListener('resize',function(){clearTimeout(rsT);rsT=setTimeout(function(){measure();placeStops();req();},150);},{passive:true});
  /* first paint of the bar on the next frame: reading the scroll position now would force a layout before the page has painted */
  req();

  /* active section indicator in the nav */
  var links=$$('#navLinks a:not(.btn)'),ind=document.createElement('span');ind.className='nav-ind';ind.setAttribute('aria-hidden','true');
  var navLinks=$('#navLinks');navLinks.appendChild(ind);
  function moveInd(a){if(!a){ind.style.opacity='0';return;}var lr=a.getBoundingClientRect(),nr=navLinks.getBoundingClientRect();
    var pd=parseFloat(getComputedStyle(a).paddingLeft)||12;ind.style.opacity='1';ind.style.transform='translateX('+(lr.left-nr.left+pd)+'px) scaleX('+Math.max(1,lr.width-2*pd)+')';}
  addEventListener('resize',function(){clearTimeout(moveInd.t);moveInd.t=setTimeout(function(){moveInd(links.filter(function(a){return a.classList.contains('active');})[0]);},150);});
  if(hasIO){
    var current=null,secs=links.map(function(a){return $(a.getAttribute('href'));}).filter(Boolean);
    var aio=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)current=e.target.id;});
      links.forEach(function(a){a.classList.toggle('active',a.getAttribute('href')==='#'+current);});
      moveInd(links.filter(function(a){return a.classList.contains('active');})[0]);
    },{rootMargin:'-45% 0px -50% 0px'});
    secs.concat($$('#home, .enquire, #services, #family, #stories')).forEach(function(s){aio.observe(s);});
  }

  /* pause every looping animation in sections that are off screen (sg-landing.css: .offscreen), so only what is on
     screen ever animates */
  if(hasIO){var pio=new IntersectionObserver(function(es){es.forEach(function(e){e.target.classList.toggle('offscreen',!e.isIntersecting);});});
    $$('main > section, footer').forEach(function(s){pio.observe(s);});}

  /* FAQ: phones show five questions first */
  (function(){var b=$('#faqMore');if(!b)return;b.addEventListener('click',function(){var fl=$('#faqList');fl.classList.add('all');fl.dataset.expanded='1';b.parentNode.hidden=true;});})();
  /* =================== family photos: auto-advance every 3s while visible; arrows, dots, swipe, keys and a full-size viewer =================== */
  (function(){
    var box=$('#famSlides');if(!box)return;var imgs=$$('img',box),dots=$$('.fam-dots button'),cap=$('#famCap'),i=0,timer=0,vis=false,held=0;
    function warm(n){var im=imgs[(n+imgs.length)%imgs.length];if(im&&im.loading==='lazy')im.loading='eager';}
    function show(n){n=(n+imgs.length)%imgs.length;if(n===i)return;imgs[i].classList.remove('on');dots[i]&&dots[i].classList.remove('on');dots[i]&&dots[i].removeAttribute('aria-current');
      i=n;imgs[i].classList.add('on');if(dots[i]){dots[i].classList.add('on');dots[i].setAttribute('aria-current','true');}
      if(cap){cap.style.opacity='0';setTimeout(function(){cap.textContent=imgs[i].dataset.cap;cap.style.opacity='1';},250);}
      warm(i+1);warm(i-1);}
    function start(){if(!timer&&!reduce)timer=setInterval(function(){if(!document.hidden&&Date.now()>held)show(i+1);},3000);}
    function stop(){clearInterval(timer);timer=0;}
    /* any manual move pauses the auto-advance for 8 seconds */
    function go(n){held=Date.now()+8000;show(n);}
    $('#famPrev').addEventListener('click',function(){go(i-1);});
    $('#famNext').addEventListener('click',function(){go(i+1);});
    dots.forEach(function(d,k){d.addEventListener('click',function(){go(k);});});
    /* swipe anywhere on the photo (its caption and shading sit above the slides, so listen on the whole photo) */
    var ph=box.parentNode,x0=null,y0=0;ph.addEventListener('touchstart',function(e){if(e.target.closest('button'))return;x0=e.touches[0].clientX;y0=e.touches[0].clientY;},{passive:true});
    ph.addEventListener('touchend',function(e){if(x0===null)return;var dx=e.changedTouches[0].clientX-x0,dy=e.changedTouches[0].clientY-y0;x0=null;if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)*1.2)go(dx<0?i+1:i-1);},{passive:true});
    if(hasIO)new IntersectionObserver(function(es){vis=es[0].isIntersecting;if(vis){warm(1);start();}else stop();},{threshold:.2}).observe(box);else start();
    /* full-size viewer */
    var lb=$('#famLb'),li=$('#lbImg'),lc=$('#lbCap'),ln=$('#lbN'),lastF=null;
    function paint(){var im=imgs[i];li.src=im.currentSrc||im.src;li.alt=im.alt;lc.textContent=im.dataset.cap;ln.textContent=(i+1)+' / '+imgs.length;}
    function openLb(){if(!lb||!lb.showModal)return;stop();lastF=document.activeElement;paint();lb.showModal();lb.setAttribute('tabindex','-1');lb.focus();doc.classList.add('lb-open');}
    function closeLb(){lb.close();}
    if(lb){lb.addEventListener('close',function(){doc.classList.remove('lb-open');if(vis)start();if(lastF&&lastF.focus)lastF.focus({preventScroll:true});});
      $('#lbX').addEventListener('click',closeLb);
      $('#lbPrev').addEventListener('click',function(){warm(i-1);show(i-1);paint();});
      $('#lbNext').addEventListener('click',function(){warm(i+1);show(i+1);paint();});
      lb.addEventListener('click',function(e){if(e.target===lb)closeLb();});
      lb.addEventListener('keydown',function(e){if(e.key==='ArrowRight'){show(i+1);paint();}if(e.key==='ArrowLeft'){show(i-1);paint();}});
      var lx=null;lb.addEventListener('touchstart',function(e){lx=e.touches[0].clientX;},{passive:true});
      lb.addEventListener('touchend',function(e){if(lx===null)return;var dx=e.changedTouches[0].clientX-lx;lx=null;if(Math.abs(dx)>40){show(dx<0?i+1:i-1);paint();}},{passive:true});}
    $('#famZoom').addEventListener('click',openLb);
    box.addEventListener('click',openLb);box.style.cursor='zoom-in';
  })();
  /* =================== shortlist: institutions the visitor wants to send to an advisor =================== */
  var SL=(function(){
    var KEY='tc-shortlist',subs=[];
    function get(){try{var v=JSON.parse(localStorage.getItem(KEY)||'[]');return Array.isArray(v)?v.filter(function(x){return x&&x.n;}):[];}catch(e){return [];}}
    function set(l){try{localStorage.setItem(KEY,JSON.stringify(l.slice(0,12)));}catch(e){}subs.forEach(function(f){f(get());});}
    function has(n){return get().some(function(x){return x.n===n;});}
    /* true = added, false = removed, null = full (12, as on the institutions page) */
    function toggle(n,sh){var l=get(),i=-1;l.forEach(function(x,k){if(x.n===n)i=k;});if(i>-1)l.splice(i,1);else{if(l.length>=12)return null;l.push({n:n,s:sh||''});}set(l);return i<0;}
    addEventListener('storage',function(e){if(e.key===KEY)subs.forEach(function(f){f(get());});});
    return {get:get,set:set,has:has,toggle:toggle,on:function(f){subs.push(f);f(get());}};
  })();
  (function(){
    var box=$('#slBox'),ul=$('#slChips'),n=$('#slN'),inp=$('#f-shortlist');if(!box)return;
    SL.on(function(l){box.hidden=!l.length;n.textContent=l.length;
      inp.value=l.map(function(x,i){return (i+1)+'. '+(x.s&&x.s!==x.n?x.s+' ('+x.n+')':x.n);}).join('; ');
      ul.innerHTML=l.map(function(x,i){return '<li><span class="k">'+(i+1)+'</span>'+escH(x.s||x.n)+'<button type="button" data-n="'+escH(x.n)+'" aria-label="Remove '+escH(x.n)+'">×</button></li>';}).join('');});
    /* × removes a chip; keyboard focus moves on to the next chip (or "+ Add more") instead of dropping to the page */
    ul.addEventListener('click',function(e){var b=e.target.closest('button[data-n]');if(!b)return;var i=$$('button[data-n]',ul).indexOf(b);SL.toggle(b.getAttribute('data-n'));
      var bs=$$('button[data-n]',ul),nx=bs[Math.min(i,bs.length-1)]||(!box.hidden&&$('.sl-add',box));if(nx)nx.focus({preventScroll:true});});
  })();

  /* the floating shortlist button: bottom centre, above the bottom bar on phones; shown
     with the dock (after the hero, away while the form is on screen). Every add makes it bump and read "Added: NUS"
     for a moment; it glows now and then until it is first used */
  var slFab=(function(){
    var fab=$('#slFab');if(!fab)return null;
    var cnt=$('#slFabN'),lbl=$('#slFabL'),prev=null,addT=0,adding=false,seen=false,intro=false;
    try{seen=localStorage.getItem('tc-slfab-seen')==='1';}catch(e){}
    function words(n){return n+(n===1?' institution':' institutions')+' shortlisted';}
    function replay(el,c){el.classList.remove('intro','bump','settle');void el.offsetWidth;el.classList.add(c);}
    function up(){return dockOn&&!fab.hidden;}
    function vis(){fab.classList.toggle('show',dockOn);
      if(up()&&!intro){intro=true;if(!reduce)replay(fab,'intro');}}
    /* bottom centre of the screen on tablets and desktops (sg-sections.css), so it lives on the page, not in the corner
       dock. Phones dock it in the bottom bar instead, as a heart with the count, just before WhatsApp (Tutee AI, when
       it is there, keeps the first place), so it never floats over the page; its words stay for screen readers */
    var pm=window.matchMedia&&matchMedia('(max-width: 640px)');
    function place(){var inBar=!!(mb&&pm&&pm.matches);fab.classList.toggle('sl-in-bar',inBar);
      if(inBar){var wa=mb.querySelector('.mb-wa');if(fab.parentNode!==mb||fab.nextElementSibling!==wa)mb.insertBefore(fab,wa||null);}
      else if(fab.parentNode!==document.body)document.body.appendChild(fab);}
    place();if(pm&&pm.addEventListener)pm.addEventListener('change',place);
    dockFns.push(vis);
    SL.on(function(l){var n=l.length,names=l.map(function(x){return x.n;});
      fab.hidden=!n;cnt.textContent=n;fab.classList.toggle('idle',!seen&&n>0);
      var added=prev?l.filter(function(x){return prev.indexOf(x.n)<0;}).pop():null;
      if(prev&&n>prev.length&&added){adding=true;lbl.textContent='Added: '+(added.s||added.n);clearTimeout(addT);
        addT=setTimeout(function(){adding=false;lbl.textContent=words(SL.get().length);},2500);
        if(!reduce&&up()&&intro)replay(fab,'bump');}
      else if(prev&&n<prev.length){clearTimeout(addT);adding=false;lbl.textContent=words(n);if(!reduce&&up())replay(fab,'settle');}
      else if(!adding)lbl.textContent=words(n);
      prev=names;vis();});
    fab.addEventListener('click',function(){if(seen)return;seen=true;fab.classList.remove('idle');try{localStorage.setItem('tc-slfab-seen','1');}catch(e){}});
    return {up:up};
  })();

  /* every heart on the page adds to / removes from the shortlist; a small toast only when the floating button is away */
  (function(){
    var toast=document.createElement('div');toast.className='sl-toast';toast.setAttribute('role','status');toast.innerHTML='<span class="t"></span><a href="#enquire">Send to my advisor →</a>';document.body.appendChild(toast);
    var tt=0;function show(msg){toast.querySelector('.t').textContent=msg;toast.classList.add('on');clearTimeout(tt);tt=setTimeout(function(){toast.classList.remove('on');},3200);}
    function paintHearts(){var l=SL.get();$$('.sl-heart').forEach(function(h){var on=l.some(function(x){return x.n===h.dataset.n;});h.setAttribute('aria-pressed',on?'true':'false');
      h.setAttribute('aria-label',(on?'Remove ':'Add ')+h.dataset.n+(on?' from':' to')+' my shortlist');});}
    SL.on(paintHearts);
    document.addEventListener('click',function(e){var h=e.target.closest&&e.target.closest('.sl-heart');if(!h)return;e.preventDefault();e.stopPropagation();
      var on=SL.toggle(h.dataset.n,h.dataset.s);
      if(on===null){show('Your shortlist holds up to 12. Remove one to add another.');return;}
      paintHearts();h.classList.remove('pop');void h.offsetWidth;h.classList.add('pop');
      if(on)track('shortlist_add',{count:SL.get().length,placement:'landing'});
      if(slFab&&slFab.up())return;
      var n=SL.get().length;show((on?'Added ':'Removed ')+(h.dataset.s||h.dataset.n)+(on?' · '+n+' in your shortlist':''));});
    window.__paintHearts=paintHearts;
  })();

  /* =================== how it works: seven stops on a flight route =================== */
  (function(){
    var sec=$('#how'),stops=$$('.jr-stop'),panels=$$('.jr-panel'),plane=$('.jr-plane'),fillL=$('.jr-fill'),play=$('#jrPlay'),rail=$('.jr-stops');
    if(!sec||!stops.length)return;
    var cur=0,T=5500,timer=0,auto=!reduce,vis=false,hover=false;
    sec.style.setProperty('--jr-t',T+'ms');
    function place(){if(!plane||!plane.offsetParent)return;var m=$('.jr-map'),r=m.getBoundingClientRect(),d=stops[cur].querySelector('.jr-dot').getBoundingClientRect();
      var z=window.tcZoomOf?window.tcZoomOf(m):1;
      /* screen pixels to CSS pixels inside a section scaled to fit the screen (assets/js/sg-fit.js) */
      plane.style.transform='translate3d('+((d.left+d.width/2-r.left)/z).toFixed(1)+'px,0,0)';}
    function go(i,user){i=(i+stops.length)%stops.length;var prev=cur;cur=i;
      stops.forEach(function(b,k){var on=k===i;b.setAttribute('aria-selected',on?'true':'false');b.tabIndex=on?0:-1;b.classList.toggle('passed',k<i);});
      panels.forEach(function(p,k){if(k===i){p.hidden=false;p.classList.remove('in');void p.offsetWidth;p.classList.add('in');}else p.hidden=true;});
      if(fillL)fillL.style.transform='scaleX('+(i/(stops.length-1)).toFixed(3)+')';
      place();
      if(rail&&rail.scrollWidth>rail.clientWidth+4){var li=stops[i].parentNode;rail.scrollTo({left:li.offsetLeft-(rail.clientWidth-li.offsetWidth)/2,behavior:reduce?'auto':'smooth'});}
      if(user){auto=false;sync();}else restart();}
    function sync(){if(play)play.setAttribute('aria-pressed',auto?'true':'false');sec.classList.toggle('playing',auto&&vis);restart();}
    function restart(){clearTimeout(timer);if(auto&&vis&&!hover&&!document.hidden)timer=setTimeout(function(){go(cur+1,false);},T);
      /* restart the progress bar on the active stop */
      var bar=stops[cur].querySelector('.jr-bar');if(bar&&auto&&vis&&!hover){bar.style.display='none';void bar.offsetWidth;bar.style.display='';}}
    stops.forEach(function(b,k){b.addEventListener('click',function(){go(k,true);});});
    rail.addEventListener('keydown',function(e){var k=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(e.key==='Home'){k=-cur;}if(e.key==='End'){k=stops.length-1-cur;}
      if(k){e.preventDefault();go(cur+k,true);stops[cur].focus({preventScroll:true});}});
    $('#jrPrev').addEventListener('click',function(){go(cur-1,true);});
    $('#jrNext').addEventListener('click',function(){go(cur+1,true);});
    if(play)play.addEventListener('click',function(){auto=!auto;sync();});
    var stage=$('.jr-stage');
    [stage,$('.jr-map')].forEach(function(el){if(!el)return;el.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse'){hover=true;sec.classList.remove('playing');clearTimeout(timer);}});
      el.addEventListener('pointerleave',function(e){if(e.pointerType==='mouse'){hover=false;sec.classList.toggle('playing',auto&&vis);restart();}});});
    /* swipe between stops on the stage */
    var sx=null;stage.addEventListener('touchstart',function(e){sx=e.touches[0].clientX;},{passive:true});
    stage.addEventListener('touchend',function(e){if(sx===null)return;var dx=e.changedTouches[0].clientX-sx;sx=null;if(Math.abs(dx)>50)go(cur+(dx<0?1:-1),true);},{passive:true});
    /* the tour runs only while its card is properly on screen (the middle 60% of the viewport), and the first time
       the visitor gets there it starts afresh from step 1, so no step has ticked by before they arrive */
    var arrived=false;
    if(hasIO)new IntersectionObserver(function(es){vis=es[0].isIntersecting;
      if(vis&&!arrived){arrived=true;if(cur!==0&&auto)go(0,false);}sync();},{rootMargin:'-20% 0px -20% 0px',threshold:0}).observe(stage||sec);
    document.addEventListener('visibilitychange',restart);
    later(place);var pt=0;addEventListener('resize',function(){clearTimeout(pt);pt=setTimeout(place,150);},{passive:true});
    if(window.ResizeObserver)new ResizeObserver(function(){place();}).observe($('.jr-map'));
  })();

  if(!fine||reduce)return;
  /* ---------- pointer-only hover effects ---------- */
  /* hero glows follow the cursor a little */
  var hero=$('.hero'),o1=$('.hero .orb.o1'),o2=$('.hero .orb.o2'),hr=0;
  if(hero&&o1&&o2){hero.addEventListener('pointermove',function(e){cancelAnimationFrame(hr);hr=requestAnimationFrame(function(){
    var x=e.clientX/window.innerWidth-.5,y=e.clientY/window.innerHeight-.5;
    o1.style.transform='translate3d('+(x*-60).toFixed(1)+'px,'+(y*-40).toFixed(1)+'px,0)';o2.style.transform='translate3d('+(x*50).toFixed(1)+'px,'+(y*40).toFixed(1)+'px,0)';});});}
  /* magnetic primary buttons: they lean toward the cursor a little */
  $$('.btn-primary, .jr-nav, .hx-ghost').forEach(function(b){var r=0;
    b.addEventListener('pointermove',function(e){var q=b.getBoundingClientRect(),x=e.clientX-q.left-q.width/2,y=e.clientY-q.top-q.height/2;cancelAnimationFrame(r);
      r=requestAnimationFrame(function(){b.style.transform='translate3d('+(x*.18).toFixed(1)+'px,'+(y*.28).toFixed(1)+'px,0)';});});
    b.addEventListener('pointerleave',function(){cancelAnimationFrame(r);b.style.transform='';});});
  /* cursor spotlight */
  $$('.why-card, .fund:not(.feature), .type:not(.dark), .v-card, .tl .card').forEach(function(el){
    el.classList.add('spot');
    el.addEventListener('pointermove',function(e){var r=el.getBoundingClientRect(),z=window.tcZoomOf?window.tcZoomOf(el):1;el.style.setProperty('--mx',((e.clientX-r.left)/z)+'px');el.style.setProperty('--my',((e.clientY-r.top)/z)+'px');});
  });
  /* 3D tilt on university cards */
  $$('.uni-card').forEach(function(card){
    var g=document.createElement('span');g.className='glare';g.setAttribute('aria-hidden','true');card.appendChild(g);
    var raf=0;
    card.addEventListener('pointermove',function(e){var r=card.getBoundingClientRect(),px=(e.clientX-r.left)/r.width,py=(e.clientY-r.top)/r.height;
      cancelAnimationFrame(raf);raf=requestAnimationFrame(function(){card.classList.add('tilting');
        card.style.setProperty('--rx',((.5-py)*8).toFixed(2)+'deg');card.style.setProperty('--ry',((px-.5)*10).toFixed(2)+'deg');
        card.style.setProperty('--mx',(px*100)+'%');card.style.setProperty('--my',(py*100)+'%');});});
    card.addEventListener('pointerleave',function(){cancelAnimationFrame(raf);card.classList.remove('tilting');card.style.setProperty('--rx','0deg');card.style.setProperty('--ry','0deg');});
  });
  /* magnetic primary buttons */
  $$('.btn-primary').forEach(function(b){if(b.closest('.svc-panel'))return;
    b.addEventListener('pointermove',function(e){var r=b.getBoundingClientRect();b.style.transform='translate('+((e.clientX-r.left-r.width/2)*.12).toFixed(1)+'px,'+((e.clientY-r.top-r.height/2)*.2-2).toFixed(1)+'px)';});
    b.addEventListener('pointerleave',function(){b.style.transform='';});
  });
})();

/* drag the stories sideways with a mouse (touch screens swipe the rail natively). While the cards are held, snapping
   is off (.rail-free) so they follow the pointer exactly; on release they glide to the nearest card, and a quick
   flick goes on to the next one. A drag never counts as a click on what it started over. This runs on every device:
   it used to sit with the hover effects, which a touch laptop or "reduce motion" switches off. */
(function(){
  [].forEach.call(document.querySelectorAll('.rail'),function(rail){
    var down=false,moved=false,sx=0,sl=0,lx=0,lt=0,v=0,pid=null,endT=0,
        rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)');
    /* where card i snaps to: the rail is the cards' offsetParent (position:relative), so offsetLeft is in its own
       scroll coordinates, zoomed or not */
    function snapAt(i){var k=rail.children[i];return k?k.offsetLeft-(parseFloat(getComputedStyle(rail).scrollPaddingLeft)||0):0;}
    function free(on){clearTimeout(endT);rail.classList.toggle('rail-free',on);}
    rail.addEventListener('scrollend',function(){if(!down)free(false);});
    rail.addEventListener('pointerdown',function(e){
      if(e.pointerType!=='mouse'||e.button!==0||e.target.closest('a,button,input,select,textarea'))return;
      down=true;moved=false;sx=lx=e.clientX;lt=e.timeStamp;v=0;sl=rail.scrollLeft;pid=e.pointerId;clearTimeout(endT);});
    window.addEventListener('pointermove',function(e){
      if(!down||e.pointerId!==pid)return;var dx=e.clientX-sx;
      if(!moved){if(Math.abs(dx)<5)return;moved=true;free(true);rail.classList.add('dragging');try{rail.setPointerCapture(pid);}catch(_){}
        var sel=window.getSelection&&getSelection();if(sel&&sel.removeAllRanges)sel.removeAllRanges();}
      e.preventDefault();
      var dt=Math.max(8,e.timeStamp-lt);v=v*.6+((e.clientX-lx)/dt)*.4;lx=e.clientX;lt=e.timeStamp;
      /* a zoomed section (sg-fit.js) moves its content less than the pointer: divide by the zoom so the card stays
         under the pointer */
      rail.scrollLeft=sl-dx/(window.tcZoomOf?tcZoomOf(rail):1);});
    function up(e){
      if(!down||(e&&e.pointerId!==pid))return;down=false;rail.classList.remove('dragging');
      if(!moved)return;
      var n=rail.children.length,x=rail.scrollLeft,best=0,i;
      for(i=1;i<n;i++)if(Math.abs(snapAt(i)-x)<Math.abs(snapAt(best)-x))best=i;
      /* a flick (faster than about 0.35px per ms) carries on to the next card in that direction */
      if(v<-.35&&snapAt(best)<=x+1&&best<n-1)best++;
      else if(v>.35&&snapAt(best)>=x-1&&best>0)best--;
      var max=rail.scrollWidth-rail.clientWidth,to=Math.max(0,Math.min(max,snapAt(best)));
      rail.scrollTo({left:to,behavior:rm&&rm.matches?'auto':'smooth'});
      /* browsers without scrollend: put snapping back once the glide has had time to finish */
      endT=setTimeout(function(){if(!down)free(false);},700);}
    window.addEventListener('pointerup',up);window.addEventListener('pointercancel',up);
    rail.addEventListener('click',function(e){if(moved){e.preventDefault();e.stopPropagation();moved=false;}},true);
    rail.addEventListener('dragstart',function(e){e.preventDefault();});
  });
})();

/* v19: story dots instead of a scrollbar */
(function(){var rail=document.getElementById('vRail'),dots=document.getElementById('vDots');if(!rail||!dots)return;
  var items=rail.children,pages=0,cur=-1,raf=0;
  function step(){return items.length>1?items[1].offsetLeft-items[0].offsetLeft:rail.clientWidth;}
  function build(){var max=rail.scrollWidth-rail.clientWidth,n=max>2?Math.round(max/step())+1:1;
    if(n!==pages){pages=n;var h='';for(var i=0;i<n;i++)h+='<button type="button" aria-label="Story '+(i+1)+' of '+n+'"></button>';dots.innerHTML=h;cur=-1;}
    dots.hidden=n<2;sync();}
  function sync(){var i=Math.min(pages-1,Math.round(rail.scrollLeft/step()));if(rail.scrollLeft>=rail.scrollWidth-rail.clientWidth-2)i=pages-1;
    if(i===cur)return;cur=i;[].forEach.call(dots.children,function(b,k){b.classList.toggle('on',k===i);b.setAttribute('aria-current',k===i?'true':'false');});}
  rail.addEventListener('scroll',function(){cancelAnimationFrame(raf);raf=requestAnimationFrame(sync);},{passive:true});
  dots.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var i=[].indexOf.call(dots.children,b);rail.scrollTo({left:i*step(),behavior:'smooth'});});
  addEventListener('resize',function(){if(!built)return;clearTimeout(build.t);build.t=setTimeout(build,150);});
  /* measured once the section is rendered: measuring at load forced a layout of a section the browser would otherwise skip.
     That happens in a quiet moment after load (sg-landing.js adds .cv-on there), not as the visitor scrolls near: the dots
     add a row to the section, and growing that late made sg-fit refit (lay out) the section in the middle of a scroll.
     Web fonts that arrive afterwards can change the cards' widths, so the dots are counted once more when they are in. */
  var built=false;function first(){if(built)return;built=true;build();
    if(document.fonts&&document.fonts.status!=='loaded')document.fonts.ready.then(build);}
  var vSec=rail.closest('section');
  if(vSec&&window.MutationObserver){if(vSec.classList.contains('cv-on'))(window.requestIdleCallback||setTimeout)(first);
    else{var vmo=new MutationObserver(function(){if(vSec.classList.contains('cv-on')){vmo.disconnect();first();}});vmo.observe(vSec,{attributes:true,attributeFilter:['class']});}}
  /* and still on approach, for a visitor who gets there before that quiet moment */
  if('IntersectionObserver' in window){var bio=new IntersectionObserver(function(es){if(es[0].isIntersecting){bio.disconnect();first();}},{rootMargin:'600px 0px'});bio.observe(rail);}else(window.requestIdleCallback||setTimeout)(first);})();
/* runtime check: if this device can't hold a steady frame rate, quieten the decorative effects (lite mode).
   Frames are judged against this screen's own refresh interval (so a 30 Hz or 50 Hz screen is not "slow"), only
   while the page is idle and visible, and the switch is cheap: lite mode only stops decorative loops and hover
   effects; it never restyles or re-reveals the whole page at once (that alone used to freeze slow phones). */
(function(){var doc=document.documentElement;if(doc.classList.contains('lite'))return;
  var slow=0,runs=0,base=0;
  function sample(){if(document.hidden||performance.now()-(window.__lastScroll||0)<400){setTimeout(sample,1500);return;}
    var fr=[],last=0;function f(t){if(last)fr.push(t-last);last=t;if(fr.length<48)requestAnimationFrame(f);else judge(fr);}requestAnimationFrame(f);}
  function judge(fr){fr.sort(function(a,b){return a-b;});var vs=fr[3],med=fr[24];base=base?Math.min(base,vs):vs;
    if((med>base*1.6&&med>24)||med>45)slow++;runs++;
    if(slow>=2){doc.classList.add('lite');return;}
    if(runs<3)setTimeout(sample,2500);}
  function start(){setTimeout(sample,2000);}
  if(document.readyState==='complete')start();else addEventListener('load',start);
  /* and while the visitor scrolls: the idle check above cannot see a device that stutters only when the page moves.
     Frames are collected during scrolling only and, once there are 240, judged against 60 fps, not against the screen's own
     rate (a 120 Hz laptop drawing a steady 60 fps is fine): if the median frame takes over 25 ms (under 40 fps), or
     a quarter of them over 50 ms, the device goes lite. */
  var sf=[],sLast=0,sOn=false,sDone=false;
  function sTick(t){if(sDone)return;if(sLast){var d=t-sLast;if(d<250)sf.push(d);}sLast=t;
    if(performance.now()-(window.__lastScroll||0)>160){sOn=false;sLast=0;if(sf.length>=240)sJudge();return;}
    requestAnimationFrame(sTick);}
  function sJudge(){sDone=true;removeEventListener('scroll',sGo);var a=sf.slice().sort(function(x,y){return x-y;});
    if(a[a.length>>1]>25||a[Math.floor(a.length*.75)]>50)doc.classList.add('lite');}
  function sGo(){if(sOn||sDone||document.hidden||doc.classList.contains('lite'))return;sOn=true;sLast=0;requestAnimationFrame(sTick);}
  addEventListener('scroll',sGo,{passive:true});})();
/* Tutee AI (assets/js/sg-tutee-ai.js, 70 KB) is not needed for the first screen: it is fetched once the page has
   loaded and the browser is idle, so it never competes with the page's own start. It adds its button itself. */
(function(){if(!document.getElementById('home')||document.querySelector('script[src*="sg-tutee-ai.js"]'))return;
  function add(){var s=document.createElement('script');s.src='assets/js/sg-tutee-ai.js?v=19';s.async=true;document.body.appendChild(s);}
  function go(){(window.requestIdleCallback||function(f){setTimeout(f,1200);})(add,{timeout:3000});}
  if(document.readyState==='complete')go();else addEventListener('load',go);})();
