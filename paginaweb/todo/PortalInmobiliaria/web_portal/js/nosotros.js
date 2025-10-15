document.addEventListener('DOMContentLoaded', () => {
  const testimonios = document.querySelectorAll('.testimonio');
  let currentIndex = 0;
  const intervalTime = 5000; // 5 segundos

  function showTestimonio(index) {
    testimonios.forEach((testimonio, i) => {
      testimonio.classList.toggle('active', i === index);
    });
  }

  function nextTestimonio() {
    currentIndex = (currentIndex + 1) % testimonios.length;
    showTestimonio(currentIndex);
  }

  showTestimonio(currentIndex);
  setInterval(nextTestimonio, intervalTime);
});
