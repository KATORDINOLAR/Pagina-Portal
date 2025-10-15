document.addEventListener('DOMContentLoaded', () => {
  const currentPath = window.location.pathname.split('/').pop();
  const navLinks = document.querySelectorAll('.nav-links a');

  navLinks.forEach(link => {
    const linkPage = link.getAttribute('href');
    if (linkPage === currentPath) {
      link.classList.add('nav-active');
      link.classList.remove('nav-inactive');
    } else {
      link.classList.remove('nav-active');
      link.classList.add('nav-inactive');
    }
  });
});
