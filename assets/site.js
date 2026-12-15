const menu = document.querySelector('.menu');
const header = document.querySelector('#header');
function setMenu(open) {
  header.classList.toggle('header-show', open);
  menu.setAttribute('aria-expanded', String(open));
}
menu.addEventListener('click', () => setMenu(!header.classList.contains('header-show')));
document.addEventListener('keydown', event => { if (event.key === 'Escape') setMenu(false); });
for (const link of header.querySelectorAll('a')) link.addEventListener('click', () => setMenu(false));
const filters = document.querySelectorAll('[data-filter]');
for (const button of filters) {
  button.addEventListener('click', () => {
    for (const choice of filters) choice.setAttribute('aria-pressed', String(choice === button));
    for (const card of document.querySelectorAll('[data-category]')) {
      card.hidden = button.dataset.filter !== '-1' && card.dataset.category !== button.dataset.filter;
    }
    for (const list of document.querySelectorAll('.projects, .side-list')) {
      const empty = !list.querySelector('[data-category]:not([hidden])');
      list.hidden = empty;
      if (list.previousElementSibling?.matches('h3.sub')) list.previousElementSibling.hidden = empty;
    }
  });
}
const observer = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    for (const link of header.querySelectorAll('nav a')) link.classList.toggle('active', link.hash === '#' + entry.target.id);
  }
}, {rootMargin:'0px 0px -60% 0px'});
document.querySelectorAll('main section[id]').forEach(section => observer.observe(section));
