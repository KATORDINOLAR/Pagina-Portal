// JavaScript para el carrusel automático en la página Inicio

document.addEventListener('DOMContentLoaded', () => {
  // Carrusel automático
  const slideContainer = document.querySelector('.carousel-slide');
  if (slideContainer) {
    const slides = document.querySelectorAll('.carousel-slide img');
    let counter = 0;
    const size = slides[0]?.clientWidth || 0;

    function nextSlide() {
      counter++;
      if (counter >= slides.length) {
        counter = 0;
      }
      slideContainer.style.transform = 'translateX(' + (-size * counter) + 'px)';
    }

    if (slides.length > 0) {
      setInterval(nextSlide, 4000);
    }
  }

  // Funcionalidad del formulario
  const formContainer = document.querySelector('.form-background');
  if (formContainer) {
    const form = formContainer.querySelector('form');
    const submitBtn = formContainer.querySelector('.submit-btn');
    
    if (form && submitBtn) {
      // Crear elemento de mensaje de éxito
      const successMessage = document.createElement('div');
      successMessage.className = 'success-message hidden';
      successMessage.textContent = '¡Mensaje enviado exitosamente! Un asesor se contactará contigo pronto.';
      successMessage.style.cssText = `
        background-color: #4CAF50;
        color: white;
        padding: 15px;
        border-radius: 5px;
        text-align: center;
        font-weight: bold;
        margin-top: 20px;
        display: none;
      `;
      
      // Insertar el mensaje después del botón
      submitBtn.parentNode.insertBefore(successMessage, submitBtn.nextSibling);
      
      // Manejar el envío del formulario
      form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Validar que todos los campos estén llenos
        const inputs = form.querySelectorAll('input[required]');
        let isValid = true;
        
        inputs.forEach(input => {
          if (!input.value.trim()) {
            isValid = false;
            input.style.borderColor = '#ff0000';
          } else {
            input.style.borderColor = '#ccc';
          }
        });
        
        // Validar checkbox de términos
        const terminos = document.getElementById('terminos');
        if (!terminos.checked) {
          isValid = false;
          terminos.parentNode.style.color = '#ff0000';
        } else {
          terminos.parentNode.style.color = '';
        }
        
        if (isValid) {
          // Ocultar el botón
          submitBtn.style.display = 'none';
          
          // Mostrar mensaje de éxito
          successMessage.style.display = 'block';
          
          // Limpiar el formulario después de 3 segundos
          setTimeout(() => {
            form.reset();
            successMessage.style.display = 'none';
            submitBtn.style.display = 'block';
            
            // Restablecer colores de borde
            inputs.forEach(input => {
              input.style.borderColor = '#ccc';
            });
            terminos.parentNode.style.color = '';
          }, 3000);
        }
      });
    }
  }
});
