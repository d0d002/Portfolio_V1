document.addEventListener('DOMContentLoaded', () => {
  // ScrollReveal is defined because the script is loaded in the <head> before this script runs.

  // ScrollReveal Animation
  const sr = ScrollReveal({
    distance: '60px',
    duration: 2500,
    delay: 400,
    reset: false,
  });

  sr.reveal('.sr-item', { origin: 'bottom', interval: 200 });
  sr.reveal('.animate-fade-in-right', { origin: 'left' });
  sr.reveal('.animate-fade-in-left', { origin: 'right' });

  // Header scroll effect
  window.addEventListener('scroll', () => {
    const header = document.getElementById('header');
    if (window.scrollY > 50) {
      header.style.background = 'rgba(17, 24, 39, 0.8)'; // bg-gray-900 with opacity
      header.style.backdropFilter = 'blur(10px)';
    } else {
      header.style.background = 'transparent';
      header.style.backdropFilter = 'none';
    }
  });

  // Modal functionality
  const openModalButtons = document.querySelectorAll('.open-modal-btn');
  const closeModalButtons = document.querySelectorAll('.close-modal-btn');
  const modals = document.querySelectorAll('.modal');

  const openModal = (modal) => {
    if (modal) {
      modal.classList.remove('hidden');
      modal.classList.add('flex');
      document.body.style.overflow = 'hidden'; // Prevent background scrolling
    }
  };

  const closeModal = (modal) => {
    if (modal) {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
      document.body.style.overflow = ''; // Restore background scrolling
    }
  };

  openModalButtons.forEach(button => {
    button.addEventListener('click', (e) => {
      e.preventDefault();
      const modalId = button.getAttribute('data-modal-target');
      const modal = document.getElementById(modalId);
      openModal(modal);
    });
  });

  const closeAllModals = () => {
    modals.forEach(modal => closeModal(modal));
  };

  closeModalButtons.forEach(button => {
    button.addEventListener('click', () => {
      closeAllModals();
    });
  });

  // Close modal when clicking on the backdrop
  modals.forEach(modal => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        closeAllModals();
      }
    });
  });
});
