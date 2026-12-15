(() => {
  'use strict';

  /* Page config — real Tulasi Healthcare JP Nagar OPD contact details */
  const FORM_ENDPOINT =
    'https://next-api.telecrm.in/enterprise/69cb8d79f894fa493c00f190/autoupdatelead';
  const DEMO_MODE = true; // Set false once CORS / live lead submission is enabled
  const PAGE_CONFIG = {
    fee: '1,000',
    phoneDisplay: '+91 77070 70001',
    phoneHref: 'tel:+917707070001',
    whatsappNumber: '918800000255',
    whatsappMessage:
      'Hi, I would like to book a psychiatry OPD appointment in Bangalore.'
  };

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => c.querySelectorAll(s);

  function applyConfig() {
    const c = PAGE_CONFIG;
    const wa = `https://wa.me/${c.whatsappNumber}?text=${encodeURIComponent(c.whatsappMessage)}`;
    [
      ['fee', 0, c.fee],
      ['phone-display', 0, c.phoneDisplay],
      ['phone-link', 'href', c.phoneHref],
      ['whatsapp-link', 'href', wa]
    ].forEach(([k, attr, v]) =>
      $$(`[data-config="${k}"]`).forEach((el) =>
        attr ? el.setAttribute(attr, v) : (el.textContent = v)
      )
    );
  }

  /* Vendor-agnostic tracking hook */
  const track = (type) => {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: 'conversion', type, page: location.pathname });
  };

  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-conversion="call"], [data-conversion="whatsapp"]');
    if (el) track(el.dataset.conversion);
  });

  function initUI() {
    const top = $('#topbar');
    if (top) {
      const onScroll = () => top.classList.toggle('is-scrolled', scrollY > 12);
      onScroll();
      addEventListener('scroll', onScroll, { passive: true });
    }
  }

  function initForm() {
    const form = $('#leadFormElement');
    if (!form) return;
    const nameEl = $('#lead-name');
    const phoneEl = $('#lead-phone');
    const forEl = $('#lead-for');
    const visitEl = $('#lead-visit');
    const consentEl = $('#lead-consent');
    const btn = $('#lead-submit');
    const btnTxt = $('.btn__label', btn);
    const errBox = $('#form-error-banner');
    const okBox = $('#form-success-state');

    /* Populate hidden UTM & landing URL tracking fields */
    const params = new URLSearchParams(location.search);
    ['gclid', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_term'].forEach((key) => {
      const input = $(`input[name="${key}"]`, form);
      if (input) input.value = params.get(key) || '';
    });
    const urlInput = $('input[name="landing_url"]', form);
    if (urlInput) urlInput.value = location.href;

    const setErr = (id, msg, el) => {
      const box = document.getElementById(id);
      if (box) box.textContent = msg;
      if (el) el.setAttribute('aria-invalid', String(Boolean(msg)));
    };
    const checkName = () => {
      const ok = nameEl.value.trim().length >= 2;
      setErr('lead-name-error', ok ? '' : 'Please enter your full name (at least 2 characters).', nameEl);
      return ok;
    };
    const checkPhone = () => {
      const ok = /^[6-9]\d{9}$/.test(phoneEl.value.replace(/[\s-]/g, ''));
      setErr('lead-phone-error', ok ? '' : 'Please enter a valid 10-digit Indian mobile number.', phoneEl);
      return ok;
    };
    const checkConsent = () => {
      const ok = !consentEl || consentEl.checked;
      setErr('lead-consent-error', ok ? '' : 'Please agree to be contacted about this appointment.', consentEl);
      return ok;
    };

    nameEl.addEventListener('blur', checkName);
    phoneEl.addEventListener('blur', checkPhone);
    if (consentEl) consentEl.addEventListener('change', checkConsent);

    const done = () => {
      form.hidden = true;
      okBox.classList.add('is-visible');
      okBox.focus();
      track('form');
    };

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      errBox.classList.remove('is-visible');
      const okN = checkName();
      const okP = checkPhone();
      const okC = checkConsent();
      if (!okN || !okP || !okC) {
        (!okN ? nameEl : !okP ? phoneEl : consentEl)?.focus();
        return;
      }
      if ($('input[name="company"]', form)?.value.trim()) return done();

      const payload = {
        page: $('input[name="page"]', form)?.value || 'tulasi-Bangalore-General-Psychiatry-OPD',
        name: nameEl.value.trim(),
        phone: phoneEl.value.replace(/[\s-]/g, ''),
        for: forEl ? forEl.value : 'Myself',
        visit: visitEl ? visitEl.value : 'Clinic visit, JP Nagar',
        consent: consentEl?.checked ? 'yes' : 'no',
        gclid: $('input[name="gclid"]', form)?.value || '',
        utm_source: $('input[name="utm_source"]', form)?.value || '',
        utm_medium: $('input[name="utm_medium"]', form)?.value || '',
        utm_campaign: $('input[name="utm_campaign"]', form)?.value || '',
        utm_term: $('input[name="utm_term"]', form)?.value || '',
        landing_url: location.href
      };

      btn.disabled = true;
      btn.classList.add('is-loading');
      btnTxt.textContent = 'Sending…';
      try {
        if (DEMO_MODE || !FORM_ENDPOINT) {
          await new Promise((r) => setTimeout(r, 600));
        } else {
          const res = await fetch(FORM_ENDPOINT, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
          });
          if (!res.ok) throw 0;
        }
        done();
      } catch {
        btn.disabled = false;
        btn.classList.remove('is-loading');
        btnTxt.textContent = 'Request a call back';
        errBox.classList.add('is-visible');
      }
    });
  }

  function initObservers() {
    if (!('IntersectionObserver' in window)) return;
    const bar = $('#sticky-bar');
    const card = $('#book') || $('#callback-form');
    if (bar && card) {
      new IntersectionObserver(
        ([e]) => {
          bar.classList.toggle('is-hidden', e.isIntersecting);
          bar.setAttribute('aria-hidden', String(e.isIntersecting));
        },
        { threshold: 0.15 }
      ).observe(card);
    }
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    document.documentElement.classList.add('js-reveal-ready');
    const rev = new IntersectionObserver(
      (list, obs) =>
        list.forEach(
          (e) =>
            e.isIntersecting && (e.target.classList.add('is-visible'), obs.unobserve(e.target))
        ),
      { threshold: 0.08 }
    );
    $$('.reveal').forEach((el) => rev.observe(el));
  }

  function initDoctorHorizontalScroll() {
    const section = $('#doctor-heading');
    if (!section) return;
    const sticky = $('.doc-showcase__sticky', section);
    const viewport = $('.doc-showcase__viewport', section);
    const track = $('.doc-showcase__track', section);
    const slides = $$('.doc-showcase__slide', section);
    const tabs = $$('.doc-showcase__tab', section);
    const triggers = $$('[data-doc-slide]', section);
    if (!sticky || !viewport || !track) return;

    const mqDesktop = matchMedia('(min-width: 900px)');
    const mqReduced = matchMedia('(prefers-reduced-motion: reduce)');
    const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
    const smoothstep = (t) => t * t * (3 - 2 * t);

    const setActiveTab = (progress) => {
      const activeIdx = progress >= 0.5 ? 1 : 0;
      section.style.setProperty('--doc-p', progress.toFixed(4));
      tabs.forEach((tab, idx) => {
        const on = idx === activeIdx;
        tab.classList.toggle('is-active', on);
        tab.setAttribute('aria-selected', String(on));
      });
    };

    const applySlideVisuals = (p) => {
      track.style.transform = `translate3d(${(-p * 50).toFixed(4)}%, 0, 0)`;
      if (slides.length >= 2) {
        const op0 = clamp(1 - p * 0.42, 0.58, 1);
        const op1 = clamp(0.58 + p * 0.42, 0.58, 1);
        slides[0].style.opacity = op0.toFixed(3);
        slides[1].style.opacity = op1.toFixed(3);
      }
      setActiveTab(p);
    };

    let targetP = 0;
    let currentP = 0;
    let rafId = 0;
    let lastTs = 0;

    const computeTarget = () => {
      if (!mqDesktop.matches) return null;
      const topbar = $('#topbar');
      const headerH = topbar ? Math.round(topbar.getBoundingClientRect().height) : 100;
      section.style.setProperty('--doc-top', `${headerH}px`);
      const rect = section.getBoundingClientRect();
      const runway = Math.max(1, section.offsetHeight - sticky.offsetHeight);
      const raw = clamp((headerH - rect.top) / runway, 0, 1);
      // Gentle dwell on Slide 1 and Slide 2 with cubic S-curve transition
      const lin = clamp((raw - 0.08) / 0.84, 0, 1);
      return smoothstep(lin);
    };

    const tick = (ts) => {
      rafId = 0;
      if (!mqDesktop.matches) {
        track.style.transform = '';
        slides.forEach((s) => {
          s.style.opacity = '';
        });
        const maxScroll = Math.max(1, viewport.scrollWidth - viewport.clientWidth);
        setActiveTab(clamp(viewport.scrollLeft / maxScroll, 0, 1));
        return;
      }

      const nextTarget = computeTarget();
      if (nextTarget !== null) targetP = nextTarget;

      if (mqReduced.matches) {
        currentP = targetP;
        applySlideVisuals(currentP);
        return;
      }

      const dt = lastTs ? Math.min(0.05, Math.max(0.001, (ts - lastTs) / 1000)) : 1 / 60;
      lastTs = ts;
      const alpha = 1 - Math.exp(-8.5 * dt);
      currentP += (targetP - currentP) * alpha;

      if (Math.abs(targetP - currentP) < 0.0003) {
        currentP = targetP;
        applySlideVisuals(currentP);
        lastTs = 0;
        return;
      }

      applySlideVisuals(currentP);
      rafId = requestAnimationFrame(tick);
    };

    const schedule = () => {
      if (!rafId) {
        lastTs = 0;
        rafId = requestAnimationFrame(tick);
      }
    };

    addEventListener('scroll', schedule, { passive: true });
    addEventListener('resize', schedule, { passive: true });
    viewport.addEventListener('scroll', schedule, { passive: true });

    triggers.forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-doc-slide') || '0');
        if (!mqDesktop.matches) {
          viewport.scrollTo({
            left: idx * viewport.clientWidth,
            behavior: 'smooth'
          });
          return;
        }
        const topbar = $('#topbar');
        const headerH = topbar ? topbar.getBoundingClientRect().height : 64;
        const sectionTop = section.getBoundingClientRect().top + window.scrollY;
        const runway = Math.max(1, section.offsetHeight - sticky.offsetHeight);
        const targetRaw = idx === 0 ? 0.02 : 0.96;
        window.scrollTo({
          top: Math.max(0, sectionTop - headerH + runway * targetRaw),
          behavior: 'smooth'
        });
      });
    });

    // Snap immediately to initial scroll position on first paint
    const initTarget = computeTarget();
    if (initTarget !== null) {
      targetP = initTarget;
      currentP = initTarget;
      applySlideVisuals(currentP);
    } else {
      schedule();
    }
  }

  window.TULASI_APPLY_CONFIG = applyConfig;
  applyConfig();
  initUI();
  initForm();
  initObservers();
  initDoctorHorizontalScroll();
})();
