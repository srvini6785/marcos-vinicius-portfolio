/**
 * Motion — Lenis smooth scroll + GSAP ScrollTrigger reveals + parallax + hero entry.
 * Novos seletores: .hero h1 .line b, .stat b, .chapter .copy, .project-card, .lang-card
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

export function initMotion() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    // Disable all motion; reveal immediately
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('is-inview'));
    return;
  }

  // Lenis smooth scroll
  const lenis = new Lenis({ duration: 1.1, easing: t => 1 - Math.pow(1 - t, 3), smoothWheel: true });
  function raf(t) { lenis.raf(t); requestAnimationFrame(raf); }
  requestAnimationFrame(raf);

  // Sync GSAP ScrollTrigger with Lenis
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(() => lenis.raf(gsap.ticker.time));
  gsap.ticker.lagSmoothing(0);

  // Hero entry — .hero h1 .line b
  const heroLines = document.querySelectorAll('.hero h1 .line b');
  if (heroLines.length) {
    gsap.from(heroLines, {
      yPercent: 108, opacity: 0, duration: 1.2, ease: 'expo.out', stagger: 0.08,
      scrollTrigger: { trigger: '.hero', start: 'top top', toggleActions: 'play none none none' }
    });
  }

  // Hero role/lead/cta stagger
  gsap.from('.role-strip, .hero .lead, .cta-row > *, .scroll-hint', {
    y: 30, opacity: 0, duration: 0.9, ease: 'power3.out', stagger: 0.06, delay: 0.3,
    scrollTrigger: { trigger: '.hero', start: 'top top', toggleActions: 'play none none none' }
  });

  // Numbers counter trigger (handled in app.js, but ensure reveal)
  gsap.from('.numbers .stat', {
    y: 20, opacity: 0, duration: 0.7, ease: 'power3.out', stagger: 0.05,
    scrollTrigger: { trigger: '.numbers', start: 'top 80%', toggleActions: 'play none none none' }
  });

  // Chapter copy reveals
  gsap.utils.toArray('.chapter .copy').forEach(el => {
    gsap.from(el, {
      y: 40, opacity: 0, duration: 0.85, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 80%', toggleActions: 'play none none none' }
    });
  });

  // Project cards stagger reveal
  gsap.utils.toArray('.project-card').forEach((card, i) => {
    gsap.from(card, {
      y: 30, opacity: 0, duration: 0.7, ease: 'power3.out', delay: i * 0.06,
      scrollTrigger: { trigger: card, start: 'top 85%', toggleActions: 'play none none none' }
    });
  });

  // Language cards reveal
  gsap.utils.toArray('.lang-card').forEach((card, i) => {
    gsap.from(card, {
      y: 20, opacity: 0, scale: 0.9, duration: 0.5, ease: 'back.out(1.4)', delay: i * 0.03,
      scrollTrigger: { trigger: '.lang-grid', start: 'top 85%', toggleActions: 'play none none none' }
    });
  });

  // SVR products reveal
  gsap.utils.toArray('.svr-product').forEach((p, i) => {
    gsap.from(p, { x: -30, opacity: 0, duration: 0.6, ease: 'power3.out', delay: i * 0.08,
      scrollTrigger: { trigger: '.svr-detail', start: 'top 80%', toggleActions: 'play none none none' }
    });
  });

  // Phases reveal
  gsap.from('.phases li', {
    x: 30, opacity: 0, duration: 0.5, ease: 'power3.out', stagger: 0.06,
    scrollTrigger: { trigger: '.phases', start: 'top 80%', toggleActions: 'play none none none' }
  });

  // Community reveal
  gsap.from('.community-body > *', {
    y: 30, opacity: 0, duration: 0.7, ease: 'power3.out', stagger: 0.08,
    scrollTrigger: { trigger: '.community-body', start: 'top 80%', toggleActions: 'play none none none' }
  });

  // Contact cards reveal
  gsap.utils.toArray('.contact-card').forEach((c, i) => {
    gsap.from(c, { y: 20, opacity: 0, duration: 0.5, ease: 'power3.out', delay: i * 0.06,
      scrollTrigger: { trigger: '.addresses', start: 'top 85%', toggleActions: 'play none none none' }
    });
  });

  // Archive items reveal
  gsap.utils.toArray('.archive-items > *').forEach((item, i) => {
    gsap.from(item, { y: 20, opacity: 0, duration: 0.5, ease: 'power3.out', delay: i * 0.04,
      scrollTrigger: { trigger: '.archive-items', start: 'top 85%', toggleActions: 'play none none none' }
    });
  });

  // Case study hero
  gsap.from('.case-hero h1, .case-hero .badge, .stack li', {
    y: 30, opacity: 0, duration: 0.8, ease: 'power3.out', stagger: 0.05,
    scrollTrigger: { trigger: '.case-hero', start: 'top top', toggleActions: 'play none none none' }
  });

  // Case details rows
  gsap.utils.toArray('.details .row').forEach(row => {
    gsap.from(row, { y: 30, opacity: 0, duration: 0.6, ease: 'power3.out',
      scrollTrigger: { trigger: row, start: 'top 85%', toggleActions: 'play none none none' }
    });
  });

  // Subtle parallax on hero terminal
  if (document.querySelector('.hero-aside')) {
    gsap.to('.hero-aside', {
      yPercent: 12, ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top bottom', end: 'bottom top', scrub: 1 }
    });
  }
}