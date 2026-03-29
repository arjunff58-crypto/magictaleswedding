/* ====================================================
   MAGIC TALES WEDDING — Main Script
   ==================================================== */

'use strict';

/* ---- IMAGE DATA ----
   All 70 photos from the assets folder, categorised.
   Filenames with spaces / special chars ‑ properly encoded where needed in src.
   We keep display captions short and elegant.
*/
const ALL_IMAGES = [
  // Aswin & Sandra engagement
  { src: "#happilyengaged #aswinsandraA love story that shines brighter with every moment! Aswin & Sandra.jpg",       caption: "Aswin & Sandra — A Love That Shines",  category: "engagement" },
  { src: "#happilyengaged #aswinsandraA love story that shines brighter with every moment! Aswin & Sandra (1).jpg",    caption: "Aswin & Sandra — Engagement",          category: "engagement" },
  { src: "#happilyengaged #aswinsandraA love story that shines brighter with every moment! Aswin & Sandra (2).jpg",    caption: "Aswin & Sandra — Golden Moments",      category: "engagement" },
  { src: "#happilyengaged #aswinsandraA love story that shines brighter with every moment! Aswin & Sandra (3).jpg",    caption: "Aswin & Sandra — Together",            category: "engagement" },

  // Alex & Varna wedding
  { src: "A Happy Wedding Tale of Alex & Varna.#happilywedded.#weddingtales #love #weddinglooks #wedmegood.jpg",       caption: "Alex & Varna — A Happy Wedding Tale",  category: "wedding" },
  { src: "A Happy Wedding Tale of Alex & Varna.#happilywedded.#weddingtales #love #weddinglooks #wedmegood (1).jpg",   caption: "Alex & Varna — Wedding Day",           category: "wedding" },
  { src: "A Happy Wedding Tale of Alex & Varna.#happilywedded.#weddingtales #love #weddinglooks #wedmegood (2).jpg",   caption: "Alex & Varna — Celebration",           category: "wedding" },
  { src: "A Happy Wedding Tale of Alex & Varna.#happilywedded.@alex.r.v.r_  @_ft.pallan_ .#wedding #weddin.jpg",      caption: "Alex & Varna — Sacred Moments",        category: "wedding" },
  { src: "A Happy Wedding Tale of Alex & Varna.#happilywedded.@alex.r.v.r_  @_ft.pallan_ .#wedding #weddin (1).jpg",  caption: "Alex & Varna — Candid Joy",            category: "wedding" },
  { src: "A Happy Wedding Tale of Alex & Varna.#happilywedded.@alex.r.v.r_  @_ft.pallan_ .#wedding #weddin (2).jpg",  caption: "Alex & Varna — Emotional Embrace",     category: "wedding" },

  // Deeksha wedding
  { src: "A wedding woven with tradition, grace, and sacred vows ✨Deeksha in her radiant red traditional s.jpg",      caption: "Deeksha — Draped in Tradition",        category: "bridal" },
  { src: "A wedding woven with tradition, grace, and sacred vows ✨Deeksha in her radiant red traditional s (1).jpg",  caption: "Deeksha — Radiant Bride",              category: "bridal" },

  // Bridal Elegance
  { src: "Bridal EleganceBride - @__.but_why.__ Photography - @magictalesweddings #weddings #bridal #brida.jpg",      caption: "Bridal Elegance — The Veil",          category: "bridal" },
  { src: "Bridal EleganceBride - @__.but_why.__ Photography - @magictalesweddings #weddings #bridal #brida (1).jpg",  caption: "Bridal Elegance — Serene",            category: "bridal" },
  { src: "Bridal EleganceBride - @__.but_why.__ Photography - @magictalesweddings #weddings #bridal #brida (2).jpg",  caption: "Bridal Elegance — Portrait",          category: "bridal" },

  // Draped in gold
  { src: "Draped in gold, adorned in tradition, and glowing with a happiness that words can barely hold th.jpg",       caption: "Draped in Gold — Glowing Bride",       category: "bridal" },
  { src: "Draped in gold, adorned in tradition, and glowing with a happiness that words can barely hold th (1).jpg",   caption: "Draped in Gold — Traditional Grace",   category: "bridal" },
  { src: "Draped in gold, adorned in tradition, and glowing with a happiness that words can barely hold th (2).jpg",   caption: "Draped in Gold — Adorned",             category: "bridal" },
  { src: "Draped in gold, adorned in tradition, and glowing with a happiness that words can barely hold th (3).jpg",   caption: "Draped in Gold — Timeless",            category: "bridal" },

  // Draped in heritage
  { src: "Draped in heritage, adorned in grace — her smile said it all. A timeless bride, captured in a mo.jpg",      caption: "Heritage & Grace — Timeless Bride",    category: "bridal" },
  { src: "Draped in heritage, adorned in grace — her smile said it all. A timeless bride, captured in a mo (1).jpg",  caption: "Heritage & Grace — Her Smile",         category: "bridal" },

  // Emiya & Jesbin
  { src: "Emiya & Jesbin ..#wedding #magictales #happygoals #emiyajesbin #elegantlove #candidconnections #.jpg",      caption: "Emiya & Jesbin — Elegant Love",        category: "wedding" },
  { src: "Emiya & Jesbin ..#wedding #magictales #happygoals #emiyajesbin #elegantlove #candidconnections # (1).jpg",  caption: "Emiya & Jesbin — Happy Goals",         category: "wedding" },
  { src: "Emiya & Jesbin..#candidmoments #magictales #magictalesweddings #weddingstories #happilyhitched #.jpg",      caption: "Emiya & Jesbin — Candid Moments",      category: "wedding" },
  { src: "Emiya & Jesbin..#candidmoments #magictales #magictalesweddings #weddingstories #happilyhitched # (1).jpg",  caption: "Emiya & Jesbin — Wedding Story",        category: "wedding" },
  { src: "Emiya & Jesbin..#candidmoments #magictales #magictalesweddings #weddingstories #happilyhitched # (2).jpg",  caption: "Emiya & Jesbin — Happily Hitched",     category: "wedding" },

  // Ajith & Riya engagement
  { src: "Engagement Stories - Ajith & Riya..For photography enquiries call-whatsapp - 9074623080...#lovea.jpg",      caption: "Ajith & Riya — Engagement Story",      category: "engagement" },
  { src: "Engagement Stories - Ajith & Riya..For photography enquiries call-whatsapp - 9074623080...#lovea (1).jpg",  caption: "Ajith & Riya — Love Affair",           category: "engagement" },
  { src: "Engagement Stories - Ajith & Riya..For photography enquiries call-whatsapp - 9074623080...#lovea (2).jpg",  caption: "Ajith & Riya — Together",              category: "engagement" },
  { src: "Engagement Stories - Ajith & Riya..For photography enquiries call-whatsapp - 9074623080...#lovea (3).jpg",  caption: "Ajith & Riya — Ring Ceremony",         category: "engagement" },

  // General engagement
  { src: "Engagement Stories.#engaged #happyengagement #engagementphotography #bestweddingphotographer #ma.jpg",      caption: "Engagement Story",                     category: "engagement" },

  // Joel & Anna
  { src: "Happily Bonded..Joel & Anna.#engaged #happilyengaged #engagementshoot #happilyeverafter #lovecou.jpg",      caption: "Joel & Anna — Happily Bonded",         category: "engagement" },

  // Vyshnav & Sibitha
  { src: "Happily Engaged - Vyshnav & Sibitha#magictales #magictalesphotography #keralaweddings #keralawed.jpg",      caption: "Vyshnav & Sibitha — Happily Engaged",  category: "engagement" },
  { src: "Happily Engaged - Vyshnav & Sibitha#magictales #magictalesphotography #keralaweddings #keralawed (1).jpg",  caption: "Vyshnav & Sibitha — Together",          category: "engagement" },

  // In every glance
  { src: "in-every-glance-01.jpg", caption: "In Every Glance — A Love Story",       category: "wedding" },
  { src: "in-every-glance-02.jpg", caption: "Every Ritual, There's Meaning",        category: "wedding" },
  { src: "in-every-glance-03.jpg", caption: "Two Souls United",                     category: "wedding" },
  { src: "in-every-glance-04.jpg", caption: "Sacred Vows",                          category: "wedding" },
  { src: "in-every-glance-05.jpg", caption: "Timeless Blessing",                    category: "wedding" },

  // Pavithra & Prithvinath prewedding
  { src: "in-your-arms-04.jpg",    caption: "Pavithra & Prithvinath — Found Home",  category: "prewedding" },
  { src: "in-your-arms-01.jpg",    caption: "Pavithra & Prithvinath — Pre-wedding", category: "prewedding" },
  { src: "in-your-arms-02.jpg",    caption: "Pavithra & Prithvinath — Together",    category: "prewedding" },
  { src: "in-your-arms-03.jpg",    caption: "Pavithra & Prithvinath — Embrace",     category: "prewedding" },

  // Midhun & Arya
  { src: "Two Hearts, One Soul, Endless Love - Wedding story of Midhun & Arya.@midhunrnaik @arya.jayapraka.jpg",     caption: "Midhun & Arya — Two Hearts, One Soul", category: "wedding" },
  { src: "Two Hearts, One Soul, Endless Love - Wedding story of Midhun & Arya.@midhunrnaik @arya.jayapraka (1).jpg", caption: "Midhun & Arya — Endless Love",         category: "wedding" },
  { src: "Two Hearts, One Soul, Endless Love - Wedding story of Midhun & Arya.@midhunrnaik @arya.jayapraka (2).jpg", caption: "Midhun & Arya — Wedding Day",           category: "wedding" },
  { src: "Two Hearts, One Soul, Endless Love - Wedding story of Midhun & Arya.@midhunrnaik @arya.jayapraka (3).jpg", caption: "Midhun & Arya — Joyful Moments",        category: "wedding" },
  { src: "Two Hearts, One Soul, Endless Love - Wedding story of Midhun & Arya.@midhunrnaik @arya.jayapraka (4).jpg", caption: "Midhun & Arya — Celebration",           category: "wedding" },

  // Feba & Nikhil
  { src: "Two Souls One Heart..Feba & Nikhil..Photography - @magictalesweddings MUA - @shoshanabyanjana .jpg",       caption: "Feba & Nikhil — Two Souls One Heart",  category: "wedding" },
  { src: "Two Souls One Heart..Feba & Nikhil..Photography - @magictalesweddings MUA - @shoshanabyanjana  (1).jpg",   caption: "Feba & Nikhil — Portrait",             category: "wedding" },

  // Kavya & Piyush
  { src: "Two souls united in love, two hearts bound by faith. Kavya & Piyush..@kavya_.shine @green.eyed_d.jpg",     caption: "Kavya & Piyush — Two Souls United",    category: "wedding" },

  // Alex & Aneeta
  { src: "Wedding Story of Alex & Aneeta@aneetababu12 @alexjohnmathews #weddingstories #weddingfilm #magic.jpg",     caption: "Alex & Aneeta — Wedding Story",        category: "wedding" },
  { src: "Wedding Story of Alex & Aneeta@aneetababu12 @alexjohnmathews #weddingstories #weddingfilm #magic (1).jpg", caption: "Alex & Aneeta — Candid Joy",           category: "wedding" },

  // Celebration / moody
  { src: "celebration-moody-01.jpg", caption: "Moody Celebration",            category: "wedding" },
  { src: "celebration-moody-02.jpg", caption: "Heartfelt Moments",            category: "wedding" },
  { src: "celebration-moody-03.jpg", caption: "Crazy Beautiful",              category: "wedding" },

  // Dream engagement
  { src: "dream-engagement-01.jpg",  caption: "A Beautiful Dream — Engaged",  category: "engagement" },
  { src: "dream-engagement-02.jpg",  caption: "Dream Engagement",             category: "engagement" },

  // Every ritual
  { src: "ritual-blessing-01.jpg",   caption: "Every Ritual — A Story",       category: "wedding" },
  { src: "ritual-blessing-02.jpg",   caption: "Every Blessing Carries Love",   category: "wedding" },
  { src: "ritual-blessing-03.jpg",   caption: "Every Smile Reflects Joy",      category: "wedding" },
  { src: "ritual-blessing-04.jpg",   caption: "Our Frame of Love",             category: "wedding" },

  // Mangalyam
  { src: "mangalyam-greeshma-sooraj-01.jpg", caption: "Mangalyam — Greeshma & Sooraj",  category: "wedding" },
  { src: "mangalyam-greeshma-sooraj-02.jpg", caption: "Mangalyam — Wedding Glimpse",    category: "wedding" },

  // Roshan & Darshana prewedding
  { src: "roshan-darshana-04.jpg",   caption: "Roshan & Darshana — Together Forever",  category: "prewedding" },
  { src: "roshan-darshana-01.jpg",   caption: "Roshan & Darshana — Pre-Wedding",       category: "prewedding" },
  { src: "roshan-darshana-02.jpg",   caption: "Roshan & Darshana — Beyond",            category: "prewedding" },
  { src: "roshan-darshana-03.jpg",   caption: "Roshan & Darshana — Forever",           category: "prewedding" },
];

/* ---- Encode filename for use as img src ---- */
function encodeSrc(filename) {
  // Use encodeURIComponent on the full filename (one flat path segment).
  // We decode forward slashes back since none exist in these filenames.
  return encodeURIComponent(filename);
}

/* ---- Hero Slideshow ---- */
function initHeroSlideshow() {
  const heroImages = ALL_IMAGES.filter(img => img.category === 'wedding').slice(0, 8);
  const container = document.getElementById('heroSlideshow');
  if (!container) return;

  heroImages.forEach((imgData, i) => {
    const slide = document.createElement('div');
    slide.className = 'hero__slide' + (i === 0 ? ' active' : '');
    const img = document.createElement('img');
    img.src = encodeSrc(imgData.src);
    img.alt = imgData.caption;
    img.loading = i === 0 ? 'eager' : 'lazy';
    slide.appendChild(img);
    container.appendChild(slide);
  });

  let current = 0;
  const slides = container.querySelectorAll('.hero__slide');

  function nextSlide() {
    slides[current].classList.remove('active');
    current = (current + 1) % slides.length;
    slides[current].classList.add('active');
  }

  setInterval(nextSlide, 5000);
}

/* ---- Section Banners background ---- */
function initBanners() {
  const bannerImages = {
    '.portfolio-banner': ALL_IMAGES.find(i => i.category === 'engagement'),
    '.services-banner':  ALL_IMAGES.find(i => i.category === 'bridal'),
    '.contact-banner':   ALL_IMAGES.find(i => i.category === 'prewedding'),
  };
  Object.entries(bannerImages).forEach(([sel, imgData]) => {
    if (!imgData) return;
    const el = document.querySelector(sel);
    if (el) el.style.backgroundImage = `url('${encodeSrc(imgData.src)}')`;
  });
}

/* ---- Curated Section (6 photos, varied categories) ---- */
function initCurated() {
  const container = document.getElementById('curatedGrid');
  if (!container) return;

  // Pick 6 best shots across categories
  const picks = [
    ALL_IMAGES.find(i => i.category === 'bridal' && i.src.includes('Draped in gold')),
    ALL_IMAGES.find(i => i.category === 'wedding' && i.src.includes('Midhun')),
    ALL_IMAGES.find(i => i.category === 'bridal' && i.src.includes('heritage')),
    ALL_IMAGES.find(i => i.category === 'prewedding' && i.src.includes('roshan-darshana')),
    ALL_IMAGES.find(i => i.category === 'wedding' && i.src.includes('Kavya')),
    ALL_IMAGES.find(i => i.category === 'engagement' && i.src.includes('Joel')),
  ].filter(Boolean);

  picks.forEach(imgData => {
    const item = document.createElement('div');
    item.className = 'curated__item reveal';
    const img = document.createElement('img');
    img.src = encodeSrc(imgData.src);
    img.alt = imgData.caption;
    img.loading = 'lazy';
    const overlay = document.createElement('div');
    overlay.className = 'curated__item__overlay';
    const label = document.createElement('span');
    label.className = 'curated__item__label';
    label.textContent = imgData.caption;
    overlay.appendChild(label);
    item.appendChild(img);
    item.appendChild(overlay);
    item.addEventListener('click', () => openLightbox(picks.indexOf(imgData), picks));
    container.appendChild(item);
  });
}

/* ---- Philosophy section image ---- */
function initPhilosophy() {
  const img = document.getElementById('philoImg');
  if (!img) return;
  const imgData = ALL_IMAGES.find(i => i.src.includes('Feba'));
  if (imgData) {
    img.src = encodeSrc(imgData.src);
    img.alt = imgData.caption;
  }
}

/* ---- Expertise section images ---- */
function initExpertise() {
  const img1 = document.getElementById('expImg1');
  const img2 = document.getElementById('expImg2');
  if (img1) {
    const d = ALL_IMAGES.find(i => i.category === 'bridal' && i.src.includes('Bridal Elegance'));
    if (d) { img1.src = encodeSrc(d.src); img1.alt = d.caption; }
  }
  if (img2) {
    const d = ALL_IMAGES.find(i => i.src.includes('mangalyam-greeshma-sooraj-02'));
    if (d) { img2.src = encodeSrc(d.src); img2.alt = d.caption; }
  }
}

/* ---- Portfolio Grid ---- */
let lightboxImages = [...ALL_IMAGES];

function initPortfolio() {
  const grid = document.getElementById('portfolioGrid');
  if (!grid) return;
  renderPortfolio('all', grid);

  // Filter buttons
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      renderPortfolio(filter, grid);
    });
  });
}

function renderPortfolio(filter, grid) {
  grid.innerHTML = '';
  const filtered = filter === 'all' ? ALL_IMAGES : ALL_IMAGES.filter(i => i.category === filter);
  lightboxImages = filtered;

  filtered.forEach((imgData, idx) => {
    const item = document.createElement('div');
    item.className = 'portfolio__item';
    const img = document.createElement('img');
    img.src = encodeSrc(imgData.src);
    img.alt = imgData.caption;
    img.loading = 'lazy';

    const overlay = document.createElement('div');
    overlay.className = 'portfolio__item__overlay';
    const label = document.createElement('span');
    label.className = 'portfolio__item__label';
    label.textContent = imgData.caption;
    overlay.appendChild(label);

    item.appendChild(img);
    item.appendChild(overlay);
    item.addEventListener('click', () => openLightbox(idx, filtered));
    grid.appendChild(item);
  });
}

/* ---- Lightbox ---- */
let currentLbIndex = 0;
let currentLbImages = [];

function openLightbox(index, images) {
  currentLbIndex = index;
  currentLbImages = images;
  updateLightbox();
  document.getElementById('lightbox').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow = '';
}

function updateLightbox() {
  const imgData = currentLbImages[currentLbIndex];
  if (!imgData) return;
  const img = document.getElementById('lbImg');
  img.src = encodeSrc(imgData.src);
  img.alt = imgData.caption;
  document.getElementById('lbCaption').textContent = imgData.caption;
}

function initLightbox() {
  document.getElementById('lbClose').addEventListener('click', closeLightbox);
  document.getElementById('lightbox').addEventListener('click', e => {
    if (e.target === e.currentTarget) closeLightbox();
  });
  document.getElementById('lbPrev').addEventListener('click', () => {
    currentLbIndex = (currentLbIndex - 1 + currentLbImages.length) % currentLbImages.length;
    updateLightbox();
  });
  document.getElementById('lbNext').addEventListener('click', () => {
    currentLbIndex = (currentLbIndex + 1) % currentLbImages.length;
    updateLightbox();
  });
  document.addEventListener('keydown', e => {
    const lb = document.getElementById('lightbox');
    if (!lb.classList.contains('open')) return;
    if (e.key === 'ArrowLeft') { currentLbIndex = (currentLbIndex - 1 + currentLbImages.length) % currentLbImages.length; updateLightbox(); }
    if (e.key === 'ArrowRight') { currentLbIndex = (currentLbIndex + 1) % currentLbImages.length; updateLightbox(); }
    if (e.key === 'Escape') closeLightbox();
  });
}

/* ---- Navigation ---- */
function initNav() {
  const nav = document.getElementById('mainNav');
  const burger = document.getElementById('navBurger');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileClose = document.getElementById('mobileMenuClose');
  const mobileLinks = document.querySelectorAll('.mobile-menu__link');

  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  });

  burger.addEventListener('click', () => mobileMenu.classList.add('open'));
  mobileClose.addEventListener('click', () => mobileMenu.classList.remove('open'));
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => mobileMenu.classList.remove('open'));
  });
}

/* ---- Scroll Reveal ---- */
function initReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  const addReveal = (selector) => {
    document.querySelectorAll(selector).forEach(el => {
      el.classList.add('reveal');
      observer.observe(el);
    });
  };

  addReveal('.service-card');
  addReveal('.expertise__card');
  addReveal('.journey__step');
  addReveal('.contact__info');
  addReveal('.contact__form');
  addReveal('.philosophy__image-wrap');
  addReveal('.philosophy__text');
  addReveal('.stat');

  // Also observe any .reveal already in DOM
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

/* ---- Contact Form ---- */
function initContactForm() {
  const form      = document.getElementById('contactForm');
  const success   = document.getElementById('formSuccess');
  const submitBtn = document.getElementById('formSubmitBtn');
  if (!form) return;

  // Inline validation — highlights empty required fields in red
  function markInvalid(input) {
    input.style.borderColor = '#e74c3c';
    input.style.boxShadow   = '0 0 0 3px rgba(231,76,60,0.15)';
  }
  function markValid(input) {
    input.style.borderColor = '';
    input.style.boxShadow   = '';
  }

  // Clear error on typing
  ['fname', 'fphone', 'femail'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('input', () => markValid(el));
  });

  form.addEventListener('submit', e => {
    e.preventDefault();

    // Collect all form fields
    const nameEl    = document.getElementById('fname');
    const phoneEl   = document.getElementById('fphone');
    const emailEl   = document.getElementById('femail');
    const dateEl    = document.getElementById('fdate');
    const locEl     = document.getElementById('flocation');
    const serviceEl = document.getElementById('fservice');
    const msgEl     = document.getElementById('fmessage');

    const name    = nameEl.value.trim();
    const phone   = phoneEl.value.trim();
    const email   = emailEl.value.trim();
    const date    = dateEl.value;
    const loc     = locEl.value;
    const service = serviceEl.value;
    const message = msgEl.value.trim();

    // Validate required fields
    let valid = true;
    if (!name)  { markInvalid(nameEl);  valid = false; }
    if (!phone) { markInvalid(phoneEl); valid = false; }
    if (!email) { markInvalid(emailEl); valid = false; }
    if (!valid) {
      (!name ? nameEl : !phone ? phoneEl : emailEl).focus();
      return;
    }

    // Build rich WhatsApp message with all form data
    const waMsg =
`✨ *New Enquiry — Magic Tales Wedding* ✨

👤 *Name:* ${name}
📱 *Phone / WhatsApp:* ${phone}
📧 *Email:* ${email}
📅 *Wedding Date:* ${date || 'Not specified'}
📍 *Location:* ${loc || 'Not specified'}
🎬 *Service Required:* ${service || 'Not specified'}
💬 *Message:*
${message || '(No additional message)'}

—
Sent via Magic Tales Wedding website`;

    const waUrl = 'https://wa.me/919074623080?text=' + encodeURIComponent(waMsg);

    // Use hidden anchor click — reliably bypasses popup blockers
    const anchor = document.createElement('a');
    anchor.href   = waUrl;
    anchor.target = '_blank';
    anchor.rel    = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);

    // Success feedback
    success.classList.add('show');
    if (submitBtn) {
      submitBtn.textContent = '✅ Enquiry Sent!';
      submitBtn.disabled    = true;
    }
    form.reset();

    setTimeout(() => {
      success.classList.remove('show');
      if (submitBtn) {
        submitBtn.textContent = 'Send Enquiry';
        submitBtn.disabled    = false;
      }
    }, 7000);
  });
}

/* ---- Hero scroll button ---- */
function initHeroScroll() {
  const btn = document.getElementById('heroScroll');
  if (btn) {
    btn.addEventListener('click', () => {
      document.getElementById('curated').scrollIntoView({ behavior: 'smooth' });
    });
  }
}

/* ---- Smooth anchor scrolling ---- */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

/* ---- Init ---- */
document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initHeroSlideshow();
  initBanners();
  initCurated();
  initPhilosophy();
  initExpertise();
  initPortfolio();
  initLightbox();
  initContactForm();
  initHeroScroll();
  initSmoothScroll();
  // Delay reveal init so DOM is fully painted
  setTimeout(initReveal, 100);
});
