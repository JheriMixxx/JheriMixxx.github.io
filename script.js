
// Toggle menú móvil
document.getElementById('menu-toggle').addEventListener('click', function() {
  document.getElementById('nav-menu').classList.toggle('show');
});

// Slider básico
const slides = document.getElementById('slides');
const totalSlides = slides.children.length;
let index = 0;

document.getElementById('prev').addEventListener('click', () => {
  index = index > 0 ? index - 1 : totalSlides - 1;
  slides.style.transform = `translateX(-${index * 100}%)`;
});

document.getElementById('next').addEventListener('click', () => {
  index = index < totalSlides - 1 ? index + 1 : 0;
  slides.style.transform = `translateX(-${index * 100}%)`;
});

// Slide automático cada 5 segundos
setInterval(() => document.getElementById('next').click(), 5000);
