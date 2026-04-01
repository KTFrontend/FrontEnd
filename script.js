/* ─────────────────────────────────────────
   NatureFrame — Скрипты
   Файл: script.js
───────────────────────────────────────── */

document.addEventListener('DOMContentLoaded', function () {

  /* ─── Навигация: тень при прокрутке ─── */
  const nav = document.getElementById('nav');
  window.addEventListener('scroll', function () {
    nav.classList.toggle('scrolled', window.scrollY > 50);
  });

  /* ─── Анимация появления блоков при скролле ─── */
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  reveals.forEach(function (el) {
    observer.observe(el);
  });

  /* ─── Кнопка «Подписаться» — простая обратная связь ─── */
  var ctaBtn = document.querySelector('.cta-btn');
  var ctaInput = document.querySelector('.cta-input');
  if (ctaBtn && ctaInput) {
    ctaBtn.addEventListener('click', function () {
      var email = ctaInput.value.trim();
      if (email && email.indexOf('@') !== -1) {
        ctaBtn.textContent = 'Готово ✓';
        ctaBtn.style.background = '#2d4a2d';
        ctaInput.value = '';
        ctaInput.placeholder = 'Спасибо! Письмо отправлено.';
        ctaBtn.disabled = true;
      } else {
        ctaInput.style.borderColor = '#c0392b';
        ctaInput.focus();
        setTimeout(function () {
          ctaInput.style.borderColor = 'rgba(255,255,255,0.2)';
        }, 1500);
      }
    });
  }

});
