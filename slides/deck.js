(function(){
  const deck=document.getElementById('deck');
  const slides=[...deck.querySelectorAll('.slide')];
  const KEY='ieb-slides-lang', MODES=['ar','bi','en'];
  const LABEL={ar:'عربي',bi:'عربي + EN',en:'English'};
  let lang='ar';
  try{const v=localStorage.getItem(KEY);if(MODES.includes(v))lang=v;}catch(e){}
  const q=new URLSearchParams(location.search).get('lang');if(MODES.includes(q))lang=q;
  let i=0;
  const bar=document.getElementById('bar');
  function fit(){const s=Math.min(window.innerWidth/1280,window.innerHeight/720);deck.style.transform='scale('+s+')';}
  function setAll(l){
    lang=l;try{localStorage.setItem(KEY,l);}catch(e){}
    slides.forEach(s=>{s.dataset.lang=l;s.querySelectorAll('.seg button').forEach(b=>b.classList.toggle('on',b.dataset.m===l));});
    document.documentElement.lang=l==='en'?'en':'ar';
  }
  function go(n){
    i=Math.max(0,Math.min(slides.length-1,n));
    slides.forEach((s,k)=>s.classList.toggle('active',k===i));
    bar.style.width=((i+1)/slides.length*100)+'%';
    history.replaceState(null,'','#'+(i+1)+location.search.replace(/^\?/,'?'));
  }
  slides.forEach((s,k)=>{
    const seg=document.createElement('div');seg.className='seg';
    MODES.forEach(m=>{const b=document.createElement('button');b.type='button';b.dataset.m=m;b.textContent=LABEL[m];
      b.addEventListener('click',e=>{e.stopPropagation();setAll(m);});seg.appendChild(b);});
    s.appendChild(seg);
    const f=s.querySelector('.foot .n');if(f)f.textContent=(k+1)+' / '+slides.length;
  });
  function cycle(){setAll(MODES[(MODES.indexOf(lang)+1)%MODES.length]);}
  function pdf(){window.print();}
  document.getElementById('g-pdf').addEventListener('click',pdf);
  document.getElementById('g-prev').addEventListener('click',()=>go(i-1));
  document.getElementById('g-next').addEventListener('click',()=>go(i+1));
  document.getElementById('g-full').addEventListener('click',()=>{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();});
  const help=document.getElementById('help');
  document.getElementById('g-help').addEventListener('click',()=>help.classList.toggle('show'));
  help.addEventListener('click',()=>help.classList.remove('show'));
  document.addEventListener('keydown',e=>{
    if(e.ctrlKey||e.metaKey||e.altKey)return;
    const k=e.key, rtl=lang!=='en';
    if(['ArrowDown','PageDown',' ','Enter'].includes(k)||(k==='ArrowRight'&&!rtl)||(k==='ArrowLeft'&&rtl)){go(i+1);e.preventDefault();}
    else if(['ArrowUp','PageUp','Backspace'].includes(k)||(k==='ArrowLeft'&&!rtl)||(k==='ArrowRight'&&rtl)){go(i-1);e.preventDefault();}
    else if(k==='Home')go(0);else if(k==='End')go(slides.length-1);
    else if('tTlL'.includes(k))cycle();
    else if('pP'.includes(k))pdf();
    else if('fF'.includes(k))document.getElementById('g-full').click();
    else if(k==='?'||k==='h')help.classList.toggle('show');
  });
  let x0=null;
  document.addEventListener('touchstart',e=>{x0=e.touches[0].clientX},{passive:true});
  document.addEventListener('touchend',e=>{if(x0===null)return;const dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>50){const fwd=lang!=='en'?dx>0:dx<0;go(fwd?i+1:i-1);}x0=null;});
  window.addEventListener('resize',fit);
  fit();setAll(lang);
  const h=parseInt(location.hash.slice(1),10);go(isNaN(h)?0:h-1);
})();
