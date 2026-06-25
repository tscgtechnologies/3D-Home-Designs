document.addEventListener('DOMContentLoaded', () => {

  /* ==========================================================================
     STICKY HEADER & NAV ACTIVE LINK ON SCROLL
     ========================================================================== */
  const header = document.getElementById('main-header');
  const sections = document.querySelectorAll('section, main > section');
  const navLinks = document.querySelectorAll('.nav-links a');

  window.addEventListener('scroll', () => {
    // Add/remove scrolled class for header styles
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Dynamic active link highlighting on scroll
    let currentId = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120; // adjust offset for header height
      const sectionHeight = section.clientHeight;
      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        currentId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentId}`) {
        link.classList.add('active');
      }
    });
  });

  /* ==========================================================================
     MOBILE HAMBURGER MENU & DRAWER TOGGLE
     ========================================================================== */
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const navDrawer = document.getElementById('nav-drawer');
  const navOverlay = document.getElementById('nav-overlay');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  function toggleMobileMenu() {
    hamburgerBtn.classList.toggle('active');
    navDrawer.classList.toggle('active');
    navOverlay.classList.toggle('active');
    
    // Prevent body scrolling when mobile menu is active
    if (navDrawer.classList.contains('active')) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }

  function closeMobileMenu() {
    hamburgerBtn.classList.remove('active');
    navDrawer.classList.remove('active');
    navOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  hamburgerBtn.addEventListener('click', toggleMobileMenu);
  navOverlay.addEventListener('click', closeMobileMenu);
  
  mobileLinks.forEach(link => {
    link.addEventListener('click', closeMobileMenu);
  });

  /* ==========================================================================
     PORTFOLIO GRID FILTER FUNCTIONALITY
     ========================================================================== */
  const filterButtons = document.querySelectorAll('.filter-btn');
  const portfolioItems = document.querySelectorAll('.portfolio-item');

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      // Toggle active button class
      filterButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');

      const filterValue = button.getAttribute('data-filter');

      portfolioItems.forEach(item => {
        const itemCategories = item.getAttribute('data-category').split(' ');

        if (filterValue === 'all' || itemCategories.includes(filterValue)) {
          item.classList.remove('hidden');
          // Restart animation if visible
          item.style.animation = 'none';
          item.offsetHeight; // trigger reflow
          item.style.animation = '';
        } else {
          item.classList.add('hidden');
        }
      });
    });
  });

  /* ==========================================================================
     CONTACT FORM VALIDATION & WHATSAPP REDIRECT
     ========================================================================== */
  const enquiryForm = document.getElementById('enquiry-form');
  const nameInput = document.getElementById('form-name');
  const phoneInput = document.getElementById('form-phone');
  const locationInput = document.getElementById('form-location');
  const serviceInput = document.getElementById('form-service');
  const messageInput = document.getElementById('form-message');

  // Input helper to clear error border on input/change
  const inputsArray = [nameInput, phoneInput, locationInput, serviceInput, messageInput];
  inputsArray.forEach(input => {
    const errorSpan = document.getElementById(`error-${input.id.replace('form-', '')}`);
    
    input.addEventListener('input', () => {
      input.style.borderColor = '';
      if (errorSpan) errorSpan.style.display = 'none';
    });

    if (input.tagName === 'SELECT') {
      input.addEventListener('change', () => {
        input.style.borderColor = '';
        if (errorSpan) errorSpan.style.display = 'none';
      });
    }
  });

  enquiryForm.addEventListener('submit', (e) => {
    e.preventDefault();
    let isValid = true;

    // Reset error visuals
    inputsArray.forEach(input => {
      input.style.borderColor = '';
      const errorSpan = document.getElementById(`error-${input.id.replace('form-', '')}`);
      if (errorSpan) errorSpan.style.display = 'none';
    });

    // Name Validation
    if (!nameInput.value.trim()) {
      isValid = false;
      nameInput.style.borderColor = '#D32F2F';
      document.getElementById('error-name').style.display = 'block';
    }

    // Phone Validation (basic 10 digit check)
    const cleanPhone = phoneInput.value.replace(/\D/g, '');
    if (cleanPhone.length < 10 || cleanPhone.length > 12) {
      isValid = false;
      phoneInput.style.borderColor = '#D32F2F';
      document.getElementById('error-phone').style.display = 'block';
    }

    // Location Validation
    if (!locationInput.value.trim()) {
      isValid = false;
      locationInput.style.borderColor = '#D32F2F';
      document.getElementById('error-location').style.display = 'block';
    }

    // Service Select Validation
    if (!serviceInput.value) {
      isValid = false;
      serviceInput.style.borderColor = '#D32F2F';
      document.getElementById('error-service').style.display = 'block';
    }

    // Message Validation
    if (!messageInput.value.trim()) {
      isValid = false;
      messageInput.style.borderColor = '#D32F2F';
      document.getElementById('error-message').style.display = 'block';
    }

    // Redirect to WhatsApp on successful validation
    if (isValid) {
      const name = nameInput.value.trim();
      const location = locationInput.value.trim();
      const service = serviceInput.value;
      const message = messageInput.value.trim();
      
      const whatsappNumber = '919703999559';
      
      // WhatsApp message format:
      // Hello 3D Home Designs, my name is [Name]. I am from [Location]. I need help with [Service Required]. My message: [Message]
      const textMessage = `Hello 3D Home Designs, my name is ${name}. I am from ${location}. I need help with ${service}. My message: ${message}`;
      
      const encodedText = encodeURIComponent(textMessage);
      const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedText}`;

      // Open in a new tab or window
      window.open(whatsappUrl, '_blank');
      
      // Reset form fields
      enquiryForm.reset();
    }
  });

  /* ==========================================================================
     BACK TO TOP BUTTON
     ========================================================================== */
  const backToTopBtn = document.getElementById('back-to-top-btn');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      backToTopBtn.classList.add('show');
    } else {
      backToTopBtn.classList.remove('show');
    }
  });

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  /* ==========================================================================
     SCROLL REVEAL ANIMATIONS (Intersection Observer)
     ========================================================================== */
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
  };

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        // Once shown, we stop observing this element
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  const animatedElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  animatedElements.forEach(el => revealObserver.observe(el));

});
