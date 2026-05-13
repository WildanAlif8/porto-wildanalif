/* LOADER */
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hide');
  }, 2500);
});

/* THEME */
const toggle = document.getElementById('themeToggle');
toggle.onclick = () => {
  document.body.classList.toggle('night');
  document.body.classList.toggle('day');
  toggle.textContent = document.body.classList.contains('night') ? '☀️' : '🌙';
};

/* TYPING */
const texts = [
  'Mahasiswa S1 Teknologi Informasi',
  'Backend Developer',
  'Laravel & REST API',
  'Database Enthusiast'
];
let i = 0, j = 0, del = false;
const typing = document.querySelector('.typing');

function type() {
  typing.textContent = texts[i].slice(0, j);
  if (!del) j++; else j--;
  if (j === texts[i].length) del = true;
  if (j === 0 && del) { del = false; i = (i+1)%texts.length; }
  setTimeout(type, del ? 50 : 100);
}
type();

/* PROJECT ANIMATION */
const cards = document.querySelectorAll('.project-card');
const obs = new IntersectionObserver(entries => {
  entries.forEach(e => e.isIntersecting && e.target.classList.add('show'));
});
cards.forEach(c => obs.observe(c));

/* CURSOR */
const c = document.querySelector('.cursor');
const f = document.querySelector('.cursor-follower');
document.addEventListener('mousemove', e => {
  c.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
  f.style.transform = `translate(${e.clientX-12}px, ${e.clientY-12}px)`;
});