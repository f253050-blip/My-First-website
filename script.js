/* Utilities */
const qs = s=>document.querySelector(s);
const qsa = s=>Array.from(document.querySelectorAll(s));

/* Theme toggle */
(function(){
  const toggles=qsa('#theme-toggle,#theme-toggle-about,#theme-toggle-menu,#theme-toggle-contact');
  const saved=localStorage.getItem('sunrise-theme');
  if(saved) document.documentElement.setAttribute('data-theme',saved);
  const updateIcon=b=>b.textContent=document.documentElement.getAttribute('data-theme')==='dark'?'☀️':'🌙';
  toggles.forEach(updateIcon);
  toggles.forEach(btn=>{
    btn.addEventListener('click',()=>{
      const cur=document.documentElement.getAttribute('data-theme');
      const next=cur==='dark'?'light':'dark';
      document.documentElement.setAttribute('data-theme',next);
      localStorage.setItem('sunrise-theme',next);
      toggles.forEach(updateIcon);
    });
  });
})();

/* Slider */
(function(){
  const slider=qs('#home-slider'); if(!slider)return;
  const slides=qsa('.slide'); const dotsWrap=qs('#slider-dots');
  const prev=qs('.slider-prev'); const next=qs('.slider-next');
  let idx=0;

  const createDots=()=>{
    slides.forEach((_,i)=>{
      const dot=document.createElement('div'); dot.className='dot'; if(i===0) dot.classList.add('active');
      dot.addEventListener('click',()=>{showSlide(i); resetAuto();});
      dotsWrap.appendChild(dot);
    });
  }

  const showSlide=i=>{
    slides.forEach(s=>s.classList.remove('active'));
    dotsWrap.querySelectorAll('.dot').forEach(d=>d.classList.remove('active'));
    slides[i].classList.add('active');
    dotsWrap.querySelectorAll('.dot')[i].classList.add('active');
    idx=i;
  }

  const nextSlide=()=>{showSlide((idx+1)%slides.length);}
  const prevSlide=()=>{showSlide((idx-1+slides.length)%slides.length);}
  prev.addEventListener('click',prevSlide); next.addEventListener('click',nextSlide);

  let auto=setInterval(nextSlide,5000);
  const resetAuto=()=>{clearInterval(auto); auto=setInterval(nextSlide,5000);}
  createDots(); showSlide(0);
})();

/* Fade-in on scroll */
(function(){
  const faders=qsa('.fade-in');
  const appear=new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');}})
  },{threshold:0.2});
  faders.forEach(el=>appear.observe(el));
})();

/* Menu filter */
(function(){
  const grid=qs('#menu-grid'); if(!grid) return;
  const btns=qsa('.filter-btn'); btns.forEach(b=>{
    b.addEventListener('click',()=>{
      btns.forEach(bb=>bb.classList.remove('active')); b.classList.add('active');
      const cat=b.dataset.filter;
      qsa('.menu-card').forEach(c=>{
        if(cat==='all'||c.dataset.category===cat) c.style.display='block'; else c.style.display='none';
      });
    });
  });
})();

/* Favorites */
(function(){
  const favBtns=qsa('.fav-btn'); const badge=qs('#fav-badge')||qs('#fav-badge-about');
  const favs=new Set();
  favBtns.forEach(btn=>{
    btn.addEventListener('click',()=>{
      const id=btn.parentElement.dataset.id;
      if(favs.has(id)){favs.delete(id); btn.classList.remove('fav'); btn.textContent='♡';}
      else{favs.add(id); btn.classList.add('fav'); btn.textContent='❤️';}
      if(badge) badge.textContent=favs.size||'';
    });
  });
})();

/* Contact form */
(function contactForm(){
  const form = qs('.contact-form');
  if(!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    alert('Thanks! Your message was sent.');
    form.reset();
  });
})();
