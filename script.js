(()=>{
const d=document,rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
// intro: homepage only, once per session, 2.5 s max, click/key skips, removed under reduced motion
const boot=d.querySelector('.boot'),KEY='rgw-boot';
if(boot&&!rm&&!sessionStorage.getItem(KEY)){
  sessionStorage.setItem(KEY,'1');boot.hidden=false;
  const done=()=>{boot.classList.add('out');setTimeout(()=>boot.remove(),500);removeEventListener('keydown',done)};
  boot.addEventListener('click',done);addEventListener('keydown',done);setTimeout(done,2300);
}else if(boot){boot.remove()}
// scroll meter
const root=d.documentElement;let tick=false;
const onS=()=>{if(tick)return;tick=true;requestAnimationFrame(()=>{const h=root.scrollHeight-innerHeight;root.style.setProperty('--sp',h>0?Math.min(1,scrollY/h):0);tick=false})};
addEventListener('scroll',onS,{passive:true});onS();
// mobile menu
const bg=d.querySelector('.burger'),menu=d.querySelector('.menu');
if(bg){bg.addEventListener('click',()=>{const o=bg.getAttribute('aria-expanded')==='true';bg.setAttribute('aria-expanded',!o);menu.classList.toggle('open',!o);d.body.style.overflow=o?'':'hidden'});
 addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.classList.contains('open')){bg.click();bg.focus()}})}
// dropdown: hover, keyboard focus and tap/click; Esc closes and returns focus
d.querySelectorAll('.dd').forEach(dd=>{
  const btn=dd.querySelector('.dd-btn');if(!btn)return;const hov=matchMedia('(hover:hover) and (min-width:1021px)');
  const set=o=>{if(o)dd.setAttribute('data-open','');else dd.removeAttribute('data-open');btn.setAttribute('aria-expanded',o)};
  btn.addEventListener('click',e=>{e.stopPropagation();set(!dd.hasAttribute('data-open'))});
  dd.addEventListener('mouseenter',()=>{if(hov.matches)set(true)});
  dd.addEventListener('mouseleave',()=>{if(hov.matches)set(false)});
  dd.addEventListener('focusin',()=>{if(hov.matches)set(true)});
  dd.addEventListener('focusout',e=>{if(!dd.contains(e.relatedTarget))set(false)});
  dd.addEventListener('keydown',e=>{if(e.key==='Escape'&&dd.hasAttribute('data-open')){set(false);btn.focus();e.stopPropagation()}});
  d.addEventListener('click',e=>{if(!dd.contains(e.target))set(false)});
});
// reveal
const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target)}}),{threshold:.12,rootMargin:'0px 0px -40px 0px'});
d.querySelectorAll('[data-r]').forEach(el=>rm?el.classList.add('in'):io.observe(el));
// odometer counters (land exactly on data-v)
const odo=el=>{const v=el.dataset.v;el.textContent='';[...v].forEach(ch=>{if(/\d/.test(ch)){const c=d.createElement('span');c.className='col';for(let i=0;i<=9;i++){const s=d.createElement('span');s.textContent=i;c.appendChild(s)}el.appendChild(c);const go=()=>c.style.transform='translateY(-'+ch+'em)';rm?go():el._go=(el._go||[]).concat(go)}else{const s=d.createElement('span');s.textContent=ch;el.appendChild(s)}})};
const oio=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){(en.target._go||[]).forEach((f,i)=>setTimeout(f,i*120));oio.unobserve(en.target)}}),{threshold:.4});
d.querySelectorAll('.odo').forEach(el=>{odo(el);if(!rm)oio.observe(el)});

// ===== Sydonie concept JS =====
const fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
// nav: nothing extra. Split hero letters
d.querySelectorAll('.sp').forEach(el=>{const t=el.textContent;el.textContent='';let i=0;t.split(' ').forEach((w,wi,arr)=>{const ws=d.createElement('span');ws.style.whiteSpace='nowrap';[...w].forEach(c=>{const s=d.createElement('span');s.className='ch';s.textContent=c;s.style.animationDelay=(rm?0:(.35+i++*0.05))+'s';ws.appendChild(s)});el.appendChild(ws);if(wi<arr.length-1)el.appendChild(d.createTextNode(' '))})});
// candlelight motes
const cv=d.querySelector('.motes');
if(cv){const cx=cv.getContext('2d');let W,H,P=[],vis=true,dpr=Math.min(2,devicePixelRatio||1);
 const rs=()=>{W=cv.clientWidth;H=cv.clientHeight;cv.width=W*dpr;cv.height=H*dpr;cx.setTransform(dpr,0,0,dpr,0,0);const n=Math.min(70,Math.round(W*H/22000));P=Array.from({length:n},()=>({x:Math.random()*W,y:Math.random()*H,r:.6+Math.random()*2,v:.15+Math.random()*.45,a:Math.random()*6.28}))};
 const draw=()=>{cx.clearRect(0,0,W,H);P.forEach(p=>{const g=.35+.35*Math.sin(p.a);cx.beginPath();cx.fillStyle='rgba(255,222,160,'+g+')';cx.shadowColor='rgba(255,200,120,.8)';cx.shadowBlur=8;cx.arc(p.x,p.y,p.r,0,6.28);cx.fill()})};
 const step=()=>{if(vis&&!d.hidden){P.forEach(p=>{p.y-=p.v;p.x+=Math.sin(p.a)*.25;p.a+=.02;if(p.y<-5){p.y=H+5;p.x=Math.random()*W}});draw()}requestAnimationFrame(step)};
 rs();addEventListener('resize',rs);new IntersectionObserver(es=>vis=es[0].isIntersecting).observe(cv);
 if(rm)draw();else step();}
// arch carousel
d.querySelectorAll('.ac').forEach(ac=>{const sl=[...ac.querySelectorAll('.ac-slide')],dots=[...ac.querySelectorAll('.ac-dots i')],lt=ac.querySelector('.ac-light'),live=ac.querySelector('.ac-live');let i=0,paused=false;
 const go=n=>{sl[i].classList.remove('on');dots[i]&&dots[i].classList.remove('on');i=(n+sl.length)%sl.length;const im=sl[i].querySelector('img');im.loading='eager';sl[i].classList.add('on');dots[i]&&dots[i].classList.add('on');if(lt&&!rm){lt.classList.remove('go');void lt.offsetWidth;lt.classList.add('go')}if(live)live.textContent='Photo '+(i+1)+' of '+sl.length+': '+im.alt;
  const nx=sl[(i+1)%sl.length].querySelector('img');nx.loading='eager'};
 dots[0]&&dots[0].classList.add('on');
 ac.querySelector('.ac-prev').onclick=()=>go(i-1);ac.querySelector('.ac-next').onclick=()=>go(i+1);
 ac.addEventListener('mouseenter',()=>paused=true);ac.addEventListener('mouseleave',()=>paused=false);ac.addEventListener('focusin',()=>paused=true);ac.addEventListener('focusout',()=>paused=false);
 if(!rm)setInterval(()=>{if(!paused&&!d.hidden)go(i+1)},5200)});
// vellum blueprint/today
d.querySelectorAll('.vellum').forEach(v=>{const bs=[...v.querySelectorAll('.vel-tabs button')];bs.forEach(b=>b.onclick=()=>{v.dataset.state=b.dataset.v;bs.forEach(x=>x.setAttribute('aria-pressed',x===b))})});
// guest book carousel
d.querySelectorAll('.gb').forEach(gb=>{const tr=gb.querySelector('.gb-track'),n=tr.children.length,ct=gb.querySelector('.gb-count');let i=0,paused=false;
 const go=k=>{i=(k+n)%n;tr.style.transform='translateX(-'+(i*100)+'%)';ct.textContent=(i+1)+' / '+n;[...tr.children].forEach((c,j)=>c.setAttribute('aria-hidden',j!==i))};go(0);
 gb.querySelector('.gb-prev').onclick=()=>go(i-1);gb.querySelector('.gb-next').onclick=()=>go(i+1);
 ['mouseenter','focusin'].forEach(ev=>gb.addEventListener(ev,()=>paused=true));['mouseleave','focusout'].forEach(ev=>gb.addEventListener(ev,()=>paused=false));
 let sx=null;tr.addEventListener('touchstart',e=>sx=e.touches[0].clientX,{passive:true});tr.addEventListener('touchend',e=>{if(sx===null)return;const dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>40)go(i+(dx<0?1:-1));sx=null});
 if(!rm)setInterval(()=>{if(!paused&&!d.hidden)go(i+1)},7500)});
// vine timeline
const vw=d.querySelector('.vine-wrap');
if(vw){const f=()=>{const r=vw.getBoundingClientRect();const p=Math.max(0,Math.min(1,(innerHeight*.75-r.top)/r.height));vw.style.setProperty('--vp',rm?1:p)};addEventListener('scroll',f,{passive:true});f()}
// tabs (estate spaces)
d.querySelectorAll('[role=tablist]').forEach(tl=>{const tabs=[...tl.querySelectorAll('[role=tab]')];
 const sel=t=>{tabs.forEach(x=>{const on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;const p=d.getElementById(x.getAttribute('aria-controls'));p.hidden=!on;if(on)p.querySelectorAll('img').forEach(im=>im.loading='eager')})};
 tabs.forEach((t,k)=>{t.onclick=()=>sel(t);t.addEventListener('keydown',e=>{let j=null;if(e.key==='ArrowDown'||e.key==='ArrowRight')j=k+1;if(e.key==='ArrowUp'||e.key==='ArrowLeft')j=k-1;if(e.key==='Home')j=0;if(e.key==='End')j=tabs.length-1;if(j!==null){e.preventDefault();const nt=tabs[(j+tabs.length)%tabs.length];sel(nt);nt.focus()}})})});
// gallery filters
const gf=d.querySelector('.gfilt');
if(gf){const bs=[...gf.querySelectorAll('button')],tiles=[...d.querySelectorAll('.gal .pg-tile')];bs.forEach(b=>b.onclick=()=>{bs.forEach(x=>x.setAttribute('aria-pressed',x===b));tiles.forEach(t=>t.hidden=!(b.dataset.f==='all'||t.dataset.cat===b.dataset.f))})}
// lightbox (keyboard, swipe, focus trap)
const lb=d.querySelector('.lb');
if(lb){const li=lb.querySelector('img');let list=[],k=0,last=null;
 const vis=()=>[...d.querySelectorAll('.pg-tile[data-full]')].filter(t=>!t.hidden&&t.offsetParent!==null);
 const show=j=>{k=(j+list.length)%list.length;const t=list[k];li.src=t.dataset.full;li.alt=(t.querySelector('img')||{}).alt||''};
 const open=t=>{list=vis();last=t;lb.hidden=false;d.body.style.overflow='hidden';show(list.indexOf(t));lb.querySelector('.lb-x').focus()};
 const close=()=>{lb.hidden=true;d.body.style.overflow='';last&&last.focus()};
 d.addEventListener('click',e=>{const t=e.target.closest('.pg-tile[data-full]');if(t){e.preventDefault();open(t)}});
 lb.querySelector('.lb-x').onclick=close;lb.querySelector('.lb-p').onclick=()=>show(k-1);lb.querySelector('.lb-n').onclick=()=>show(k+1);
 lb.addEventListener('click',e=>{if(e.target===lb)close()});
 d.addEventListener('keydown',e=>{if(lb.hidden)return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')show(k-1);if(e.key==='ArrowRight')show(k+1);
  if(e.key==='Tab'){const f=[...lb.querySelectorAll('button')];const a=f.indexOf(d.activeElement);e.preventDefault();f[(a+(e.shiftKey?-1:1)+f.length)%f.length].focus()}});
 let sx=null;lb.addEventListener('touchstart',e=>sx=e.touches[0].clientX,{passive:true});lb.addEventListener('touchend',e=>{if(sx===null)return;const dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>40)show(k+(dx<0?1:-1));sx=null})}
// invitation estimator -> mailto
const inv=d.querySelector('form.invite');
if(inv){const $=n=>inv.elements[n],fmt=v=>'$'+v.toLocaleString('en-US'),rows=inv.querySelector('.inv-rows'),sum=inv.querySelector('.inv-sum'),us=inv.querySelector('.inv-usual'),go=inv.querySelector('.g-out');
 const calc=()=>{const peak=$('season').value==='peak',g=+$('guests').value,fee=peak?8500:7200;let t=fee;const L=[[(peak?'Peak':'Off-peak')+' site fee, starting',fee]];
  if($('bar').checked){L.push(['Bar service, '+g+' guests × $28',g*28]);t+=g*28}
  if($('tent').checked){L.push(['Tent (plus tax)',1800]);t+=1800}
  if($('lights').checked){L.push(['Market lighting, center',350]);t+=350}
  go.textContent=g;rows.innerHTML=L.map(r=>'<div><span>'+r[0]+'</span><span>'+fmt(r[1])+'</span></div>').join('');sum.textContent=fmt(t);
  us.textContent='Couples usually spend '+(peak?'$9,000':'$7,800')+' in '+(peak?'peak':'off-peak')+' season.';return {peak,g,t,L}};
 inv.addEventListener('input',calc);calc();
 inv.addEventListener('submit',e=>{e.preventDefault();const c=calc();inv.classList.add('sealed');
  const body='Hello Sydonie Mansion,\n\nI would love to receive the pricing brochure and schedule a tour.\n\nName: '+($('who').value||'')+'\nEvent: '+$('event').value+'\nPreferred date: '+($('date').value||'flexible')+'\nGuests: '+c.g+'\nSeason: '+(c.peak?'Peak':'Off-peak')+'\n\nMy estimate:\n'+c.L.map(r=>'- '+r[0]+': '+fmt(r[1])).join('\n')+'\nStarting estimate: '+fmt(c.t)+'\n\nThank you!';
  setTimeout(()=>{location.href='mailto:weddings@sydoniemansion.com?subject='+encodeURIComponent('Wedding inquiry: '+$('event').value)+'&body='+encodeURIComponent(body)},rm?0:650)})}
const qf=d.querySelector('form.quick');
if(qf){qf.addEventListener('submit',e=>{e.preventDefault();const v=n=>qf.elements[n].value;const to=v('t')==='Historic tour'?'tours@sydoniemansion.com':'weddings@sydoniemansion.com';
 location.href='mailto:'+to+'?subject='+encodeURIComponent(v('t')+' inquiry')+'&body='+encodeURIComponent('Name: '+v('n')+'\nEvent: '+v('t')+'\nDate: '+(v('d')||'flexible')+'\nGuests: '+(v('g')||'')+'\n\n'+v('m'))})}
// magnetic buttons (hover devices only)
if(fine&&!rm)d.querySelectorAll('.hero .btn,.cta-band .btn').forEach(b=>{b.addEventListener('mousemove',e=>{const r=b.getBoundingClientRect();b.style.transform='translate('+((e.clientX-r.left-r.width/2)*.18)+'px,'+((e.clientY-r.top-r.height/2)*.25)+'px)'});b.addEventListener('mouseleave',()=>b.style.transform='')});
})();
