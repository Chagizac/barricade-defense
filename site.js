const strip = document.querySelector('.strip');
const modal = document.querySelector('dialog');
const preview = modal.querySelector('img');
const shots = [...strip.querySelectorAll('img')];
let current = 0;
function showShot(index) {
  current = (index + shots.length) % shots.length;
  preview.src = shots[current].src;
  preview.alt = shots[current].alt;
}
shots.forEach((shot, index) => {
  shot.parentElement.addEventListener('click', event => {
    event.preventDefault();
    showShot(index);
    modal.showModal();
  });
});
modal.addEventListener('click', event => {
  if (event.target === preview) showShot(current + 1);
  else modal.close();
});
modal.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') showShot(current - 1);
  if (event.key === 'ArrowRight') showShot(current + 1);
});
document.querySelectorAll('.arrows button').forEach((button, index) => {
  button.onclick = () => {
    const step = strip.children[1].offsetLeft - strip.children[0].offsetLeft;
    const max = strip.scrollWidth - strip.clientWidth;
    let left = strip.scrollLeft + (index ? step : -step);
    if (index && strip.scrollLeft >= max - 1) left = 0;
    if (!index && strip.scrollLeft <= 1) left = max;
    strip.scrollTo({left, behavior:'smooth'});
  };
});
const heroes = document.querySelectorAll('.picker button');
heroes.forEach(button => {
  button.onclick = () => {
    heroes.forEach(item => {
      const active = button === item;
      item.setAttribute('aria-pressed', String(active));
      document.getElementById(item.getAttribute('aria-controls')).hidden = !active;
    });
  };
});
