document.addEventListener('DOMContentLoaded', () => {
  const filterButtons = document.querySelectorAll('.filter-button');
  const serviceCards = document.querySelectorAll('.service-card');
  const calculatorService = document.getElementById('calculator-service');
  const calculatorVolume = document.getElementById('calculator-volume');
  const calculatorResult = document.getElementById('calculator-result');
  const contactForm = document.getElementById('contact-form');
  const contactEmail = document.getElementById('contact-email');
  const contactPhone = document.getElementById('contact-phone');
  const contactName = document.getElementById('contact-name');

  const servicePrices = {
    home: 35000,
    office: 45000,
    windows: 18000,
  };

  const volumeMultiplier = {
    small: 1,
    medium: 1.5,
    large: 2.1,
  };

  function updateCalculator() {
    const service = calculatorService.value;
    const volume = calculatorVolume.value;
    const basePrice = servicePrices[service] || 0;
    const multiplier = volumeMultiplier[volume] || 1;
    const total = Math.round(basePrice * multiplier / 1000) * 1000;
    calculatorResult.textContent = `${total.toLocaleString('kk-KZ')} ₸`;
  }

  function setActiveFilter(button) {
    filterButtons.forEach((item) => item.classList.remove('active'));
    button.classList.add('active');
    const filterValue = button.dataset.filter;
    serviceCards.forEach((card) => {
      card.style.display = filterValue === 'all' || card.dataset.category === filterValue ? 'grid' : 'none';
    });
  }

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => setActiveFilter(button));
  });

  updateCalculator();
  calculatorService.addEventListener('change', updateCalculator);
  calculatorVolume.addEventListener('change', updateCalculator);

  function validateEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  function validatePhone(value) {
    return /^(?:\+7|7|8)?[\s-]?(\d{3})[\s-]?(\d{3})[\s-]?(\d{2})[\s-]?(\d{2})$/.test(value);
  }

  function clearErrors() {
    [contactName, contactEmail, contactPhone].forEach((input) => {
      input.classList.remove('input-error');
    });
  }

  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    clearErrors();

    let isValid = true;
    const emailValue = contactEmail.value.trim();
    const phoneValue = contactPhone.value.trim();
    const nameValue = contactName.value.trim();

    if (!nameValue) {
      contactName.classList.add('input-error');
      isValid = false;
    }

    if (!validateEmail(emailValue)) {
      contactEmail.classList.add('input-error');
      isValid = false;
    }

    if (!validatePhone(phoneValue)) {
      contactPhone.classList.add('input-error');
      isValid = false;
    }

    if (!isValid) {
      return;
    }

    alert('Хабарламаңыз сәтті жіберілді!');
    contactForm.reset();
    updateCalculator();
  });

  const navLinks = document.querySelectorAll('.nav-menu a');
  const sections = document.querySelectorAll('section[id]');

  function updateActiveNav() {
    const scrollPosition = window.scrollY + window.innerHeight / 3;
    sections.forEach((section) => {
      const top = section.offsetTop;
      const bottom = top + section.offsetHeight;
      const link = document.querySelector(`.nav-menu a[href="#${section.id}"]`);
      if (scrollPosition >= top && scrollPosition < bottom) {
        navLinks.forEach((navItem) => navItem.classList.remove('active'));
        if (link) link.classList.add('active');
      }
    });
  }

  updateActiveNav();
  window.addEventListener('scroll', updateActiveNav);
});