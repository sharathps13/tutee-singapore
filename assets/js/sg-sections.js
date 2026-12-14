/* Section behaviour (styles in assets/css/sg-sections.css). Progressive enhancement only.
   The Phase 13 admissions rows (#admissions) were removed with that block, so this file now only runs the first-screen
   helpers below. */
/* Final visual QA (Phase 10): the first screen (styles at the end of sg-sections.css).
   - Phones and tablets: the hero photo pushes the main hero button below the fold. While the hero is on screen but that
     button is not, html.sx-cta-far shows the bottom bar (phones) or the floating dock (tablets). sg-landing.js still
     shows them after the hero, as before.
   - Every width: the Tutee AI launcher (fixed, bottom left) steps aside (html.sx-tai-aside) while it would sit on the
     hero's study-level chips, buttons, proof row or boarding pass, and comes back as soon as they scroll on. */
(function(){
  'use strict';
  var hero=document.getElementById('home'),cta=document.getElementById('jhGo');
  if(!hero||!cta||!('IntersectionObserver' in window))return;
  var root=document.documentElement,heroIn=true,ctaIn=true,aside=false,queued=false;
  var spots=[].slice.call(hero.querySelectorAll('.wh-pick,.wh-ctas,.wh-proof,.wh-pass'));
  function far(){root.classList.toggle('sx-cta-far',heroIn&&!ctaIn);}
  function check(){
    queued=false;var on=false,b=document.querySelector('.tai-btn');
    if(heroIn&&b&&!b.classList.contains('tai-in-bar')){
      var r=b.getBoundingClientRect();
      for(var i=0;r.width&&i<spots.length&&!on;i++){var s=spots[i].getBoundingClientRect();
        on=s.width>0&&s.right>r.left-8&&s.left<r.right+8&&s.bottom>r.top-8&&s.top<r.bottom+8;}
    }
    if(on!==aside){aside=on;root.classList.toggle('sx-tai-aside',on);}
  }
  function queue(){if(!queued){queued=true;requestAnimationFrame(check);}}
  new IntersectionObserver(function(e){heroIn=e[0].isIntersecting;far();queue();}).observe(hero);
  new IntersectionObserver(function(e){ctaIn=e[0].isIntersecting;far();}).observe(cta);
  addEventListener('scroll',function(){if(heroIn||aside)queue();},{passive:true});
  addEventListener('resize',queue);
  /* sg-tutee-ai.js adds its button after the page has loaded */
  addEventListener('load',function(){setTimeout(queue,400);setTimeout(queue,2000);});
})();

/* Phones: the Employment Pass note under Your pathway shows its first three lines with a "Read more" button, so the
   section fits one screen (styles: "Phones: one section, one screen" in sg-sections.css). The whole note stays in the
   page for screen readers and search; on wider screens the button is hidden and the note is shown in full. */
(function(){
  'use strict';
  var note=document.querySelector('#pathway .ep-note'),txt=note&&note.querySelector('span');
  if(!txt)return;
  var b=document.createElement('button');
  b.type='button';b.className='ep-more';b.setAttribute('aria-expanded','false');b.textContent='Read more';
  note.appendChild(b);
  b.addEventListener('click',function(){
    var open=note.classList.toggle('ep-open');
    b.setAttribute('aria-expanded',open?'true':'false');b.textContent=open?'Show less':'Read more';
  });
})();
