function toggleMenu() {
  const menu = document.getElementById('menu');
  const bars = document.querySelectorAll('.menu-icon .bar');

  // Si el menú está visible, ocultarlo
  if (menu.style.left === '0px') {
    menu.style.left = '-250px';
    // Regresar las barras a su estado original
    bars[0].style.transform = 'rotate(0)';
    bars[1].style.opacity = '1';
    bars[2].style.transform = 'rotate(0)';
  } else {
    menu.style.left = '0px';
    // Transformar las barras para formar una "X"
    bars[0].style.transform = 'rotate(45deg) translateY(10px)';
    bars[1].style.opacity = '0';
    bars[2].style.transform = 'rotate(-45deg) translateY(-10px)';
  }
}
