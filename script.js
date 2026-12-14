// Mobile menu
const btn = document.querySelector('.menu-btn');
const menu = document.getElementById('menu');
function setMenu(open) {
  menu.classList.toggle('open', open);
  btn.setAttribute('aria-expanded', String(open));
}
btn.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });

// Contact form (demo only: nothing is sent to a server)
const form = document.getElementById('contact-form');
form.addEventListener('submit', e => {
  e.preventDefault();
  document.getElementById('status').textContent =
    'Thank you. This is a demo form, so your message was not actually sent.';
  form.reset();
});

document.getElementById('year').textContent = new Date().getFullYear();
