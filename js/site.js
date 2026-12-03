const SCHOOL='Kindergarten';
const pages=[['Home','index.html'],['About Us','about.html'],['Our Programs','programs.html'],['Program Details','program-details.html'],['News','news.html'],['News Details','news-details.html'],['Teacher','about.html#staff'],['Teacher Details','teacher-details.html'],['Gallery','gallery.html']];
const pages2=[['Daily Plan','daily-plan.html'],['Contact','contact.html'],['Terms & Condition','#'],['Privacy Policy','#'],['Changelog','#'],['License','#'],['Styleguide','#'],['404','#']];
const li=a=>a.map(([t,h])=>`<li><a href="${h}">${t}</a></li>`).join('');
const cur=document.body.dataset.page;
const nav=(h,k)=>`<li><a href="${h}" class="${cur===k?'active':''}">${k[0].toUpperCase()+k.slice(1)}</a></li>`;
document.getElementById('header').outerHTML=`<header class="header"><div class="nav">
<a class="logo" href="index.html"><i></i>${SCHOOL}</a>
<ul class="menu" id="menu">
<li class="dd"><button type="button" aria-expanded="false">Pages</button>
<div class="mega"><ul>${li(pages)}</ul><ul>${li(pages2)}</ul><div class="ph o"><img src="images/09_contact_building.jpg" alt="Kindergarten"><a class="btn" href="contact.html">Schedule a tour</a></div></div></li>
${nav('about.html','about')}${nav('programs.html','programs')}${nav('news.html','news')}${nav('contact.html','contact')}
</ul>
<a class="btn" href="contact.html">Schedule a tour</a><button class="burger" aria-label="Menu">☰</button></div></header>`;
const links=a=>a.map(([t,h])=>`<li><a href="${h}">${t}</a></li>`).join('');
document.getElementById('footer').outerHTML=`<section class="cta"><div class="container"><div class="row"><h2>Give your child the<br>best start in life</h2><a class="btn light" href="contact.html">Schedule a tour →</a></div></div></section>
<footer class="footer"><div class="container"><div class="cols">
<div><h6>Contact</h6><p>${SCHOOL} Early Learning Center<br>14 MG Road, Indiranagar,<br>Bengaluru, Karnataka 560038<br><br>+91 80 4567 8901<br>hello@kindergarten.in</p></div>
<div><h6>Pages</h6><ul>${links([['Home','index.html'],['About Us','about.html'],['Our Programs','programs.html'],['Gallery','gallery.html'],['News','news.html']])}</ul></div>
<div><h6>Resource</h6><ul>${links([['Daily Plan','daily-plan.html'],['Contact','contact.html'],['Enrollment','contact.html'],['License','#']])}</ul></div>
<div><h6>Programs</h6><ul>${links([['Story Time','programs.html'],['Sensory Play','programs.html'],['Building Blocks','programs.html']])}</ul></div>
</div><div class="copy"><a class="logo" href="index.html"><i></i>${SCHOOL}</a><span>© ${new Date().getFullYear()} ${SCHOOL}. All Rights Reserved.</span></div></div></footer>`;
const dd=document.querySelector('.dd');
dd.querySelector('button').onclick=e=>{e.stopPropagation();const o=dd.classList.toggle('open');e.currentTarget.setAttribute('aria-expanded',o)};
document.addEventListener('click',e=>{if(!dd.contains(e.target))dd.classList.remove('open')});
document.querySelector('.burger').onclick=()=>document.getElementById('menu').classList.toggle('show');
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('in')),{threshold:.1});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
const f=document.querySelector('form');if(f)f.onsubmit=e=>{e.preventDefault();f.innerHTML='<h3>Thank you!</h3><p>We\'ll get back to you very soon.</p>'};
/* ---- improvements ---- */
const hd=document.querySelector('.header');
const fl=document.createElement('div');fl.className='float';
fl.innerHTML='<a class="wa" href="https://wa.me/919845012345?text=Hello%2C%20I%20would%20like%20to%20schedule%20a%20tour" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">💬</a><button class="up" aria-label="Back to top">↑</button>';
document.body.appendChild(fl);const up=fl.querySelector('.up');up.onclick=()=>scrollTo({top:0,behavior:'smooth'});
addEventListener('scroll',()=>{hd.classList.toggle('scrolled',scrollY>20);up.classList.toggle('show',scrollY>600)},{passive:true});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){dd.classList.remove('open');document.getElementById('menu').classList.remove('show');lb&&lb.classList.remove('on')}});
/* count-up stats */
const co=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;co.unobserve(e.target);const el=e.target,n=+el.dataset.n,s=el.dataset.s||'';let t=0;const id=setInterval(()=>{t+=n/40;if(t>=n){t=n;clearInterval(id)}el.textContent=Math.round(t)+s},30)}),{threshold:.6});
document.querySelectorAll('[data-n]').forEach(el=>co.observe(el));
/* hero video pause */
const vb=document.querySelector('.vbtn');if(vb){const v=vb.previousElementSibling;vb.onclick=()=>{if(v.paused){v.play();vb.textContent='❚❚'}else{v.pause();vb.textContent='▶'}}}
/* gallery lightbox */
const lb=document.createElement('div');lb.className='lb';lb.innerHTML='<button aria-label="Close">×</button><img alt="">';document.body.appendChild(lb);
lb.onclick=()=>lb.classList.remove('on');
document.addEventListener('click',e=>{const i=e.target.closest('.masonry img');if(i){lb.querySelector('img').src=i.src;lb.classList.add('on')}});
/* decorative doodles */
const dz=[
`<svg width="64" height="64" viewBox="0 0 64 64"><path d="M32 4l8 18 20 2-15 13 5 20-18-10-18 10 5-20L4 24l20-2z" fill="#f9e8a0" stroke="#f0c9a0" stroke-width="2" stroke-linejoin="round"/></svg>`,
`<svg width="70" height="70" viewBox="0 0 70 70"><g fill="#ecdcdc"><circle cx="35" cy="14" r="13"/><circle cx="56" cy="35" r="13"/><circle cx="35" cy="56" r="13"/><circle cx="14" cy="35" r="13"/></g><circle cx="35" cy="35" r="10" fill="#f9e8a0"/></svg>`,
`<svg width="90" height="30" viewBox="0 0 90 30"><path d="M3 20 Q15 2 27 15 T51 15 T75 15 T87 12" fill="none" stroke="#dfe6c6" stroke-width="7" stroke-linecap="round"/></svg>`,
`<svg width="56" height="56" viewBox="0 0 56 56"><circle cx="28" cy="28" r="22" fill="none" stroke="#dce4f2" stroke-width="9"/></svg>`];
const pos=[['left:8%;top:18%',0,'0s'],['right:9%;top:14%',1,'-2s'],['left:14%;bottom:12%',2,'-4s'],['right:13%;bottom:18%',3,'-1s']];
document.querySelectorAll('.hero,.page-hero').forEach(h=>pos.forEach(([p,i,d])=>{const s=document.createElement('span');s.className='doodle';s.style.cssText=p+';animation-delay:'+d;s.innerHTML=dz[i];h.appendChild(s)}));
