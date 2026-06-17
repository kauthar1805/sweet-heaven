/* ============================================================
   SWEET HAVEN — app.js
   Full interactive functionality
   Updated: Dodoma, Tanzania — TZS currency — WhatsApp orders
            + Payment method selection (Mobile Money / Bank / Cash)
   ============================================================ */

'use strict';

// ── DOM REFERENCES ──────────────────────────────────────────
const body          = document.body;
const header        = document.getElementById('site-header');
const navToggle     = document.getElementById('nav-toggle');
const mainNav       = document.getElementById('main-nav');
const heroSlider    = document.getElementById('hero-slider');
const slides        = Array.from(document.querySelectorAll('.hero-slide'));
const dots          = Array.from(document.querySelectorAll('.dot'));
const arrowPrev     = document.getElementById('arrow-prev');
const arrowNext     = document.getElementById('arrow-next');
const progressBar   = document.getElementById('slider-progress-bar');
const catTabs       = Array.from(document.querySelectorAll('.cat-tab'));
const productPanels = Array.from(document.querySelectorAll('.product-panel'));
const ingUniverses  = Array.from(document.querySelectorAll('.ing-universe'));
const cartToast     = document.getElementById('cart-toast');
const btnWhatsApp   = document.getElementById('btn-whatsapp');
const btnSubmit     = document.getElementById('btn-submit');
const formSuccess   = document.getElementById('form-success');
const orderForm     = document.getElementById('order-form');
const btnNewOrder   = document.getElementById('btn-new-order');
const navLinks      = Array.from(document.querySelectorAll('.nav-link'));

// ── YOUR WHATSAPP NUMBER (Tanzania format, no + or spaces) ──
// Replace with your real number e.g. 255712345678
const WHATSAPP_NUMBER = '255700000000';

// ── PAYMENT METHOD INFO ──────────────────────────────────────
const PAYMENT_INFO = {
  mpesa: {
    label: 'M-Pesa',
    details: 'Piga simu *150*00# au tuma kwa nambari yetu ya M-Pesa: <strong>0700 000 000</strong>. Tumia jina lako kama kumbukumbu.'
  },
  airtel: {
    label: 'Airtel Money',
    details: 'Tuma pesa kupitia Airtel Money kwa: <strong>0684 000 000</strong>. Andika nambari yako ya agizo kama kumbukumbu.'
  },
  halopesa: {
    label: 'HaloPesa',
    details: 'Tumia HaloPesa kupeleka malipo kwa: <strong>0621 000 000</strong>. Taja jina lako kamili kwenye kumbukumbu.'
  },
  mixx: {
    label: 'Mixx by Yas',
    details: 'Lipa kupitia Mixx app kwenda nambari: <strong>0621 000 000</strong>. Tumia jina lako kama reference.'
  },
  bank: {
    label: 'Bank Transfer',
    details: '<strong>NMB Bank</strong> — Sweet Haven Ltd<br>Account: <strong>21234567890</strong><br>Branch: Dodoma. Tuma risiti yako kwa WhatsApp baada ya kulipa.'
  },
  cash: {
    label: 'Cash on Delivery',
    details: 'Utalipa pesa taslimu pale mtumaji anapofika mlangoni mwako huko Dodoma. Tafadhali kuwa na fedha halisi.'
  }
};


// ============================================================
// HERO SLIDER
// ============================================================
let currentSlide    = 0;
let sliderTimer     = null;
let progressTimer   = null;
let isTransitioning = false;
const SLIDE_DURATION = 5000;

function goToSlide(index, direction) {
  if (isTransitioning) return;
  const prev = currentSlide;
  currentSlide = (index + slides.length) % slides.length;
  if (prev === currentSlide) return;

  isTransitioning = true;

  slides[prev].classList.remove('active');
  slides[prev].classList.add('prev');
  slides[currentSlide].classList.add('active');

  dots.forEach((d, i) => {
    d.classList.toggle('active', i === currentSlide);
    d.setAttribute('aria-selected', i === currentSlide ? 'true' : 'false');
  });

  applyTheme(slides[currentSlide].dataset.theme);
  syncIngredients(slides[currentSlide].dataset.theme);

  setTimeout(() => {
    slides[prev].classList.remove('prev');
    isTransitioning = false;
  }, 900);

  resetProgress();
}

function nextSlide() { goToSlide(currentSlide + 1); }
function prevSlide() { goToSlide(currentSlide - 1); }

function startAutoPlay() {
  clearInterval(sliderTimer);
  sliderTimer = setInterval(nextSlide, SLIDE_DURATION);
  resetProgress();
}

function resetProgress() {
  progressBar.style.transition = 'none';
  progressBar.style.width = '0%';
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      progressBar.style.transition = `width ${SLIDE_DURATION}ms linear`;
      progressBar.style.width = '100%';
    });
  });
}

arrowPrev.addEventListener('click', () => { prevSlide(); startAutoPlay(); });
arrowNext.addEventListener('click', () => { nextSlide(); startAutoPlay(); });

dots.forEach((dot, i) => {
  dot.addEventListener('click', () => { goToSlide(i); startAutoPlay(); });
});

// Touch / swipe
(function() {
  let startX = 0, isDragging = false;
  heroSlider.addEventListener('touchstart', e => { startX = e.touches[0].clientX; isDragging = true; }, { passive: true });
  heroSlider.addEventListener('touchend', e => {
    if (!isDragging) return;
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 50) { dx < 0 ? nextSlide() : prevSlide(); startAutoPlay(); }
    isDragging = false;
  }, { passive: true });
  heroSlider.addEventListener('mousedown', e => { startX = e.clientX; isDragging = true; });
  heroSlider.addEventListener('mouseup', e => {
    if (!isDragging) return;
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 60) { dx < 0 ? nextSlide() : prevSlide(); startAutoPlay(); }
    isDragging = false;
  });
  heroSlider.addEventListener('mouseleave', () => { isDragging = false; });
})();

heroSlider.setAttribute('tabindex', '0');
heroSlider.addEventListener('keydown', e => {
  if (e.key === 'ArrowLeft') { prevSlide(); startAutoPlay(); }
  if (e.key === 'ArrowRight') { nextSlide(); startAutoPlay(); }
});

heroSlider.addEventListener('mouseenter', () => clearInterval(sliderTimer));
heroSlider.addEventListener('mouseleave', () => startAutoPlay());


// ============================================================
// THEME SYSTEM
// ============================================================
function applyTheme(theme) {
  body.classList.remove('theme-dessert', 'theme-juice');
  body.setAttribute('data-theme', theme);
  body.classList.add(theme === 'juice' ? 'theme-juice' : 'theme-dessert');
}

function syncIngredients(theme) {
  ingUniverses.forEach(u => {
    if (theme === 'juice') {
      u.classList.toggle('active', u.classList.contains('juice-universe'));
    } else {
      u.classList.toggle('active', u.classList.contains('dessert-universe'));
    }
  });

  if (theme === 'juice') {
    activateCategory('juices');
  } else {
    activateCategory('desserts');
  }
}


// ============================================================
// STICKY HEADER
// ============================================================
function handleScroll() {
  header.classList.toggle('scrolled', window.scrollY > 60);

  const sections = ['home', 'products', 'ingredients', 'best-sellers', 'reviews', 'contact'];
  let current = 'home';
  sections.forEach(id => {
    const el = document.getElementById(id) || document.querySelector(`#${id}, [id="${id}"]`);
    if (el && window.scrollY >= el.offsetTop - 120) current = id;
  });
  navLinks.forEach(link => {
    const href = link.getAttribute('href').replace('#', '');
    link.classList.toggle('active', href === current || (href === 'desserts' && current === 'products') || (href === 'juices' && current === 'products'));
  });
}
window.addEventListener('scroll', handleScroll, { passive: true });


// ============================================================
// MOBILE NAV TOGGLE
// ============================================================
navToggle.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', isOpen);
  body.style.overflow = isOpen ? 'hidden' : '';
});

mainNav.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
    body.style.overflow = '';
  });
});


// ============================================================
// CATEGORY TABS
// ============================================================
function activateCategory(cat) {
  catTabs.forEach(t => {
    const active = t.dataset.cat === cat;
    t.classList.toggle('active', active);
    t.setAttribute('aria-selected', active);
  });
  productPanels.forEach(p => {
    const active = p.id === `panel-${cat}`;
    p.classList.toggle('active', active);
    if (active) revealCards(p);
  });
}

catTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    activateCategory(tab.dataset.cat);
    syncIngredients(tab.dataset.cat === 'juices' ? 'juice' : 'dessert');
  });
});

function revealCards(panel) {
  const cards = panel.querySelectorAll('.product-card');
  cards.forEach((card, i) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    setTimeout(() => {
      card.style.transition = 'opacity .45s ease, transform .45s ease';
      card.style.opacity = '1';
      card.style.transform = 'translateY(0)';
    }, i * 70);
  });
}


// ============================================================
// ADD TO CART
// ============================================================
let toastTimeout;
function showToast(message) {
  cartToast.textContent = message;
  cartToast.classList.add('show');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => cartToast.classList.remove('show'), 2800);
}

document.querySelectorAll('.btn-cart').forEach(btn => {
  btn.addEventListener('click', function() {
    const card = this.closest('.product-card');
    const title = card.querySelector('.card-title').textContent;
    const price = card.querySelector('.card-price').textContent;

    this.style.transform = 'scale(.88)';
    setTimeout(() => { this.style.transform = ''; }, 180);

    showToast(`Imeongezwa: ${title} (${price})`);
  });
});

document.querySelectorAll('.btn-quick-order').forEach(btn => {
  btn.addEventListener('click', function() {
    const card = this.closest('.bs-card');
    const title = card.querySelector('.bs-title').textContent;
    const price = card.querySelector('.bs-price').textContent;
    showToast(`Agizo la haraka: ${title} (${price})`);
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
  });
});


// ============================================================
// PAYMENT METHOD SELECTION
// ============================================================
const paymentRadios = document.querySelectorAll('input[name="payment"]');
const paymentInfoBox = document.getElementById('payment-info');

paymentRadios.forEach(radio => {
  radio.addEventListener('change', function() {
    const method = PAYMENT_INFO[this.value];
    if (method && paymentInfoBox) {
      paymentInfoBox.hidden = false;
      paymentInfoBox.innerHTML = `<strong>${method.label}</strong>${method.details}`;
    }
  });
});


// ============================================================
// ORDER FORM
// ============================================================
function getFormData() {
  const paymentRadio = document.querySelector('input[name="payment"]:checked');
  return {
    name:    document.getElementById('cust-name').value.trim(),
    phone:   document.getElementById('cust-phone').value.trim(),
    product: document.getElementById('cust-product').value,
    address: document.getElementById('cust-address').value.trim(),
    notes:   document.getElementById('cust-notes').value.trim(),
    payment: paymentRadio ? paymentRadio.value : ''
  };
}

function validateForm(data) {
  if (!data.name)    { focusField('cust-name',    'Tafadhali ingiza jina lako'); return false; }
  if (!data.phone)   { focusField('cust-phone',   'Tafadhali ingiza nambari ya simu'); return false; }
  if (!data.product) { focusField('cust-product', 'Tafadhali chagua bidhaa'); return false; }
  if (!data.payment) { showToast('Tafadhali chagua njia ya malipo'); return false; }
  return true;
}

function focusField(id, msg) {
  const el = document.getElementById(id);
  el.focus();
  el.style.borderColor = '#e53935';
  el.addEventListener('input', () => { el.style.borderColor = ''; }, { once: true });
  showToast(msg);
}

function getPaymentLabel(value) {
  const labels = {
    mpesa:    'M-Pesa',
    airtel:   'Airtel Money',
    halopesa: 'HaloPesa',
    mixx:     'Mixx by Yas',
    bank:     'Bank Transfer',
    cash:     'Cash on Delivery'
  };
  return labels[value] || value;
}

function buildWhatsAppMessage(data) {
  let msg = `Habari Sweet Haven!\n\n`;
  msg += `*Agizo Jipya*\n`;
  msg += `Jina: ${data.name}\n`;
  msg += `Simu: ${data.phone}\n`;
  msg += `Bidhaa: ${data.product}\n`;
  msg += `Malipo: ${getPaymentLabel(data.payment)}\n`;
  if (data.address) msg += `Anwani: ${data.address}, Dodoma\n`;
  if (data.notes)   msg += `Maelezo: ${data.notes}\n`;
  msg += `\nAsante!`;
  return encodeURIComponent(msg);
}

if (btnWhatsApp) {
  btnWhatsApp.addEventListener('click', () => {
    const data = getFormData();
    if (!validateForm(data)) return;
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${buildWhatsAppMessage(data)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  });
}

if (btnSubmit) {
  btnSubmit.addEventListener('click', () => {
    const data = getFormData();
    if (!validateForm(data)) return;

    btnSubmit.textContent = 'Inatuma…';
    btnSubmit.disabled = true;

    // Simulate network call — also send via WhatsApp automatically
    setTimeout(() => {
      // Auto-open WhatsApp with order
      const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${buildWhatsAppMessage(data)}`;
      window.open(url, '_blank', 'noopener,noreferrer');

      orderForm.hidden = true;
      formSuccess.hidden = false;
      btnSubmit.textContent = 'Place Order';
      btnSubmit.disabled = false;
    }, 1200);
  });
}

if (btnNewOrder) {
  btnNewOrder.addEventListener('click', () => {
    formSuccess.hidden = true;
    orderForm.hidden = false;
    ['cust-name','cust-phone','cust-address','cust-notes'].forEach(id => {
      document.getElementById(id).value = '';
    });
    document.getElementById('cust-product').selectedIndex = 0;
    paymentRadios.forEach(r => { r.checked = false; });
    if (paymentInfoBox) paymentInfoBox.hidden = true;
  });
}


// ============================================================
// SCROLL REVEAL
// ============================================================
function initReveal() {
  const targets = document.querySelectorAll(
    '.product-card, .bs-card, .review-card, .info-card, .ing-card, .section-header, .reviews-summary'
  );
  targets.forEach(el => el.classList.add('reveal'));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 60);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  targets.forEach(el => observer.observe(el));
}


// ============================================================
// SMOOTH SCROLL
// ============================================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});


// ============================================================
// REDUCED MOTION
// ============================================================
function checkReducedMotion() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('.float-fruit, .float-ingredient, .float-orb, .float-badge').forEach(el => {
      el.style.animation = 'none';
    });
  }
}


// ============================================================
// INIT
// ============================================================
function init() {
  startAutoPlay();
  initReveal();
  checkReducedMotion();
  handleScroll();
  revealCards(document.querySelector('.product-panel.active'));
  console.log('Sweet Haven — Initialized | Dodoma, Tanzania');
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
