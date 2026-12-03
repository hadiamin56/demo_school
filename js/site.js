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
