const SCHOOL='Kindergarten';

/* ---------- custom icon set (stroke icons, no emoji) ---------- */
const ICONS={
 star:'<path d="M12 2.5l2.9 6.2 6.6.8-4.9 4.6 1.3 6.7L12 17.5 6.1 20.8l1.3-6.7L2.5 9.5l6.6-.8z" fill="currentColor" stroke="none"/>',
 sparkle:'<path d="M12 2l1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8z" fill="currentColor" stroke="none"/>',
 phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z"/>',
 mail:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M4 7l8 6 8-6"/>',
 pin:'<path d="M12 21s7-6 7-11a7 7 0 10-14 0c0 5 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
 pause:'<path d="M9 5v14M15 5v14" stroke-width="3"/>',
 play:'<path d="M8 5l11 7-11 7z" fill="currentColor"/>',
 arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',
 up:'<path d="M12 19V5M6 11l6-6 6 6"/>',
 menu:'<path d="M4 7h16M4 12h16M4 17h10"/>',
 close:'<path d="M6 6l12 12M18 6L6 18"/>',
 check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
 whatsapp:'<path d="M3 21l1.6-5A8.5 8.5 0 1112 20.5a8.4 8.4 0 01-4-1z"/><path d="M9 8.5c0 3 3 6 6 6l1-1.5-2-1-1 .8c-1-.4-2-1.4-2.4-2.4l.8-1-1-2z" fill="currentColor" stroke="none"/>',
 shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
 heart:'<path d="M12 20s-8-5-8-11a4.5 4.5 0 018-2.5A4.5 4.5 0 0120 9c0 6-8 11-8 11z"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',
 tree:'<path d="M12 21v-6"/><path d="M12 15c-4 0-6-2-6-5 0-2 1.5-3 3-3 0-2 1.5-4 3-4s3 2 3 4c1.5 0 3 1 3 3 0 3-2 5-6 5z"/>',
 book:'<path d="M4 5a2 2 0 012-2h12v16H6a2 2 0 00-2 2zM4 19V5M8 7h6"/>',
 palette:'<path d="M12 3a9 9 0 000 18c1.5 0 2-1 1.5-2s0-2 1.5-2h2a3 3 0 003-3c0-6-4-11-8-11z"/><circle cx="8" cy="11" r="1"/><circle cx="12" cy="7.5" r="1"/><circle cx="16" cy="11" r="1"/>',
 apple:'<path d="M12 8c-3-2-7 0-7 5 0 4 3 8 5 8 1 0 1.5-.5 2-.5s1 .5 2 .5c2 0 5-4 5-8 0-5-4-7-7-5z"/><path d="M12 8c0-2 1-4 3-5"/>',
 bus:'<rect x="4" y="3" width="16" height="15" rx="3"/><path d="M4 11h16M8 21v-3M16 21v-3"/><circle cx="8" cy="15" r=".6" fill="currentColor"/><circle cx="16" cy="15" r=".6" fill="currentColor"/>',
 camera:'<path d="M3 8l4-1 1-2h8l1 2 4 1v10H3z"/><circle cx="12" cy="13" r="3.5"/>',
 music:'<path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/>',
 calendar:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-4 3-6 6.5-6s6.5 2 6.5 6"/><circle cx="17" cy="9" r="2.5"/><path d="M17 14c3 0 4.5 2 4.5 5"/>',
 facebook:'<path d="M14 8h3V4h-3a4 4 0 00-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z"/>',
 instagram:'<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17" cy="7" r=".8" fill="currentColor"/>',
 youtube:'<rect x="2.5" y="6" width="19" height="12" rx="4"/><path d="M10 9.5v5l4.5-2.5z" fill="currentColor"/>',
 search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
 file:'<path d="M6 3h8l5 5v13H6z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',
 home:'<path d="M3 11l9-8 9 8M5 10v10h14V10"/>',
 leaf:'<path d="M5 19c0-9 5-14 15-14 0 10-5 15-14 15M5 19l8-8"/>',
 brain:'<path d="M9 4a3 3 0 00-3 3 3 3 0 00-2 3 3 3 0 001.5 2.5A3 3 0 006 16a3 3 0 003 4h1V4zM15 4a3 3 0 013 3 3 3 0 012 3 3 3 0 01-1.5 2.5A3 3 0 0118 16a3 3 0 01-3 4h-1V4z"/>'
};
const ic=(n,cls='')=>`<svg class="svg ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n]||''}</svg>`;
const hydrate=(root=document)=>{
 root.querySelectorAll('[data-ic]:not([data-done])').forEach(el=>{el.innerHTML=ic(el.dataset.ic);el.dataset.done=1});
 root.querySelectorAll('[data-stars]:not([data-done])').forEach(el=>{el.innerHTML=ic('star').repeat(+el.dataset.stars||5);el.dataset.done=1;el.setAttribute('role','img');el.setAttribute('aria-label','5 out of 5 stars')});
};

/* ---------- navigation data ---------- */
const colA=[['Home','index.html'],['About Us','about.html'],['Our Programs','programs.html'],['Program Details','program-details.html'],['Facilities','facilities.html'],['Teachers','teachers.html'],['Teacher Details','teacher-details.html'],['Gallery','gallery.html']];
const colB=[['Admissions','admissions.html'],['Daily Plan','daily-plan.html'],['Events','events.html'],['News','news.html'],['News Details','news-details.html'],['FAQ','faq.html'],['Careers','careers.html'],['Contact','contact.html']];
const li=a=>a.map(([t,h])=>`<li><a href="${h}">${t}</a></li>`).join('');
const cur=document.body.dataset.page;
const nav=(h,k,l)=>`<li><a href="${h}" class="${cur===k?'active':''}">${l||k[0].toUpperCase()+k.slice(1)}</a></li>`;
document.getElementById('header').outerHTML=`<header class="header"><div class="nav">
<a class="logo" href="index.html"><i></i>${SCHOOL}</a>
<ul class="menu" id="menu">
<li class="dd"><button type="button" aria-expanded="false" aria-haspopup="true">Pages</button>
<div class="mega"><div><h6>Discover</h6><ul>${li(colA)}</ul></div><div><h6>Families</h6><ul>${li(colB)}</ul></div>
<a class="mega-card" href="admissions.html"><img src="images/04_teacher_and_child.jpg" alt=""><span><b>Admissions open</b><small>2026–27 · limited seats</small></span><em data-ic="arrow"></em></a></div></li>
${nav('about.html','about')}${nav('programs.html','programs')}${nav('admissions.html','admissions')}${nav('news.html','news')}${nav('contact.html','contact')}
</ul>
<a class="btn" href="contact.html">Schedule a tour</a><button class="burger" aria-label="Menu"><span data-ic="menu"></span></button></div></header>`;
const links=a=>a.map(([t,h])=>`<li><a href="${h}">${t}</a></li>`).join('');
document.getElementById('footer').outerHTML=`<section class="cta2"><div class="container"><div class="cta2-card"><div class="cta2-txt"><span class="tag">Admissions 2026–27</span><h2>Give your child the<br>best start in life</h2><p>Come and see our classrooms, meet our teachers and watch children at play. Tours take just 30 minutes.</p><div class="cta-row"><a class="btn light" href="contact.html">Schedule a tour <span data-ic="arrow"></span></a><a class="btn ghost-w" href="admissions.html">How to apply</a></div></div><div class="cta2-img"><img src="images/10_call_to_action_banner.jpg" alt="" loading="lazy"></div></div></div></section>
<footer class="footer"><div class="container"><div class="cols">
<div><a class="logo" href="index.html"><i></i>${SCHOOL}</a><p class="addr">14 MG Road, Indiranagar,<br>Bengaluru, Karnataka 560038<br><br><a href="tel:+918045678901">+91 80 4567 8901</a><br><a href="mailto:hello@kindergarten.in">hello@kindergarten.in</a></p><div class="social"><a href="#" aria-label="Facebook" data-ic="facebook"></a><a href="#" aria-label="Instagram" data-ic="instagram"></a><a href="#" aria-label="YouTube" data-ic="youtube"></a></div></div>
<div><h6>Explore</h6><ul>${links([['Home','index.html'],['About Us','about.html'],['Programs','programs.html'],['Facilities','facilities.html'],['Teachers','teachers.html'],['Gallery','gallery.html']])}</ul></div>
<div><h6>Families</h6><ul>${links([['Admissions','admissions.html'],['Daily Plan','daily-plan.html'],['Events','events.html'],['News','news.html'],['FAQ','faq.html'],['Careers','careers.html']])}</ul></div>
<div><h6>Programs</h6><ul>${links([['Sensory Play','program-details.html'],['Building Blocks','programs.html'],['Story Time','programs.html'],['Creative Arts','programs.html']])}</ul><h6 style="margin-top:22px">Legal</h6><ul>${links([['Terms &amp; Conditions','terms.html'],['Privacy Policy','privacy.html']])}</ul></div>
</div><div class="copy"><span>© ${new Date().getFullYear()} ${SCHOOL}. All rights reserved.</span><span>Made with care in Bengaluru</span></div></div></footer>`;

/* ---------- behaviour ---------- */
const dd=document.querySelector('.dd');
dd.querySelector('button').onclick=e=>{e.stopPropagation();const o=dd.classList.toggle('open');e.currentTarget.setAttribute('aria-expanded',o)};
document.addEventListener('click',e=>{if(!dd.contains(e.target))dd.classList.remove('open')});
document.querySelector('.burger').onclick=()=>document.getElementById('menu').classList.toggle('show');
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('in')),{threshold:.1});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
const f=document.querySelector('form[data-thanks]');
if(f)f.onsubmit=e=>{e.preventDefault();f.innerHTML=`<div class="thanks">${ic('check','big')}<h3>Thank you!</h3><p>${f.dataset.thanks}</p></div>`};

const hd=document.querySelector('.header');
const fl=document.createElement('div');fl.className='float';
fl.innerHTML=`<a class="wa" href="https://wa.me/919845012345?text=Hello%2C%20I%20would%20like%20to%20schedule%20a%20tour" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">${ic('whatsapp')}</a><button class="up" aria-label="Back to top">${ic('up')}</button>`;
document.body.appendChild(fl);const up=fl.querySelector('.up');up.onclick=()=>scrollTo({top:0,behavior:'smooth'});
addEventListener('scroll',()=>{hd.classList.toggle('scrolled',scrollY>20);up.classList.toggle('show',scrollY>600)},{passive:true});

const lb=document.createElement('div');lb.className='lb';lb.innerHTML=`<button aria-label="Close">${ic('close')}</button><img alt="">`;document.body.appendChild(lb);
lb.onclick=()=>lb.classList.remove('on');
document.addEventListener('click',e=>{const i=e.target.closest('.masonry img');if(i){lb.querySelector('img').src=i.src;lb.classList.add('on')}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){dd.classList.remove('open');document.getElementById('menu').classList.remove('show');lb.classList.remove('on')}});

const co=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;co.unobserve(e.target);const el=e.target,n=+el.dataset.n,s=el.dataset.s||'';let t=0;const id=setInterval(()=>{t+=n/40;if(t>=n){t=n;clearInterval(id)}el.textContent=Math.round(t)+s},30)}),{threshold:.6});
document.querySelectorAll('[data-n]').forEach(el=>co.observe(el));
const vb=document.querySelector('.vbtn');
if(vb){const v=document.querySelector('.hero2 video, .hero video');vb.onclick=()=>{if(v.paused){v.play();vb.innerHTML=ic('pause')}else{v.pause();vb.innerHTML=ic('play')}}}

/* breadcrumbs on inner pages */
const ph=document.querySelector('.page-hero .container');
if(ph&&cur!=='home'){const t=document.title.split(' – ')[0];const c=document.createElement('nav');c.className='crumbs';c.setAttribute('aria-label','Breadcrumb');c.innerHTML=`<a href="index.html">Home</a><span>/</span><b>${t}</b>`;ph.prepend(c)}

/* hero doodles */
const dz=[
`<svg width="64" height="64" viewBox="0 0 64 64"><path d="M32 4l8 18 20 2-15 13 5 20-18-10-18 10 5-20L4 24l20-2z" fill="#f9e8a0" stroke="#f0c9a0" stroke-width="2" stroke-linejoin="round"/></svg>`,
`<svg width="70" height="70" viewBox="0 0 70 70"><g fill="#ecdcdc"><circle cx="35" cy="14" r="13"/><circle cx="56" cy="35" r="13"/><circle cx="35" cy="56" r="13"/><circle cx="14" cy="35" r="13"/></g><circle cx="35" cy="35" r="10" fill="#f9e8a0"/></svg>`,
`<svg width="90" height="30" viewBox="0 0 90 30"><path d="M3 20 Q15 2 27 15 T51 15 T75 15 T87 12" fill="none" stroke="#dfe6c6" stroke-width="7" stroke-linecap="round"/></svg>`,
`<svg width="56" height="56" viewBox="0 0 56 56"><circle cx="28" cy="28" r="22" fill="none" stroke="#dce4f2" stroke-width="9"/></svg>`];
const pos=[['left:8%;top:18%',0,'0s'],['right:9%;top:14%',1,'-2s'],['left:14%;bottom:12%',2,'-4s'],['right:13%;bottom:18%',3,'-1s']];
document.querySelectorAll('.page-hero').forEach(h=>pos.forEach(([p,i,d])=>{const s=document.createElement('span');s.className='doodle';s.style.cssText=p+';animation-delay:'+d;s.innerHTML=dz[i];h.appendChild(s)}));

/* custom file input label + FAQ/event filters live in pages; hydrate icons last */
document.querySelectorAll('input[type=file]').forEach(i=>i.addEventListener('change',()=>{const l=i.closest('.file').querySelector('.fname');l.textContent=i.files[0]?i.files[0].name:'No file chosen'}));
hydrate();
window.hydrate=hydrate;window.ic=ic;
