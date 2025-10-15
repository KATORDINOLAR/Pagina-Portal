// JavaScript para el carrusel de testimonios
document.addEventListener('DOMContentLoaded', function() {
    const carousel = document.querySelector('.carousel');
    const cards = document.querySelectorAll('.card');
    const cardWidth = cards[0].offsetWidth + 40; // Ancho de la tarjeta + margen
    let currentPosition = 0;
    let isScrolling = false;

    // Función para mover el carrusel
    function moveCarousel(direction) {
        if (isScrolling) return;
        
        isScrolling = true;
        const maxPosition = -((cards.length - 1) * cardWidth);
        
        currentPosition += direction * cardWidth;
        
        // Limitar el desplazamiento
        if (currentPosition > 0) {
            currentPosition = 0;
        } else if (currentPosition < maxPosition) {
            currentPosition = maxPosition;
        }
        
        // Aplicar la transformación con animación suave
        carousel.style.transition = 'transform 0.5s ease-in-out';
        carousel.style.transform = `translateX(${currentPosition}px)`;
        
        // Resetear el flag después de la animación
        setTimeout(() => {
            isScrolling = false;
        }, 500);
    }

    // Hacer la función global para que pueda ser llamada desde HTML
    window.moveCarousel = moveCarousel;

    // Navegación con teclado
    document.addEventListener('keydown', function(e) {
        if (e.key === 'ArrowLeft') {
            moveCarousel(1);
        } else if (e.key === 'ArrowRight') {
            moveCarousel(-1);
        }
    });

    // Swipe para dispositivos táctiles
    let startX = 0;
    let currentX = 0;

    carousel.addEventListener('touchstart', function(e) {
        startX = e.touches[0].clientX;
    }, { passive: true });

    carousel.addEventListener('touchmove', function(e) {
        if (!isScrolling) {
            currentX = e.touches[0].clientX;
        }
    }, { passive: true });

    carousel.addEventListener('touchend', function() {
        if (!isScrolling) {
            const diff = startX - currentX;
            if (Math.abs(diff) > 50) { // Umbral mínimo para considerar swipe
                if (diff > 0) {
                    moveCarousel(-1); // Swipe izquierda
                } else {
                    moveCarousel(1); // Swipe derecha
                }
            }
        }
    }, { passive: true });

    // Auto-scroll opcional (descomentar si se desea)
    /*
    setInterval(() => {
        if (!isScrolling) {
            if (currentPosition <= -((cards.length - 1) * cardWidth)) {
                // Volver al inicio
                currentPosition = 0;
                carousel.style.transition = 'transform 0.5s ease-in-out';
                carousel.style.transform = `translateX(${currentPosition}px)`;
            } else {
                moveCarousel(-1);
            }
        }
    }, 5000);
    */

    // Ajustar el carrusel al redimensionar la ventana
    window.addEventListener('resize', function() {
        cardWidth = cards[0].offsetWidth + 40;
        carousel.style.transition = 'none';
        carousel.style.transform = `translateX(${currentPosition}px)`;
    });

    // Efecto de parallax en el hero section
    const heroSection = document.querySelector('.testimonios-hero');
    if (heroSection) {
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;
            heroSection.style.backgroundPositionY = rate + 'px';
        });
    }

    // Animación de aparición de las tarjetas
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observar cada tarjeta
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
});
