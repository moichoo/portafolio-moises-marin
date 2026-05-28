AOS.init({
  duration: 800,
  once: true,
  offset: 80
});

const contactForm = document.querySelector('#contactForm');

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const nombre = document.querySelector('#nombre').value.trim();
  const correo = document.querySelector('#correo').value.trim();
  const mensaje = document.querySelector('#mensaje').value.trim();

  if (!nombre || !correo || !mensaje) {
    alert('Todos los campos son obligatorios');
    return;
  }

  alert(`Gracias por escribir, ${nombre}. Tu mensaje fue registrado.`);
  contactForm.reset();
});
