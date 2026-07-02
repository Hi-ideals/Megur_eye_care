/**
 * app.js — Main application logic for Megur Eye Care Centre
 * Handles dynamic content populating and interactive widgets
 */

document.addEventListener('DOMContentLoaded', () => {
  const s = window.SITE;
  if (!s) return;

  // ─── 1. GLOBAL DYNAMIC FIELDS (LOGO, TOPBAR & FOOTER) ───────────
  // Update all instances of logo (header, mobile, footer)
  document.querySelectorAll('.site-branding img, .mobile-brand img, .footer-logo').forEach(img => {
    img.src = s.logo;
  });

  // Topbar Contact Info
  const phoneVal = document.querySelector('.header-top-bar .contact-layout3-mid li:nth-child(1) .ci-value');
  if (phoneVal) phoneVal.innerHTML = s.topbar.phone.value;

  const addrVal = document.querySelector('.header-top-bar .contact-layout3-mid li:nth-child(2) .ci-value');
  if (addrVal) addrVal.textContent = s.topbar.address.value;

  const hrsVal = document.querySelector('.header-top-bar .contact-layout3-mid li:nth-child(3) .ci-value');
  if (hrsVal) hrsVal.textContent = s.topbar.hours.value;

  // Footer About & Info
  const footerAbout = document.querySelector('.site-footer .fw p');
  if (footerAbout) footerAbout.textContent = s.footer.about;

  const fciAddress = document.querySelector('.site-footer .fw:nth-child(4) .fci:nth-child(2) span');
  if (fciAddress) fciAddress.textContent = s.footer.contact.address;

  const fciPhone = document.querySelector('.site-footer .fw:nth-child(4) .fci:nth-child(3) span');
  if (fciPhone) fciPhone.innerHTML = s.footer.contact.phone;

  const fciEmail = document.querySelector('.site-footer .fw:nth-child(4) .fci:nth-child(4) span');
  if (fciEmail) fciEmail.innerHTML = s.footer.contact.email;

  const fciHours = document.querySelector('.site-footer .fw:nth-child(4) .fci:nth-child(5) span');
  if (fciHours) fciHours.textContent = s.footer.contact.hours;

  const footerCopy = document.querySelector('.footer-bottom p');
  if (footerCopy) footerCopy.innerHTML = s.footer.copyright;


  // ─── 2. STICKY GLASSY NAVBAR ────────────────────────────────────
  const nav = document.querySelector('.main-nav-bar');
  const scrollThreshold = 80; // Height of top bar
  
  function handleScroll() {
    if (window.scrollY > scrollThreshold) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  }
  
  if (nav) {
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check
  }


  // ─── 3. MOBILE MENU TOGGLE ─────────────────────────────────────
  const menuToggle = document.getElementById('menuToggle');
  const siteNav = document.getElementById('site-navigation');
  if (menuToggle && siteNav) {
    menuToggle.addEventListener('click', () => {
      siteNav.classList.toggle('nav-open');
      menuToggle.classList.toggle('open');
    });
  }


  // ─── 4. HOMEPAGE SPECIFIC SECTIONS ─────────────────────────────
  // Hero Slider
  const sliderTrack = document.getElementById('sliderTrack');
  if (sliderTrack) {
    sliderTrack.innerHTML = s.slider.map(sl => `
      <div class="slide" style="background-image:url('${sl.bg}')">
        <div class="slide-overlay">
          <h1 class="slide-title">${sl.title}</h1>
          <p class="slide-sub">${sl.subtitle}</p>
          <img src="${sl.nabh}" alt="NABH" class="slide-nabh" onerror="this.style.display='none'">
        </div>
      </div>
    `).join('');

    // Slider controls
    let current = 0;
    const slidesCount = s.slider.length;
    const dots = document.querySelectorAll('.sdot');
    let sliderTimer;

    function goToSlide(n) {
      current = (n + slidesCount) % slidesCount;
      sliderTrack.style.transform = `translateX(-${current * 100}%)`;
      dots.forEach((d, i) => d.classList.toggle('active', i === current));
    }

    const nextSlide = () => goToSlide(current + 1);
    const prevSlide = () => goToSlide(current - 1);
    const startSliderTimer = () => { sliderTimer = setInterval(nextSlide, 5000); };
    const resetSliderTimer = () => { clearInterval(sliderTimer); startSliderTimer(); };

    const btnNext = document.getElementById('sliderNext');
    const btnPrev = document.getElementById('sliderPrev');
    if (btnNext) btnNext.addEventListener('click', () => { nextSlide(); resetSliderTimer(); });
    if (btnPrev) btnPrev.addEventListener('click', () => { prevSlide(); resetSliderTimer(); });

    dots.forEach((d, i) => {
      d.addEventListener('click', () => { goToSlide(i); resetSliderTimer(); });
    });
    startSliderTimer();
  }

  // Welcome/About Section
  const welcomeImg = document.querySelector('.about-section .about-img-col img');
  if (welcomeImg) welcomeImg.src = s.about.img;

  const welcomeSig = document.querySelector('.about-section .about-sig img');
  if (welcomeSig) welcomeSig.src = s.about.signature;

  // Services Tab Nav & Content
  const deptNav = document.getElementById('deptNav');
  const deptContent = document.getElementById('deptContent');
  if (deptNav && deptContent) {
    deptNav.innerHTML = s.services.items.map((item, idx) => `
      <div class="dtn-item ${idx === 0 ? 'active' : ''}" data-tab="${idx}">
        <img src="${item.icon}" alt="" onerror="this.style.display='none'"> ${item.name}
      </div>
    `).join('');

    deptContent.innerHTML = s.services.items.map((item, idx) => `
      <div class="dtc-pane ${idx === 0 ? 'active' : ''}" data-pane="${idx}">
        <div class="dtc-img"><img src="${item.img}" alt="${item.name}" onerror="this.style.background='#dde'"></div>
        <div class="dtc-body">
          <h2>${item.name}</h2>
          <p>${item.description}</p>
          <div class="dtc-meta"><i class="fas fa-users"></i><div><h3>Doctors</h3><span>${item.doctors}</span></div></div>
          <a href="${item.href}" class="dtc-btn">Detail <i class="fa fa-angle-double-right"></i></a>
        </div>
      </div>
    `).join('');

    // Tab switching listener
    const navItems = document.querySelectorAll('.dtn-item');
    const panes = document.querySelectorAll('.dtc-pane');
    navItems.forEach(btn => {
      btn.addEventListener('click', () => {
        const tab = btn.getAttribute('data-tab');
        navItems.forEach(b => b.classList.remove('active'));
        panes.forEach(p => p.classList.remove('active'));
        btn.classList.add('active');
        const target = document.querySelector(`.dtc-pane[data-pane="${tab}"]`);
        if (target) target.classList.add('active');
      });
    });
  }

  // Doctors Slider
  const docTrack = document.getElementById('docTrack');
  if (docTrack) {
    docTrack.innerHTML = s.doctors.items.map(doc => {
      const socialHTML = Object.entries(doc.social || {}).map(([platform, href]) => {
        let iconClass = '';
        let type = 'fab';
        if (platform === 'facebook') iconClass = 'fa-facebook-f';
        else if (platform === 'twitter') iconClass = 'fa-twitter';
        else if (platform === 'linkedin') iconClass = 'fa-linkedin-in';
        else if (platform === 'youtube') iconClass = 'fa-youtube';
        else if (platform === 'instagram') iconClass = 'fa-instagram';
        else if (platform === 'pinterest') iconClass = 'fa-pinterest-p';
        else if (platform === 'github') iconClass = 'fa-github';
        else if (platform === 'stackoverflow') iconClass = 'fa-stack-overflow';
        else {
          iconClass = 'fa-link';
          type = 'fas';
        }
        return `<a href="${href}"><i class="${type} ${iconClass}"></i></a>`;
      }).join('');

      return `
        <div class="doc-card doc-${doc.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}">
          <div class="doc-img-wrap">
            <img src="${doc.img}" alt="${doc.name}" onerror="this.src='images/doctor-placeholder.png';this.onerror=null;">
            <div class="doc-overlay"><a href="${doc.href}"><i class="fas fa-plus"></i></a></div>
          </div>
          <div class="doc-info">
            <a href="${doc.href}" class="doc-name">${doc.name}</a>
            <p class="doc-spec">${doc.specialty}</p>
          </div>
          <div class="doc-socials">
            ${socialHTML}
          </div>
        </div>
      `;
    }).join('');

    // Slide functionality
    let currentDoc = 0;
    const cards = docTrack.querySelectorAll('.doc-card');
    
    function visibleCount() {
      const w = window.innerWidth;
      return w > 1100 ? 4 : w > 768 ? 3 : w > 480 ? 2 : 1;
    }

    function slideDocs(dir) {
      const v = visibleCount();
      const max = Math.max(0, cards.length - v);
      currentDoc = Math.max(0, Math.min(currentDoc + dir, max));
      const cardW = cards[0] ? cards[0].getBoundingClientRect().width + 20 : 305;
      docTrack.style.transform = `translateX(-${currentDoc * cardW}px)`;
    }

    const prevBtn = document.getElementById('docPrev');
    const nextBtn = document.getElementById('docNext');
    if (prevBtn) prevBtn.addEventListener('click', () => slideDocs(-1));
    if (nextBtn) nextBtn.addEventListener('click', () => slideDocs(1));

    window.addEventListener('resize', () => {
      // Recalculate and keep boundaries correct on window resize
      slideDocs(0);
    });
  }

  // Insurance Empanelment Logos Grid
  const insLogos = document.querySelector('.ins-logos');
  if (insLogos) {
    insLogos.innerHTML = s.insurance.logos.map(logo => `
      <div class="logo-cell">
        <img src="${logo}" alt="Insurance Partner" onerror="this.style.display='none';">
      </div>
    `).join('');
  }

  // Testimonials
  const testiTrack = document.getElementById('testiTrack');
  if (testiTrack) {
    testiTrack.innerHTML = s.testimonials.items.map(t => `
      <div class="testi-slide">
        <img src="${t.img}" alt="${t.name}" onerror="this.style.display='none'">
        <blockquote>${t.quote || 'We are very thankful to Megur Eye Care Centre for the excellent service provided. The doctors are highly skilled and caring.'}</blockquote>
        <h4>${t.name}</h4>
        <p>${t.role}</p>
      </div>
    `).join('');

    let currentTesti = 0;
    const testiSlides = testiTrack.querySelectorAll('.testi-slide');
    const testiCount = testiSlides.length;

    function goToTesti(n) {
      currentTesti = (n + testiCount) % testiCount;
      testiTrack.style.transform = `translateX(-${currentTesti * 100}%)`;
    }

    const testiPrev = document.getElementById('testiPrev');
    const testiNext = document.getElementById('testiNext');
    if (testiPrev) testiPrev.addEventListener('click', () => goToTesti(currentTesti - 1));
    if (testiNext) testiNext.addEventListener('click', () => goToTesti(currentTesti + 1));
    
    setInterval(() => goToTesti(currentTesti + 1), 5000);
  }


  // ─── 5. SUBPAGE SPECIFIC SECTIONS ──────────────────────────────
  // About Page (about.html)
  const pageAboutGrid = document.getElementById('about-grid-page');
  if (pageAboutGrid) {
    pageAboutGrid.innerHTML = `
      <div class="about-img-col">
        <img src="${s.about.img}" alt="About Megur Eye Care Centre" onerror="this.style.background='#eee'">
      </div>
      <div class="about-text-col">
        <h1 class="about-main-title">${s.about.title}</h1>
        <p class="about-subtitle">${s.about.subtitle}</p>
        ${s.about.body.split('\n\n').map(p => `<p>${p}</p>`).join('')}
        <div class="about-sig">
          <img src="${s.about.signature}" alt="Signature" onerror="this.style.display='none'">
        </div>
      </div>
    `;
  }

  // Doctors Page (doctors.html)
  const doctorsGrid = document.getElementById('doctors-grid');
  if (doctorsGrid) {
    doctorsGrid.innerHTML = s.doctors.items.map(doc => {
      const socialHTML = Object.entries(doc.social || {}).map(([platform, href]) => {
        let iconClass = '';
        let type = 'fab';
        if (platform === 'facebook') iconClass = 'fa-facebook-f';
        else if (platform === 'twitter') iconClass = 'fa-twitter';
        else if (platform === 'linkedin') iconClass = 'fa-linkedin-in';
        else if (platform === 'youtube') iconClass = 'fa-youtube';
        else if (platform === 'instagram') iconClass = 'fa-instagram';
        else if (platform === 'pinterest') iconClass = 'fa-pinterest-p';
        else if (platform === 'github') iconClass = 'fa-github';
        else if (platform === 'stackoverflow') iconClass = 'fa-stack-overflow';
        else {
          iconClass = 'fa-link';
          type = 'fas';
        }
        return `<a href="${href}"><i class="${type} ${iconClass}"></i></a>`;
      }).join('');

      return `
        <div class="doc-card" style="flex:none;width:auto;">
          <div class="doc-img-wrap">
            <img src="${doc.img}" alt="${doc.name}" onerror="this.src='images/doctor-placeholder.png';this.onerror=null;">
            <div class="doc-overlay"><a href="${doc.href}"><i class="fas fa-plus"></i></a></div>
          </div>
          <div class="doc-info">
            <a href="${doc.href}" class="doc-name">${doc.name}</a>
            <p class="doc-spec">${doc.specialty}</p>
          </div>
          <div class="doc-socials">${socialHTML}</div>
        </div>
      `;
    }).join('');
  }

  // Services Page (services.html)
  const servicesGrid = document.getElementById('services-grid');
  if (servicesGrid) {
    servicesGrid.innerHTML = s.services.items.map(item => `
      <div class="card-service">
        <div class="card-service-img">
          <img src="${item.img}" alt="${item.name}" onerror="this.style.background='#dde'">
        </div>
        <div class="card-service-body">
          <h3>${item.name}</h3>
          <p>${item.description}</p>
          <div style="display:flex;align-items:center;justify-content:space-between;margin-top:14px;">
            <span style="font-size:13px;color:#555;"><i class="fas fa-user-md" style="color:#29166f;margin-right:4px;"></i> ${item.doctors} Doctors</span>
            <a href="${item.href}" style="display:inline-flex;align-items:center;gap:5px;padding:8px 18px;background:#29166f;color:#fff;font-family:'Rajdhani',sans-serif;font-weight:700;border-radius:4px;font-size:14px;">Detail <i class="fa fa-angle-double-right"></i></a>
          </div>
        </div>
      </div>
    `).join('');
  }


  // ─── 6. INTERACTION CONTROLS (BACK-TO-TOP & SEARCH) ────────────
  const bttBtn = document.getElementById('bttBtn');
  if (bttBtn) {
    window.addEventListener('scroll', () => {
      bttBtn.style.display = window.scrollY > 300 ? 'flex' : 'none';
    });
    bttBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Preloader hide
  const pl = document.getElementById('preloader');
  if (pl) {
    setTimeout(() => pl.classList.add('hidden'), 500);
  }
});

// Search overlay toggle
function toggleSearch() {
  let ex = document.querySelector('.search-overlay-div');
  if (ex) { ex.remove(); return; }
  let d = document.createElement('div');
  d.className = 'search-overlay-div';
  d.style.cssText = 'position:fixed;inset:0;background:rgba(41,22,111,.93);z-index:9999;display:flex;align-items:center;justify-content:center;';
  d.innerHTML = `
    <div style="width:90%;max-width:560px;position:relative;">
      <input type="text" placeholder="Search…" autofocus style="width:100%;padding:18px 56px 18px 20px;font-size:22px;border:none;border-radius:4px;">
      <button onclick="this.closest('.search-overlay-div').remove()" style="position:absolute;right:14px;top:50%;transform:translateY(-50%);font-size:30px;background:none;border:none;cursor:pointer;color:#666;">&times;</button>
    </div>
  `;
  d.addEventListener('click', (e) => { if (e.target === d) d.remove(); });
  document.body.appendChild(d);
  d.querySelector('input').focus();
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    let d = document.querySelector('.search-overlay-div');
    if (d) d.remove();
  }
});
