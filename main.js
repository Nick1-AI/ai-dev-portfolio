// scroll fade-in
const observer = new IntersectionObserver(
  (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
  { threshold: 0.12 }
);
document.querySelectorAll('.section-label, .section-title, .about__body, .about__skills, .work-card, .stat, .contact__sub, .btn--lg')
  .forEach(el => { el.classList.add('fade-in'); observer.observe(el); });

// nav background on scroll
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.style.background = window.scrollY > 60
    ? 'rgba(13,17,23,0.97)'
    : 'rgba(13,17,23,0.9)';
}, { passive: true });

// works filter
const filterBtns = document.querySelectorAll('.filter-btn');
const cards = document.querySelectorAll('.work-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('filter-btn--active'));
    btn.classList.add('filter-btn--active');
    const filter = btn.dataset.filter;
    cards.forEach(card => {
      const cats = card.dataset.category || '';
      card.classList.toggle('work-card--hidden', filter !== 'all' && !cats.includes(filter));
    });
  });
});
