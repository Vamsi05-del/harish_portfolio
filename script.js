// Wait until DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  const hamburger = document.querySelector('#hamburger');
  const navLinks  = document.querySelector('#nav-links');

  if (!hamburger || !navLinks) return;

  // Helpers to show/hide using inline style (works even if CSS isn't applied)
  const showMenu = () => {
    navLinks.classList.add('active');
    navLinks.style.display = 'flex';      // force visible on mobile
  };
  const hideMenu = () => {
    navLinks.classList.remove('active');
    navLinks.style.display = '';          // let CSS control on desktop
  };

  // Toggle hamburger menu on mobile
  hamburger.addEventListener('click', (e) => {
    e.stopPropagation();
    if (navLinks.classList.contains('active')) {
      hideMenu();
    } else {
      showMenu();
    }
  });

  // Close when clicking outside
  document.addEventListener('click', (e) => {
    if (navLinks.classList.contains('active') && !navLinks.contains(e.target) && e.target !== hamburger) {
      hideMenu();
    }
  });

  // Close after clicking a nav link
  navLinks.addEventListener('click', (e) => {
    if (e.target.matches('a')) hideMenu();
  });

  // Keep things tidy when resizing
  window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
      navLinks.style.display = '';
      navLinks.classList.remove('active');
    }
  });

  // Auto-scroll certifications slider
  const certSlider = document.querySelector('.cert-slider');
  if (certSlider) {
      let autoScroll = setInterval(() => {
          if (Math.ceil(certSlider.scrollLeft + certSlider.clientWidth) >= certSlider.scrollWidth) {
              certSlider.scrollTo({ left: 0, behavior: 'smooth' });
          } else {
              certSlider.scrollBy({ left: 1, behavior: 'smooth' });
          }
      }, 15);

      certSlider.addEventListener('mouseover', () => clearInterval(autoScroll));
      certSlider.addEventListener('mouseout', () => {
          autoScroll = setInterval(() => {
              if (Math.ceil(certSlider.scrollLeft + certSlider.clientWidth) >= certSlider.scrollWidth) {
                  certSlider.scrollTo({ left: 0, behavior: 'smooth' });
              } else {
                  certSlider.scrollBy({ left: 1, behavior: 'smooth' });
              }
          }, 15);
      });
  }

  // Typing Animation
  const texts = ["UI/UX Designer", "Frontend Designer", "App Developer"];
  const typingElement = document.querySelector(".typing-text");

  if (typingElement) {
    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typingSpeed = 120;
    const deletingSpeed = 80;
    const delayBetween = 1500;

    function type() {
      const currentText = texts[textIndex];

      if (!isDeleting) {
        typingElement.textContent = currentText.substring(0, charIndex + 1);
        charIndex++;
        if (charIndex === currentText.length) {
          isDeleting = true;
          setTimeout(type, delayBetween);
          return;
        }
      } else {
        typingElement.textContent = currentText.substring(0, charIndex - 1);
        charIndex--;
        if (charIndex === 0) {
          isDeleting = false;
          textIndex = (textIndex + 1) % texts.length;
        }
      }
      setTimeout(type, isDeleting ? deletingSpeed : typingSpeed);
    }

    setTimeout(type, 100); // Small delay to ensure DOM is ready
  }
});

// Navbar active underline on click
const navLinksAll = document.querySelectorAll('#nav-links a');

navLinksAll.forEach(link => {
  link.addEventListener('click', () => {
    navLinksAll.forEach(l => l.classList.remove('active'));
    link.classList.add('active');
  });
});