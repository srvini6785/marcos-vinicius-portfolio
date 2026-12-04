import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

export function createMotion({ prefersReduced }) {
  let lenis = null;
  let rafId = 0;

  if (!prefersReduced) {
    lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      syncTouch: false,
      touchMultiplier: 1.1,
    });

    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => { lenis.raf(time * 1000); });
    gsap.ticker.lagSmoothing(0);

    // anchor links
    document.querySelectorAll('a[href^="#"]').forEach((a) => {
      a.addEventListener('click', (e) => {
        const id = a.getAttribute('href');
        if (!id || id === '#') return;
        const target = document.querySelector(id);
        if (!target) return;
        e.preventDefault();
        lenis.scrollTo(target, { offset: -80, duration: 1.2 });
      });
    });
  } else {
    document.documentElement.classList.add('reduced-motion');
  }

  function revealDefaults() {
    if (prefersReduced) {
      document.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const items = document.querySelectorAll('[data-reveal]');
    items.forEach((el, i) => {
      const delay = Number(el.dataset.delay || 0);
      const y = Number(el.dataset.y || 28);
      gsap.fromTo(el,
        { autoAlpha: 0, y, filter: 'blur(6px)' },
        {
          autoAlpha: 1, y: 0, filter: 'blur(0px)',
          duration: 0.9, ease: 'power3.out', delay: delay / 1000,
          scrollTrigger: {
            trigger: el, start: 'top 88%', once: true,
          },
        }
      );
    });
  }

  function splitWords(selector) {
    if (prefersReduced) return;
    document.querySelectorAll(selector).forEach((el) => {
      if (el.dataset.splitDone) return;
      const text = el.textContent.trim();
      const words = text.split(/\s+/);
      el.textContent = '';
      el.dataset.splitDone = '1';
      words.forEach((word, i) => {
        const outer = document.createElement('span');
        outer.className = 'word-wrap';
        outer.style.display = 'inline-block';
        outer.style.overflow = 'hidden';
        outer.style.verticalAlign = 'top';
        outer.style.paddingBottom = '0.08em';
        const inner = document.createElement('span');
        inner.className = 'word';
        inner.style.display = 'inline-block';
        inner.style.transform = 'translateY(115%)';
        inner.textContent = word;
        outer.appendChild(inner);
        el.appendChild(outer);
        if (i < words.length - 1) el.appendChild(document.createTextNode(' '));
      });
    });
  }

  function animateSplitWords(selector, opts = {}) {
    if (prefersReduced) {
      document.querySelectorAll(`${selector} .word`).forEach((w) => { w.style.transform = 'none'; });
      return;
    }
    document.querySelectorAll(selector).forEach((el) => {
      const words = el.querySelectorAll('.word');
      if (!words.length) return;
      gsap.to(words, {
        y: '0%',
        duration: 1.05,
        ease: 'power4.out',
        stagger: 0.035,
        delay: opts.delay || 0,
        scrollTrigger: opts.scrollTrigger ? {
          trigger: el, start: opts.start || 'top 85%', once: true,
        } : undefined,
      });
    });
  }

  function heroEntrance() {
    if (prefersReduced) return;
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.fromTo('[data-hero-kicker]', { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.7 }, 0.15);
    // hero title words handled separately
    tl.fromTo('[data-hero-role]', { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.9 }, 0.75);
    tl.fromTo('[data-hero-lead]', { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.9 }, 0.9);
    tl.fromTo('[data-hero-actions] > *', { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.08 }, 1.05);
    tl.fromTo('[data-hero-meta]', { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.7 }, 1.15);
    tl.fromTo('[data-hero-scroll]', { autoAlpha: 0 }, { autoAlpha: 1, duration: 1 }, 1.4);
    return tl;
  }

  function bindHeroScroll(canvasWrap) {
    if (prefersReduced || !canvasWrap) return;
    gsap.to(canvasWrap, {
      yPercent: 18,
      ease: 'none',
      scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    });
  }

  function sectionHeaders() {
    if (prefersReduced) return;
    document.querySelectorAll('[data-section-title]').forEach((el) => {
      splitWords('[data-section-title]');
    });
    document.querySelectorAll('[data-section-title]').forEach((el) => {
      const words = el.querySelectorAll('.word');
      if (!words.length) return;
      gsap.to(words, {
        y: '0%', duration: 0.9, ease: 'power4.out', stagger: 0.03,
        scrollTrigger: { trigger: el, start: 'top 85%', once: true },
      });
    });
  }

  function counters() {
    const els = document.querySelectorAll('[data-count-to]');
    els.forEach((el) => {
      const target = Number(el.dataset.countTo || 0);
      const suffix = el.dataset.countSuffix || '';
      if (prefersReduced) { el.textContent = target + suffix; return; }
      const obj = { v: 0 };
      gsap.to(obj, {
        v: target, duration: 1.8, ease: 'power2.out',
        snap: { v: 1 },
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        onUpdate: () => { el.textContent = Math.round(obj.v) + suffix; },
      });
    });
  }

  function parallaxImages() {
    if (prefersReduced) return;
    document.querySelectorAll('[data-parallax]').forEach((el) => {
      const speed = Number(el.dataset.parallax || 12);
      gsap.fromTo(el, { y: -speed }, {
        y: speed, ease: 'none',
        scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
      });
    });
  }

  function refresh() { ScrollTrigger.refresh(); }

  function destroy() {
    ScrollTrigger.getAll().forEach((t) => t.kill());
    if (lenis) { lenis.destroy(); lenis = null; }
  }

  return {
    gsap, ScrollTrigger, lenis,
    revealDefaults, splitWords, animateSplitWords, heroEntrance,
    bindHeroScroll, sectionHeaders, counters, parallaxImages, refresh, destroy,
    getLenis: () => lenis,
  };
}
