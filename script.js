// Scroll suave (opcional, já funciona com scroll-behavior: smooth)

const leftArrow = document.querySelector('.arrow.left');
const rightArrow = document.querySelector('.arrow.right');
const carrossel = document.querySelector('.imagens-circulares');

leftArrow.addEventListener('click', () => {
  carrossel.scrollBy({ left: -200, behavior: 'smooth' });
});

rightArrow.addEventListener('click', () => {
  carrossel.scrollBy({ left: 200, behavior: 'smooth' });
});
