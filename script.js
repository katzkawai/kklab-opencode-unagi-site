/* =========================================================
   浜名湖うなぎ — 公式スクリプト
   - スムーススクロール（アンカーリンク）
   - ヘッダーのスクロール状態
   - スクロール時のフェードイン
   - 数値カウントアップ
   - モバイルナビ
   ========================================================= */

(() => {
  'use strict';

  /* --- 年号の自動更新 --- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* --- ヘッダーのスクロール状態 --- */
  const header = document.getElementById('siteHeader');
  const onScroll = () => {
    if (window.scrollY > 30) header?.classList.add('is-scrolled');
    else header?.classList.remove('is-scrolled');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* --- モバイルナビ --- */
  const navToggle = document.getElementById('navToggle');
  const primaryNav = document.querySelector('.primary-nav');
  navToggle?.addEventListener('click', () => {
    const isOpen = primaryNav.classList.toggle('is-open');
    navToggle.classList.toggle('is-open', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });
  // アンカークリックで閉じる
  primaryNav?.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      primaryNav.classList.remove('is-open');
      navToggle.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  /* --- スクロール時のフェードイン --- */
  const revealEls = document.querySelectorAll(
    '.section-head, .about-text, .about-stats, .tradition-card, .step, .dish, .shop-card, .visit-card, .season, .cta-inner, .footer-grid'
  );
  revealEls.forEach(el => el.classList.add('reveal'));

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  revealEls.forEach(el => io.observe(el));

  /* --- 数値カウントアップ --- */
  const statNums = document.querySelectorAll('.stat-num[data-target]');
  const easeOutQuart = t => 1 - Math.pow(1 - t, 4);

  const animateNum = (el) => {
    const target = parseInt(el.dataset.target, 10);
    const duration = 1600;
    const start = performance.now();
    const step = (now) => {
      const t = Math.min((now - start) / duration, 1);
      const value = Math.round(target * easeOutQuart(t));
      el.textContent = value.toLocaleString();
      if (t < 1) requestAnimationFrame(step);
      else el.textContent = target.toLocaleString();
    };
    requestAnimationFrame(step);
  };

  const numIO = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateNum(entry.target);
        numIO.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  statNums.forEach(el => numIO.observe(el));

  /* --- パララックス（控えめ） --- */
  const heroWave = document.querySelector('.hero-wave');
  if (heroWave && window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
    let ticking = false;
    const onParallax = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = Math.min(window.scrollY * 0.18, 80);
        heroWave.style.transform = `translateY(${y}px)`;
        ticking = false;
      });
    };
    window.addEventListener('scroll', onParallax, { passive: true });
  }

  /* --- コンソール署名（さりげない遊び心） --- */
  if (window.console && console.log) {
    console.log(
      '%c浜名湖うなぎ 公式サイト',
      'font-family: serif; font-size: 18px; font-weight: 700; color: #b8312f; letter-spacing: 0.2em;'
    );
    console.log(
      '%c湖の恵み、極上の味 — Built with care.',
      'color: #6e6357; font-size: 11px;'
    );
  }
})();
