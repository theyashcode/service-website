// ===== Website Opening Shutter =====

const introShutter = document.getElementById("introShutter");
const openWebsiteBtn = document.getElementById("openWebsite");
const shutterLines = document.getElementById("shutterLines");

if (introShutter && shutterLines) {

    for (let i = 0; i < 12; i++) {
        const slat = document.createElement("div");
        slat.className = "shutter-slat";
        shutterLines.appendChild(slat);
    }

    document.body.style.overflow = "hidden";
}

openWebsiteBtn?.addEventListener("click", () => {

    introShutter.classList.add("opening");

    setTimeout(() => {
        introShutter.classList.add("finished");
        document.body.style.overflow = "";
    }, 1500);

});
const burger = document.querySelector('.burger');
const nav = document.querySelector('.site-nav');
const overlay = document.querySelector('.nav-overlay');

function closeNav() {
  burger?.classList.remove('open');
  nav?.classList.remove('open');
  overlay?.classList.remove('show');
}

burger?.addEventListener('click', () => {
  burger.classList.toggle('open');
  nav.classList.toggle('open');
  overlay.classList.toggle('show');
});
overlay?.addEventListener('click', closeNav);
document.querySelectorAll('.site-nav a').forEach(a => a.addEventListener('click', closeNav));

// ===== Mark active nav link =====
(function markActive() {
  const current = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.site-nav a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === current) a.classList.add('active');
  });
})();

// ===== Scroll reveal =====
const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, {threshold: 0.15});
  revealEls.forEach(el => io.observe(el));
} else {
  revealEls.forEach(el => el.classList.add('in'));
}

// ===== Tabs (We Love Our Work) =====
document.querySelectorAll('.tab li[data-tab]').forEach(li => {
  li.addEventListener('click', (e) => {
    e.preventDefault();
    document.querySelectorAll('.tab li[data-tab]').forEach(el => el.classList.remove('active'));
    li.classList.add('active');
  });
});

// ===== Back to top =====
const toTop = document.querySelector('.to-top');
window.addEventListener('scroll', () => {
  if (window.scrollY > 400) toTop?.classList.add('show');
  else toTop?.classList.remove('show');
});
toTop?.addEventListener('click', () => window.scrollTo({top: 0, behavior: 'smooth'}));

// ===== Contact form (demo only, no backend) =====
const contactForm = document.querySelector('.contact-form form');
contactForm?.addEventListener('submit', function (e) {
  e.preventDefault();
  const msg = this.querySelector('.form-msg');
  const btn = this.querySelector('button');
  const originalText = btn.textContent;
  btn.textContent = 'Sending...';
  btn.disabled = true;
  setTimeout(() => {
    btn.textContent = originalText;
    btn.disabled = false;
    if (msg) {
      msg.textContent = 'Thanks! Your message has been received. Our team will get back to you shortly.';
    }
    this.reset();
  }, 900);
});

// ===== Newsletter (demo only) =====
const newsletterForm = document.querySelector('.newsletter');
newsletterForm?.addEventListener('submit', function (e) {
  e.preventDefault();
  const input = this.querySelector('input');
  if (input && input.value) {
    input.placeholder = 'Subscribed! Thank you.';
    input.value = '';
  }
});

// ===== Animated counters (stats) =====
document.querySelectorAll('[data-count]').forEach(el => {
  const target = parseFloat(el.getAttribute('data-count'));
  const suffix = el.getAttribute('data-suffix') || '';
  let started = false;
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !started) {
        started = true;
        let current = 0;
        const step = Math.max(target / 60, 0.5);
        const interval = setInterval(() => {
          current += step;
          if (current >= target) {
            current = target;
            clearInterval(interval);
          }
          el.textContent = (Number.isInteger(target) ? Math.floor(current) : current.toFixed(1)) + suffix;
        }, 20);
      }
    });
  }, {threshold: 0.4});
  obs.observe(el);
});
