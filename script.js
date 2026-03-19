// Получаем элементы
const nav = document.getElementById('nav');
const burger = document.getElementById('burger');
const navLinks = document.getElementById('navLinks');

// Скролл навбара
window.addEventListener('scroll', () => {
  nav.classList.toggle('nav--scrolled', window.scrollY > 60);
});

// Бургер-меню
if (burger && navLinks) {
  burger.addEventListener('click', (e) => {
    e.stopPropagation(); // Предотвращаем всплытие события
    burger.classList.toggle('burger--active');
    navLinks.classList.toggle('nav__links--active');
    document.body.classList.toggle('no-scroll');
  });

  // Закрытие меню при клике на ссылку
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      burger.classList.remove('burger--active');
      navLinks.classList.remove('nav__links--active');
      document.body.classList.remove('no-scroll');
    });
  });

  // Закрытие меню при клике вне его
  document.addEventListener('click', (e) => {
    if (!burger.contains(e.target) && !navLinks.contains(e.target)) {
      burger.classList.remove('burger--active');
      navLinks.classList.remove('nav__links--active');
      document.body.classList.remove('no-scroll');
    }
  });
}

// Анимации появления элементов
const obs = new IntersectionObserver((entries) => {
  entries.forEach(e => { 
    if (e.isIntersecting) { 
      e.target.classList.add('visible'); 
      obs.unobserve(e.target); 
    } 
  });
}, { threshold: 0.07 });

// Элементы для анимации
document.querySelectorAll('.topic-card, .lang-card4, .evo-card, .pillar-card, .oop-lang-card, .script-lang-card, .modern-card, .summary-box, .info-item, .ds-main, .final-quote').forEach(el => {
  el.classList.add('fade-up'); 
  obs.observe(el);
});