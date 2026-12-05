(function(){
  const deck=document.getElementById('deck');
  const slides=[...deck.querySelectorAll('.slide')];
  const KEY='ieb-slides-lang';
  let lang='ar';
  try{lang=localStorage.getItem(KEY)||'ar';}catch(e){}
  let i=0;
  const bar=document.getElementById('bar');
  function fit(){
    const s=Math.min(window.innerWidth/1280,window.innerHeight/720);
    deck.style.transform='scale('+s+')';
  }
  function setAll(l){
    lang=l;try{localStorage.setItem(KEY,l);}catch(e){}
    slides.forEach(s=>s.dataset.lang=l);
    document.documentElement.lang=l;
    label();
  }
  function label(){
    slides.forEach(s=>{const b=s.querySelector('.tog');if(b)b.textContent=s.dataset.lang==='ar'?'English':'العربية';});
    const g=document.getElementById('g-lang');if(g)g.textContent=lang==='ar'?'EN (all)':'عربي (الكل)';
  }
  function go(n){
    i=Math.max(0,Math.min(slides.length-1,n));
    slides.forEach((s,k)=>s.classList.toggle('active',k===i));
    bar.style.width=((i+1)/slides.length*100)+'%';
    history.replaceState(null,'','#'+(i+1));
  }
  slides.forEach((s,k)=>{
    s.dataset.lang=lang;
    const b=document.createElement('button');b.className='tog';b.type='button';
    b.title='Switch this slide between Arabic and English (T)';
    b.addEventListener('click',e=>{e.stopPropagation();s.dataset.lang=s.dataset.lang==='ar'?'en':'ar';label();});
    s.appendChild(b);
    const f=s.querySelector('.foot .n');if(f)f.textContent=(k+1)+' / '+slides.length;
  });
  document.getElementById('g-lang').addEventListener('click',()=>setAll(lang==='ar'?'en':'ar'));
  document.getElementById('g-prev').addEventListener('click',()=>go(i-1));
  document.getElementById('g-next').addEventListener('click',()=>go(i+1));
  document.getElementById('g-full').addEventListener('click',()=>{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();});
  const help=document.getElementById('help');
  document.getElementById('g-help').addEventListener('click',()=>help.classList.toggle('show'));
  help.addEventListener('click',()=>help.classList.remove('show'));
  document.addEventListener('keydown',e=>{
    if(e.target.closest('input,textarea'))return;
    const k=e.key;
    if(['ArrowRight','ArrowDown','PageDown',' ','Enter'].includes(k)){
      // in Arabic, ArrowLeft advances (reading direction); ArrowRight goes back
      if(k==='ArrowRight'&&slides[i].dataset.lang==='ar'){go(i-1);}else go(i+1);
      e.preventDefault();
    }else if(['ArrowLeft','ArrowUp','PageUp','Backspace'].includes(k)){
      if(k==='ArrowLeft'&&slides[i].dataset.lang==='ar'){go(i+1);}else go(i-1);
      e.preventDefault();
    }else if(k==='Home')go(0);else if(k==='End')go(slides.length-1);
    else if(k==='t'||k==='T'){const s=slides[i];s.dataset.lang=s.dataset.lang==='ar'?'en':'ar';label();}
    else if(k==='l'||k==='L')setAll(lang==='ar'?'en':'ar');
    else if(k==='f'||k==='F')document.getElementById('g-full').click();
    else if(k==='?'||k==='h')help.classList.toggle('show');
  });
  let x0=null;
  document.addEventListener('touchstart',e=>{x0=e.touches[0].clientX},{passive:true});
  document.addEventListener('touchend',e=>{if(x0===null)return;const dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>50){const fwd=slides[i].dataset.lang==='ar'?dx>0:dx<0;go(fwd?i+1:i-1);}x0=null;});
  window.addEventListener('resize',fit);
  fit();label();
  const h=parseInt(location.hash.slice(1),10);go(isNaN(h)?0:h-1);
})();
