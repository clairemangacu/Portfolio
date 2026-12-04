(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const bar=document.createElement('div');bar.id='scrollBar';document.body.append(bar);
const top=document.createElement('button');top.id='toTop';top.setAttribute('aria-label','Back to top');top.textContent='↑';
top.onclick=()=>scrollTo({top:0,behavior:'smooth'});document.body.append(top);
addEventListener('scroll',()=>{const h=document.documentElement,m=h.scrollHeight-innerHeight;
 bar.style.width=(m>0?scrollY/m*100:0)+'%';top.classList.toggle('show',scrollY>500)},{passive:true});
if(matchMedia('(hover:hover)').matches){const g=document.createElement('div');g.id='cursorGlow';document.body.append(g);
 addEventListener('mousemove',e=>{g.style.opacity=1;g.style.transform=`translate(${e.clientX}px,${e.clientY}px)`},{passive:true});}
const sel='.project-card,.capability-card,.cert-card,.r-project-card,.timeline-item,.edu-card,.resume-block,.skill,.stat,.expertise-section>*,.section-header,.capabilities-header';
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
$$(sel).forEach((el,i)=>{el.classList.add('reveal');el.style.transitionDelay=(i%4)*70+'ms';io.observe(el)});
if(matchMedia('(hover:hover)').matches)$$('.project-card,.capability-card,.cert-card,.stat').forEach(c=>{c.classList.add('tilt');
 c.addEventListener('mousemove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
  c.style.transform=`perspective(800px) rotateY(${x*9}deg) rotateX(${-y*9}deg) translateY(-6px)`});
 c.addEventListener('mouseleave',()=>c.style.transform='')});
// counters
const cio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;cio.unobserve(e.target);
 const n=+e.target.dataset.n,t0=performance.now();(function f(t){const p=Math.min((t-t0)/1400,1);
 e.target.textContent=Math.round(n*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)})(t0)}),{threshold:.6});
$$('[data-n]').forEach(el=>cio.observe(el));
// project filters
const grid=$('.projects-grid');if(grid){const f=document.createElement('div');f.className='filters';
 const sets={All:null,'Business Systems':['Firebase','Angular'],WordPress:['WordPress'],'Front-End':['HTML','Angular','JS'],'UI/UX':['Figma','UI/UX']};
 Object.entries(sets).forEach(([k,v],i)=>{const b=document.createElement('button');b.className='chip'+(i?'':' on');b.textContent=k;
  b.onclick=()=>{$$('.chip').forEach(c=>c.classList.remove('on'));b.classList.add('on');
   $$('.project-card').forEach(c=>{const t=c.dataset.tags.split(',');c.classList.toggle('hide',!!v&&!v.some(x=>t.includes(x)))})};f.append(b)});
 grid.before(f)}
// hero blobs
const hero=$('.hero-minimal,.projects-hero,.resume-hero,.about-section,.contact-wrapper');
if(hero){hero.style.position='relative';['a','b'].forEach(k=>{const b=document.createElement('div');b.className='blob '+k;hero.prepend(b)})}
})();
