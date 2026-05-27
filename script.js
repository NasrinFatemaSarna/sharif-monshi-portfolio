/* ============================================================
   SHARIF MONSHI — Complete Website JavaScript
   ============================================================
   Modules:
   1.  Loader
   2.  Custom Cursor
   3.  Navbar
   4.  Mobile Menu
   5.  Name Character Splitter
   6.  Roles Ticker
   7.  Stats Counter
   8.  Scroll Reveal
   9.  Skill Bars
   10. Skill Circles
   11. Portfolio Filter
   12. Magnetic Buttons
   13. Blob Parallax
   14. Contact Form
   15. Image Animations
   ============================================================ */

'use strict';


/* ─────────────────────────────────────────────
   1. LOADER
───────────────────────────────────────────── */
(function loader() {

  const loaderEl = document.getElementById('loader');
  const fillEl   = document.getElementById('loaderFill');
  const pctEl    = document.getElementById('loaderPct');

  if (!loaderEl) return;

  let pct = 0;
  const total = 1800;
  const start = performance.now();

  function step(now) {

    const elapsed = now - start;

    pct = Math.min(
      Math.round((elapsed / total) * 100),
      100
    );

    fillEl.style.width = pct + '%';
    pctEl.textContent  = pct + '%';

    if (pct < 100) {

      requestAnimationFrame(step);

    } else {

      setTimeout(() => {

        loaderEl.classList.add('hidden');

        buildName();

      }, 300);

    }

  }

  requestAnimationFrame(step);

})();


/* ─────────────────────────────────────────────
   2. CUSTOM CURSOR
───────────────────────────────────────────── */
(function cursor() {

  const ring = document.getElementById('cursor');
  const dot  = document.getElementById('cursorDot');

  if (!ring || !dot) return;

  if (window.matchMedia('(pointer: coarse)').matches) {

    ring.style.display = 'none';
    dot.style.display  = 'none';

    document.body.style.cursor = 'auto';

    return;
  }

  let mx = 0;
  let my = 0;

  let rx = 0;
  let ry = 0;

  document.addEventListener('mousemove', e => {

    mx = e.clientX;
    my = e.clientY;

    dot.style.left = mx + 'px';
    dot.style.top  = my + 'px';

  });

  document.addEventListener('mouseleave', () => {

    ring.style.opacity = '0';
    dot.style.opacity  = '0';

  });

  document.addEventListener('mouseenter', () => {

    ring.style.opacity = '1';
    dot.style.opacity  = '1';

  });

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  (function animate() {

    rx = lerp(rx, mx, 0.09);
    ry = lerp(ry, my, 0.09);

    ring.style.left = rx + 'px';
    ring.style.top  = ry + 'px';

    requestAnimationFrame(animate);

  })();

})();


/* ─────────────────────────────────────────────
   3. NAVBAR
───────────────────────────────────────────── */
(function navbar() {

  const nav = document.getElementById('nav');

  if (!nav) return;

  function update() {

    nav.classList.toggle(
      'scrolled',
      window.scrollY > 50
    );

    const sections = document.querySelectorAll('section[id]');

    const scrollMid =
      window.scrollY + window.innerHeight / 2;

    sections.forEach(sec => {

      const link = nav.querySelector(
        `a[href="#${sec.id}"]`
      );

      if (!link) return;

      const inView =
        sec.offsetTop <= scrollMid &&
        sec.offsetTop + sec.offsetHeight > scrollMid;

      link.style.color =
        inView ? 'var(--lim)' : '';

    });

  }

  window.addEventListener('scroll', update, {
    passive: true
  });

  update();

})();


/* ─────────────────────────────────────────────
   4. MOBILE MENU
───────────────────────────────────────────── */
(function mobileMenu() {

  const burger = document.getElementById('navBurger');
  const menu   = document.getElementById('mobileMenu');

  if (!burger || !menu) return;

  burger.addEventListener('click', () => {

    const open = menu.classList.toggle('open');

    burger.classList.toggle('open', open);

    document.body.style.overflow =
      open ? 'hidden' : '';

  });

  menu.querySelectorAll('.mob-link').forEach(link => {

    link.addEventListener('click', () => {

      menu.classList.remove('open');

      burger.classList.remove('open');

      document.body.style.overflow = '';

    });

  });

})();


/* ─────────────────────────────────────────────
   5. NAME CHARACTER SPLITTER
───────────────────────────────────────────── */
function buildName() {

  const firstEl = document.getElementById('nameFirst');
  const lastEl  = document.getElementById('nameLast');

  if (!firstEl || !lastEl) return;

  const FIRST = 'SHARIF';
  const LAST  = 'MONSHI';

  const BASE = 0.1;
  const GAP  = 0.065;

  function buildWord(word, container, offset) {

    word.split('').forEach((ch, i) => {

      const span = document.createElement('span');

      span.className = 'name-char';

      span.textContent =
        ch === ' ' ? '\u00A0' : ch;

      span.style.animationDelay =
        `${BASE + (offset + i) * GAP}s`;

      container.appendChild(span);

    });

  }

  buildWord(FIRST, firstEl, 0);

  buildWord(
    LAST,
    lastEl,
    FIRST.length + 1
  );

}


/* ─────────────────────────────────────────────
   6. ROLES TICKER
───────────────────────────────────────────── */
(function ticker() {

  const inner = document.getElementById('ticker');

  if (!inner) return;

  const items = inner.querySelectorAll('span');

  const count = items.length - 1;

  let current = 0;
  let busy    = false;

  function next() {

    if (busy) return;

    busy = true;

    current++;

    inner.style.transition =
      'transform .55s cubic-bezier(.16,1,.3,1)';

    inner.style.transform =
      `translateY(-${current * 1.25}em)`;

    if (current >= count) {

      setTimeout(() => {

        inner.style.transition = 'none';

        inner.style.transform = 'translateY(0)';

        current = 0;

        void inner.offsetHeight;

        busy = false;

      }, 580);

    } else {

      setTimeout(() => {

        busy = false;

      }, 580);

    }

  }

  setTimeout(() => {

    setInterval(next, 2500);

  }, 3200);

})();


/* ─────────────────────────────────────────────
   7. STATS COUNTER
───────────────────────────────────────────── */
(function statsCounter() {

  const nums = document.querySelectorAll(
    '.s-num[data-target]'
  );

  if (!nums.length) return;

  const DURATION = 1800;

  function ease(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function animate(el, target) {

    const t0 = performance.now();

    (function tick(now) {

      const p = Math.min(
        (now - t0) / DURATION,
        1
      );

      el.textContent =
        Math.round(ease(p) * target) +
        (target >= 100 ? '+' : '');

      if (p < 1) {

        requestAnimationFrame(tick);

      }

    })(t0);

  }

  const obs = new IntersectionObserver(entries => {

    entries.forEach(e => {

      if (e.isIntersecting) {

        animate(
          e.target,
          +e.target.dataset.target
        );

        obs.unobserve(e.target);

      }

    });

  }, {
    threshold: 0.4
  });

  nums.forEach(el => obs.observe(el));

})();


/* ─────────────────────────────────────────────
   8. SCROLL REVEAL
───────────────────────────────────────────── */
(function scrollReveal() {

  const els = document.querySelectorAll(
    '.reveal-up, .reveal-left, .reveal-right, .reveal-photo'
  );

  if (!els.length) return;

  const obs = new IntersectionObserver(entries => {

    entries.forEach(e => {

      if (e.isIntersecting) {

        e.target.style.opacity = '1';

        e.target.style.transform = 'none';

        obs.unobserve(e.target);

      }

    });

  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -60px 0px'
  });

  els.forEach(el => obs.observe(el));

})();


/* ─────────────────────────────────────────────
   9. SKILL BARS
───────────────────────────────────────────── */
(function skillBars() {

  const bars = document.querySelectorAll('.skill-bar');

  if (!bars.length) return;

  bars.forEach(bar => {

    const pct = bar.dataset.pct + '%';

    bar.querySelector('.bar-fill')
      .style.setProperty('--pct', pct);

  });

  const obs = new IntersectionObserver(entries => {

    entries.forEach(e => {

      if (e.isIntersecting) {

        e.target.classList.add('animated');

        obs.unobserve(e.target);

      }

    });

  }, {
    threshold: 0.3
  });

  bars.forEach(b => obs.observe(b));

})();


/* ─────────────────────────────────────────────
   10. SKILL CIRCLES
───────────────────────────────────────────── */
(function skillCircles() {

  const circles = document.querySelectorAll('.skill-circle');

  if (!circles.length) return;

  const CIRC = 2 * Math.PI * 34;

  const svg = document.createElementNS(
    'http://www.w3.org/2000/svg',
    'svg'
  );

  svg.setAttribute(
    'style',
    'width:0;height:0;position:absolute'
  );

  svg.innerHTML = `
    <defs>
      <linearGradient id="cg"
        x1="0%"
        y1="0%"
        x2="100%"
        y2="0%">
        <stop offset="0%" stop-color="#7D39EB"/>
        <stop offset="100%" stop-color="#C6FF33"/>
      </linearGradient>
    </defs>
  `;

  document.body.prepend(svg);

  document.querySelectorAll('.circle-fg')
    .forEach(el => {

      el.setAttribute('stroke', 'url(#cg)');

    });

  const obs = new IntersectionObserver(entries => {

    entries.forEach(e => {

      if (e.isIntersecting) {

        const pct =
          +e.target.dataset.pct / 100;

        const fg =
          e.target.querySelector('.circle-fg');

        if (fg) {

          fg.style.strokeDashoffset =
            CIRC * (1 - pct);

        }

        const label =
          e.target.querySelector('.sc-pct');

        if (label) {

          label.textContent =
            e.target.dataset.pct + '%';

        }

        obs.unobserve(e.target);

      }

    });

  }, {
    threshold: 0.3
  });

  circles.forEach(c => obs.observe(c));

})();


/* ─────────────────────────────────────────────
   11. PORTFOLIO FILTER
───────────────────────────────────────────── */
(function portfolioFilter() {

  const btns = document.querySelectorAll('.filter-btn');

  const cards =
    document.querySelectorAll('.work-card');

  if (!btns.length) return;

  btns.forEach(btn => {

    btn.addEventListener('click', () => {

      btns.forEach(b =>
        b.classList.remove('active')
      );

      btn.classList.add('active');

      const filter = btn.dataset.filter;

      cards.forEach(card => {

        const match =
          filter === 'all' ||
          card.dataset.cat === filter;

        card.style.opacity = '0';

        card.style.transform = 'scale(.94)';

        card.style.transition =
          'opacity .35s, transform .35s';

        setTimeout(() => {

          card.classList.toggle(
            'hidden',
            !match
          );

          if (match) {

            requestAnimationFrame(() => {

              card.style.opacity = '1';

              card.style.transform = 'none';

            });

          }

        }, 200);

      });

    });

  });

})();


/* ─────────────────────────────────────────────
   12. MAGNETIC BUTTONS
───────────────────────────────────────────── */
(function magneticBtns() {

  if (
    window.matchMedia('(pointer: coarse)').matches
  ) return;

  const btns = document.querySelectorAll(
    '.btn, .nav-cta, .filter-btn'
  );

  btns.forEach(btn => {

    btn.addEventListener('mousemove', e => {

      const r = btn.getBoundingClientRect();

      const cx = r.left + r.width / 2;
      const cy = r.top  + r.height / 2;

      const dx = (e.clientX - cx) * 0.22;
      const dy = (e.clientY - cy) * 0.22;

      btn.style.transform =
        `translate(${dx}px,${dy}px)`;

    });

    btn.addEventListener('mouseleave', () => {

      btn.style.transition =
        'transform .5s cubic-bezier(.16,1,.3,1)';

      btn.style.transform = '';

      setTimeout(() => {

        btn.style.transition = '';

      }, 500);

    });

  });

})();


/* ─────────────────────────────────────────────
   13. BLOB PARALLAX
───────────────────────────────────────────── */
(function blobParallax() {

  if (
    window.matchMedia('(pointer: coarse)').matches
  ) return;

  const bv = document.querySelector('.blob-v');
  const bl = document.querySelector('.blob-l');

  if (!bv || !bl) return;

  let ticking = false;

  document.addEventListener('mousemove', e => {

    if (ticking) return;

    ticking = true;

    requestAnimationFrame(() => {

      const dx =
        (e.clientX / window.innerWidth - 0.5) * 2;

      const dy =
        (e.clientY / window.innerHeight - 0.5) * 2;

      bv.style.transform =
        `translate(${dx * -20}px, ${dy * -14}px)`;

      bl.style.transform =
        `translate(${dx * 14}px, ${dy * 10}px)`;

      ticking = false;

    });

  });

})();


/* ─────────────────────────────────────────────
   14. CONTACT FORM
───────────────────────────────────────────── */
(function contactForm() {

  const form =
    document.getElementById('contactForm');

  const success =
    document.getElementById('formSuccess');

  if (!form) return;

  form.addEventListener('submit', e => {

    e.preventDefault();

    const btn =
      form.querySelector('button[type="submit"]');

    btn.textContent = 'Sending…';

    btn.style.opacity = '.6';

    btn.disabled = true;

    setTimeout(() => {

      btn.textContent = 'Message Sent ✓';

      btn.style.opacity = '1';

      btn.style.background =
        'rgba(198,255,51,.8)';

      success.classList.add('show');

      form.reset();

      setTimeout(() => {

        btn.textContent = 'Send Message ✦';

        btn.style.background = '';

        btn.disabled = false;

        success.classList.remove('show');

      }, 5000);

    }, 1500);

  });

})();


/* ─────────────────────────────────────────────
   15. IMAGE ANIMATIONS
───────────────────────────────────────────── */
(function imageAnimations() {

  /* ===== Portfolio Card Hover ===== */

  const cards =
    document.querySelectorAll('.work-card');

  cards.forEach(card => {

    const img = card.querySelector('img');

    if (!img) return;

    img.style.transition =
      'transform .7s cubic-bezier(.16,1,.3,1), filter .7s ease';

    card.addEventListener('mousemove', e => {

      const rect = card.getBoundingClientRect();

      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const moveX =
        (x / rect.width - 0.5) * 16;

      const moveY =
        (y / rect.height - 0.5) * 16;

      img.style.transform =
        `scale(1.08) translate(${moveX}px, ${moveY}px)`;

      img.style.filter = 'brightness(1.08)';

    });

    card.addEventListener('mouseleave', () => {

      img.style.transform =
        'scale(1) translate(0,0)';

      img.style.filter = '';

    });

  });


  /* ===== Hero Floating Image ===== */

  const heroImg =
    document.querySelector('.hero-photo img');

  if (heroImg) {

    let t = 0;

    function float() {

      t += 0.015;

      const y = Math.sin(t) * 10;

      const r = Math.sin(t * 0.6) * 2;

      heroImg.style.transform =
        `translateY(${y}px) rotate(${r}deg)`;

      requestAnimationFrame(float);

    }

    float();

  }


  /* ===== Reveal Image On Scroll ===== */

  const revealImgs = document.querySelectorAll(
    '.work-card img, .hero-photo img'
  );

  const obs = new IntersectionObserver(entries => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {

        entry.target.style.opacity = '1';

        entry.target.style.transform +=
          ' scale(1)';

        entry.target.style.filter =
          'blur(0px)';

        obs.unobserve(entry.target);

      }

    });

  }, {
    threshold: 0.2
  });

  revealImgs.forEach(img => {

    img.style.opacity = '0';

    img.style.transform += ' scale(.9)';

    img.style.filter = 'blur(10px)';

    img.style.transition =
      'opacity 1s ease, transform 1s cubic-bezier(.16,1,.3,1), filter 1s ease';

    obs.observe(img);

  });

})();


/* ─────────────────────────────────────────────
   INIT
───────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {

  const hero = document.querySelector('.hero');

  if (hero) {

    setTimeout(() => {

      hero.querySelectorAll(
        '.reveal-up, .reveal-left'
      ).forEach(el => {

        el.style.opacity = '1';

        el.style.transform = 'none';

      });

    }, 2000);

  }

});