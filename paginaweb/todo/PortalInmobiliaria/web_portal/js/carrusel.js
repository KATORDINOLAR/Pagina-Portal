let slideIndex = 0;
let intervalo;
let slideIndexInicio = 0;
let intervaloInicio;

// Iniciar el carrusel cuando se carga la página
document.addEventListener('DOMContentLoaded', function() {
    iniciarCarrusel();
    iniciarCarruselInicio();
    iniciarCarruselTestimonio();

    // Pausar el carrusel al pasar el mouse
    const carruselContainer = document.querySelector('.carrusel-container');
    if (carruselContainer) {
        carruselContainer.addEventListener('mouseenter', function() {
            clearInterval(intervalo);
        });
        carruselContainer.addEventListener('mouseleave', function() {
            intervalo = setInterval(function() {
                cambiarSlide(1);
            }, 4000);
        });
    }

    // Pausar el carrusel de testimonios al pasar el mouse
    const testimonioContainer = document.querySelector('.testimonio-carrusel-container');
    if (testimonioContainer) {
        testimonioContainer.addEventListener('mouseenter', function() {
            clearInterval(intervaloTestimonio);
        });
        testimonioContainer.addEventListener('mouseleave', function() {
            intervaloTestimonio = setInterval(function() {
                cambiarSlideTestimonio(1);
            }, 5000);
        });
    }
});

function iniciarCarrusel() {
    mostrarSlide(slideIndex);
    // Cambiar automáticamente cada 4 segundos
    intervalo = setInterval(function() {
        cambiarSlide(1);
    }, 4000);
}

function cambiarSlide(n) {
    mostrarSlide(slideIndex += n);
}

function irASlide(n) {
    mostrarSlide(slideIndex = n);
}

function mostrarSlide(n) {
    const slides = document.querySelectorAll('.tes'); // Corrige el selector
    if (slides.length === 0) return;
    if (n >= slides.length) {
        slideIndex = 0;
    }
    if (n < 0) {
        slideIndex = slides.length - 1;
    }
    slides.forEach(slide => {
        slide.classList.remove('active');
    });
    slides[slideIndex].classList.add('active');
}

// Carrusel para la página inicio
function iniciarCarruselInicio() {
    mostrarSlideInicio(slideIndexInicio);
    intervaloInicio = setInterval(function() {
        cambiarSlideInicio(1);
    }, 4000);
}

function cambiarSlideInicio(n) {
    mostrarSlideInicio(slideIndexInicio += n);
}

function mostrarSlideInicio(n) {
    const slides = document.querySelectorAll('.carousel-slide');
    
    if (n >= slides.length) {
        slideIndexInicio = 0;
    }
    if (n < 0) {
        slideIndexInicio = slides.length - 1;
    }
    
    slides.forEach(slide => {
        slide.classList.remove('active');
    });
    
    slides[slideIndexInicio].classList.add('active');
}

// Carrusel de testimonios
let testimonioIndex = 0;
let intervaloTestimonio;

document.addEventListener('DOMContentLoaded', function() {
    iniciarCarruselTestimonio();
});

function iniciarCarruselTestimonio() {
    mostrarSlideTestimonio(testimonioIndex);
    intervaloTestimonio = setInterval(function() {
        cambiarSlideTestimonio(1);
    }, 5000); // Cambia cada 5 segundos
}

function cambiarSlideTestimonio(n) {
    mostrarSlideTestimonio(testimonioIndex += n);
}

function mostrarSlideTestimonio(n) {
    const slides = document.querySelectorAll('.testimonio-slide');
    if (slides.length === 0) return;
    if (n >= slides.length) {
        testimonioIndex = 0;
    }
    if (n < 0) {
        testimonioIndex = slides.length - 1;
    }
    slides.forEach(slide => {
        slide.classList.remove('active');
    });
    slides[testimonioIndex].classList.add('active');
}

// Pausar el carrusel al pasar el mouse
const carruselContainer = document.querySelector('.carrusel-container');
if (carruselContainer) {
    carruselContainer.addEventListener('mouseenter', function() {
        clearInterval(intervalo);
    });
    
    carruselContainer.addEventListener('mouseleave', function() {
        intervalo = setInterval(function() {
            cambiarSlide(1);
        }, 4000);
    });
}

// Opcional: Pausar el carrusel de testimonios al pasar el mouse
const testimonioContainer = document.querySelector('.testimonio-carrusel-container');
if (testimonioContainer) {
    testimonioContainer.addEventListener('mouseenter', function() {
        clearInterval(intervaloTestimonio);
    });
    testimonioContainer.addEventListener('mouseleave', function() {
        intervaloTestimonio = setInterval(function() {
            cambiarSlideTestimonio(1);
        }, 5000);
    });
}

function navigateCarousel(direction) {
    if (direction === 'prev') {
        cambiarSlide(-1); // Move to the previous slide
    } else if (direction === 'next') {
        cambiarSlide(1); // Move to the next slide
    }
}

// Agregar soporte para teclado
document.addEventListener('keydown', function(e) {
    if (e.key === 'ArrowLeft') {
        cambiarSlide(-1);
    } else if (e.key === 'ArrowRight') {
        cambiarSlide(1);
    }
});
