/* ═══════════════════════════════════════
   AYYAPPA TENT HOUSE — SHARED COMPONENTS v6
═══════════════════════════════════════ */
const SITE = {
  name: 'Ayyappa Tent House',
  tagline: 'Lighting & Decorations',
  phone1: '+91 92466 65498',
  phone2: '+91 88854 26662',
  wa: 'https://wa.me/919246665498',
  ig: 'https://www.instagram.com/ayyappa.decorators?igsh=MWtocTUwaDV0MmZ3ZA==',
  email: 'iamayyappatent@email.com',
  address: 'JNTUK Junction Road, Nagamalli Thota, Kakinada, AP 533003',
  locations: ['Kakinada (Head Office)', 'Rajahmundry (Branch Office)'],
  year: '2025'
};

const SERVICES = [
  {key:'wedding',    icon:'🏰', label:'Wedding Decorations',        page:'gallery-wedding.html'},
  {key:'led',        icon:'💡', label:'LED Lighting',                page:'gallery-led.html'},
  {key:'tent',       icon:'🎪', label:'Tent & Canopy Setup',         page:'gallery-tent.html'},
  {key:'floral',     icon:'🌸', label:'Floral Arrangements',         page:'gallery-floral.html'},
  {key:'stage',      icon:'🎭', label:'Stage Design',                page:'gallery-stage.html'},
  {key:'birthday',   icon:'🎂', label:'Birthday Events',             page:'gallery-birthday.html'},
  {key:'engagement', icon:'💍', label:'Engagement Ceremony',         page:'gallery-engagement.html'},
  {key:'corporate',  icon:'🏢', label:'Corporate Functions',         page:'gallery-corporate.html'},
  {key:'ac',         icon:'❄️', label:'Rental AC & Coolers',         page:'gallery-ac.html'},
  {key:'hall',       icon:'🏛️', label:'Function Hall Management',    page:'gallery-hall.html'},
];

const IG_SVG = `<svg class="ig-svg" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>`;

/* ─── LOGO SVG ─── */
const LOGO_SVG = `<svg viewBox="0 0 42 42" fill="none" aria-label="Ayyappa Tent House Logo">
  <circle cx="21" cy="21" r="20" stroke="#C0141C" stroke-width="1.2"/>
  <path d="M21 8 L30 28 L21 23 L12 28 Z" fill="#C0141C" opacity=".9"/>
  <circle cx="21" cy="21" r="3.5" fill="#D4A843"/>
</svg>`;

/* ─── TOPBAR ─── */
function renderTopbar() {
  return `<div class="topbar" role="banner">
    <span>📞 <b>${SITE.phone1}</b></span>
    <span style="opacity:.4;">|</span>
    <span><b>${SITE.phone2}</b></span>
    <span style="opacity:.4;">·</span>
    <span>📍 Kakinada &nbsp;|&nbsp; 📍 Rajahmundry</span>
    <a href="${SITE.ig}" target="_blank" rel="noopener" class="topbar-ig" aria-label="Follow us on Instagram">
      ${IG_SVG}<span>@ayyappa.decorators</span>
    </a>
  </div>`;
}

/* ─── NAVBAR ─── */
function renderNavbar(activePage = 'home') {
  const links = [
    {id:'home',         label:'Home',     href:'index.html'},
    {id:'about',        label:'About',    href:'index.html#about'},
    {id:'services',     label:'Services', href:'index.html#services'},
    {id:'gallery',      label:'Gallery',  href:'gallery.html'},
    {id:'testimonials', label:'Reviews',  href:'index.html#testimonials'},
  ];
  const linkHTML = links.map(l =>
    `<a href="${l.href}" class="${l.id===activePage?'active':''}">${l.label}</a>`
  ).join('');
  const mobileLinks = links.map(l =>
    `<a href="${l.href}" onclick="closeMobileMenu()">${l.label}</a>`
  ).join('');
  return `
  <nav class="navbar ${activePage!=='home'?'solid':''}" id="navbar" role="navigation" aria-label="Main navigation">
    <div class="nav-inner">
      <a href="index.html" class="nav-logo" aria-label="${SITE.name} Home">
        ${LOGO_SVG}
        <div class="nav-logo-text">
          <strong>${SITE.name}</strong>
          <span>${SITE.tagline}</span>
        </div>
      </a>
      <div class="nav-links" role="menubar">
        ${linkHTML}
        <a href="${SITE.ig}" target="_blank" rel="noopener" class="nav-ig" aria-label="Instagram">
          ${IG_SVG}
        </a>
        <a href="${SITE.wa}" target="_blank" rel="noopener" class="nav-cta" aria-label="Book Now on WhatsApp">📅 Book Now</a>
      </div>
      <button class="burger" id="burger" onclick="toggleMobileMenu()" aria-label="Toggle menu" aria-expanded="false">
        <span></span><span></span><span></span>
      </button>
    </div>
  </nav>
  <div class="mobile-menu" id="mobileMenu" role="dialog" aria-label="Mobile navigation">
    ${mobileLinks}
    <a href="${SITE.ig}" target="_blank" rel="noopener" style="display:flex;align-items:center;gap:.5rem;" onclick="closeMobileMenu()">
      ${IG_SVG} Instagram
    </a>
    <a href="${SITE.wa}" target="_blank" rel="noopener" class="m-cta" onclick="closeMobileMenu()">📅 Book Now</a>
  </div>`;
}

/* ─── TICKER ─── */
function renderTicker() {
  const items = SERVICES.map(s=>`<div class="t-item"><span class="t-dot">✦</span>${s.icon} ${s.label}</div>`).join('');
  return `<div class="ticker-wrap" aria-hidden="true"><div class="ticker-track">${items}${items}</div></div>`;
}

/* ─── FOOTER ─── */
function renderFooter() {
  const svcLinks = SERVICES.slice(0,6).map(s=>
    `<li><a href="${s.page}">→ ${s.label}</a></li>`
  ).join('');
  const locLinks = `
    <li><a href="index.html#contact">🏠 Head Office: Kakinada</a></li>
    <li><a href="index.html#contact">🏢 Branch: Rajahmundry</a></li>
    <li><a href="index.html#contact">📞 +91 92466 65498</a></li>
    <li><a href="index.html#contact">📞 +91 88854 26662</a></li>`;
  return `
  <footer class="footer" role="contentinfo">
    <div class="footer-top">
      <div class="footer-brand">
        <a href="index.html" class="nav-logo" style="display:inline-flex;" aria-label="${SITE.name}">
          <svg viewBox="0 0 42 42" fill="none" style="width:36px;height:36px;">
            <circle cx="21" cy="21" r="20" stroke="#C0141C" stroke-width="1.2"/>
            <path d="M21 8 L30 28 L21 23 L12 28 Z" fill="#C0141C" opacity=".9"/>
            <circle cx="21" cy="21" r="3.5" fill="#D4A843"/>
          </svg>
          <div class="nav-logo-text">
            <strong style="color:var(--G2);">${SITE.name}</strong>
            <span>${SITE.tagline}</span>
          </div>
        </a>
        <p>Creating extraordinary celebrations across Andhra Pradesh since 2004. Your vision, our craftsmanship.</p>
        <a href="${SITE.ig}" target="_blank" rel="noopener" class="footer-ig-btn" aria-label="Follow us on Instagram">
          ${IG_SVG} @ayyappa.decorators
        </a>
      </div>
      <div class="footer-col">
        <h4>Services</h4>
        <ul>${svcLinks}</ul>
      </div>
      <div class="footer-col">
        <h4>We Serve</h4>
        <ul>${locLinks}
          <li><a href="index.html#contact">📞 ${SITE.phone1}</a></li>
          <li><a href="index.html#contact">📞 ${SITE.phone2}</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Quick Links</h4>
        <ul>
          <li><a href="index.html">→ Home</a></li>
          <li><a href="index.html#about">→ About Us</a></li>
          <li><a href="gallery.html">→ Gallery</a></li>
          <li><a href="index.html#testimonials">→ Reviews</a></li>
          <li><a href="index.html#contact">→ Contact Us</a></li>
          <li><a href="${SITE.wa}" target="_blank">→ WhatsApp</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <p>© ${SITE.year} ${SITE.name}, Kakinada. All rights reserved.</p>
      <a href="${SITE.ig}" target="_blank" rel="noopener" class="footer-bottom-ig" aria-label="Instagram">
        ${IG_SVG} Follow on Instagram
      </a>
    </div>
  </footer>`;
}

/* ─── LIGHTBOX ─── */
let LB_IMGS=[], LB_IDX=0;
function initLightbox(images){LB_IMGS=images;}
function openLB(i){
  if(!LB_IMGS.length)return;
  LB_IDX=i;
  document.getElementById('lbImg').src=LB_IMGS[i].src;
  document.getElementById('lbCap').textContent=LB_IMGS[i].label;
  document.getElementById('lbCounter').textContent=(i+1)+' / '+LB_IMGS.length;
  document.getElementById('lbOverlay').classList.add('open');
  document.body.style.overflow='hidden';
}
function closeLB(){
  document.getElementById('lbOverlay').classList.remove('open');
  document.body.style.overflow='';
}
function lbNav(d){
  LB_IDX=(LB_IDX+d+LB_IMGS.length)%LB_IMGS.length;
  document.getElementById('lbImg').src=LB_IMGS[LB_IDX].src;
  document.getElementById('lbCounter').textContent=(LB_IDX+1)+' / '+LB_IMGS.length;
}
document.addEventListener('keydown',e=>{
  const lb=document.getElementById('lbOverlay');
  if(!lb||!lb.classList.contains('open'))return;
  if(e.key==='ArrowLeft')lbNav(-1);
  if(e.key==='ArrowRight')lbNav(1);
  if(e.key==='Escape')closeLB();
});
function renderLightbox(){
  return `<div class="lb-overlay" id="lbOverlay" onclick="closeLB()" role="dialog" aria-modal="true" aria-label="Image viewer">
    <div class="lb-content" onclick="event.stopPropagation()">
      <button class="lb-arrow" onclick="lbNav(-1)" aria-label="Previous">&#8249;</button>
      <img class="lb-img" id="lbImg" src="" alt="Gallery photo"/>
      <button class="lb-arrow" onclick="lbNav(1)" aria-label="Next">&#8250;</button>
    </div>
    <button class="lb-close" onclick="closeLB()" aria-label="Close">&#10005;</button>
    <div class="lb-caption" id="lbCap"></div>
    <div class="lb-counter" id="lbCounter"></div>
  </div>`;
}

/* ─── MOBILE MENU ─── */
function toggleMobileMenu(){
  const b=document.getElementById('burger');
  const m=document.getElementById('mobileMenu');
  b.classList.toggle('open');
  m.classList.toggle('open');
  b.setAttribute('aria-expanded', m.classList.contains('open'));
  document.body.style.overflow=m.classList.contains('open')?'hidden':'';
}
function closeMobileMenu(){
  document.getElementById('burger').classList.remove('open');
  document.getElementById('mobileMenu').classList.remove('open');
  document.getElementById('burger').setAttribute('aria-expanded','false');
  document.body.style.overflow='';
}

/* ─── SCROLL REVEAL ─── */
function initReveal(){
  if(!('IntersectionObserver' in window))return;
  const els=document.querySelectorAll('.reveal,.reveal-l,.reveal-r');
  els.forEach(el=>el.classList.add('go'));
  const obs=new IntersectionObserver(entries=>{
    entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('show');obs.unobserve(e.target);}});
  },{threshold:0,rootMargin:'0px 0px -40px 0px'});
  els.forEach(el=>obs.observe(el));
  setTimeout(()=>{
    els.forEach(el=>{if(el.getBoundingClientRect().top<window.innerHeight)el.classList.add('show');});
  },60);
}

/* ─── NAV SCROLL ─── */
function initNavScroll(){
  const nav=document.getElementById('navbar');
  if(!nav||nav.classList.contains('solid'))return;
  window.addEventListener('scroll',()=>{nav.classList.toggle('scrolled',window.scrollY>50);});
}

/* ─── COUNTERS ─── */
function initCounters(){
  const obs=new IntersectionObserver(entries=>{
    entries.forEach(e=>{
      if(e.isIntersecting&&!e.target.dataset.done){
        e.target.dataset.done='1';
        const target=parseInt(e.target.dataset.n||'0');
        const isPct=!!e.target.dataset.pct;
        let c=0;const step=target/60;
        const t=setInterval(()=>{c+=step;if(c>=target){c=target;clearInterval(t);}
          e.target.textContent=Math.floor(c)+(isPct?'%':'+');},25);
      }
    });
  },{threshold:.6});
  document.querySelectorAll('[data-n]').forEach(el=>obs.observe(el));
}

/* ─── INIT ALL ─── */
function initPage(){
  initNavScroll();
  initReveal();
  initCounters();
}
window.addEventListener('DOMContentLoaded',initPage);
