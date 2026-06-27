document.addEventListener('DOMContentLoaded', () => {
  // --- Navigation & Header ---
  const header = document.getElementById('header');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  // Sticky header on scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Mobile menu toggle
  if (mobileMenuBtn && navMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenuBtn.classList.toggle('open');
      navMenu.classList.toggle('open');
    });

    // Close menu when clicking links
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenuBtn.classList.remove('open');
        navMenu.classList.remove('open');
      });
    });
  }

  // Active section tracking on scroll
  const sections = document.querySelectorAll('section');
  window.addEventListener('scroll', () => {
    let current = '';
    const scrollPos = window.scrollY + 150; // offset for nav height

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });

  // --- Scroll Reveal Animations ---
  const revealElements = document.querySelectorAll('.reveal');
  const revealOnScroll = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target); // Animates once
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => revealOnScroll.observe(el));

  // --- Interactive Menu Filtering ---
  const menuTabBtns = document.querySelectorAll('.menu-tab-btn');
  const menuItemCards = document.querySelectorAll('.menu-item-card');

  menuTabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Toggle active button
      menuTabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      menuItemCards.forEach(card => {
        // Simple fade transition
        card.style.opacity = '0';
        card.style.transform = 'translateY(10px) scale(0.98)';
        
        setTimeout(() => {
          if (filter === 'all' || card.getAttribute('data-category') === filter) {
            card.style.display = 'flex';
            // Trigger animation repaint
            setTimeout(() => {
              card.style.opacity = '1';
              card.style.transform = 'translateY(0) scale(1)';
            }, 50);
          } else {
            card.style.display = 'none';
          }
        }, 300);
      });
    });
  });

  // --- Testimonial Slider ---
  const track = document.getElementById('testimonialTrack');
  const slides = document.querySelectorAll('.testimonial-slide');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const dotsContainer = document.getElementById('sliderDots');

  if (track && slides.length > 0) {
    let currentSlide = 0;
    const slideCount = slides.length;
    let autoPlayInterval;

    // Create navigation dots
    slides.forEach((_, index) => {
      const dot = document.createElement('div');
      dot.classList.add('slider-dot');
      if (index === 0) dot.classList.add('active');
      dot.addEventListener('click', () => {
        goToSlide(index);
        resetAutoPlay();
      });
      dotsContainer.appendChild(dot);
    });

    const dots = document.querySelectorAll('.slider-dot');

    const updateSlider = () => {
      track.style.transform = `translateX(-${currentSlide * 100}%)`;
      dots.forEach((dot, idx) => {
        if (idx === currentSlide) {
          dot.classList.add('active');
        } else {
          dot.classList.remove('active');
        }
      });
    };

    const goToSlide = (index) => {
      currentSlide = (index + slideCount) % slideCount;
      updateSlider();
    };

    const startAutoPlay = () => {
      autoPlayInterval = setInterval(() => {
        goToSlide(currentSlide + 1);
      }, 6000);
    };

    const resetAutoPlay = () => {
      clearInterval(autoPlayInterval);
      startAutoPlay();
    };

    if (prevBtn && nextBtn) {
      prevBtn.addEventListener('click', () => {
        goToSlide(currentSlide - 1);
        resetAutoPlay();
      });
      nextBtn.addEventListener('click', () => {
        goToSlide(currentSlide + 1);
        resetAutoPlay();
      });
    }

    startAutoPlay();
  }

  // --- Interactive FAQ Accordion ---
  const faqHeaders = document.querySelectorAll('.faq-header');

  faqHeaders.forEach(header => {
    header.addEventListener('click', () => {
      const item = header.parentElement;
      const body = item.querySelector('.faq-body');
      const isActive = item.classList.contains('active');

      // Close all other open FAQ items
      document.querySelectorAll('.faq-item').forEach(i => {
        if (i !== item) {
          i.classList.remove('active');
          i.querySelector('.faq-body').style.maxHeight = null;
        }
      });

      // Toggle current item
      if (isActive) {
        item.classList.remove('active');
        body.style.maxHeight = null;
      } else {
        item.classList.add('active');
        body.style.maxHeight = body.scrollHeight + 'px';
      }
    });
  });

  // --- Reservation Form Validation & Feedback ---
  const reservationForm = document.getElementById('reservationForm');
  const bookingCardHeader = document.getElementById('bookingCardHeader');
  const bookingSuccessMessage = document.getElementById('bookingSuccessMessage');
  const successSummary = document.getElementById('successSummary');

  // Populate reservation date select dropdown with next 14 days (without displaying years)
  const dateSelect = document.getElementById('resDate');
  if (dateSelect) {
    const today = new Date();
    for (let i = 0; i < 14; i++) {
      const nextDate = new Date(today);
      nextDate.setDate(today.getDate() + i);
      
      const valStr = nextDate.toISOString().split('T')[0];
      
      let labelStr = nextDate.toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'short',
        day: 'numeric'
      });
      
      if (i === 0) labelStr = `Today (${labelStr})`;
      else if (i === 1) labelStr = `Tomorrow (${labelStr})`;
      
      const option = document.createElement('option');
      option.value = valStr;
      option.textContent = labelStr;
      dateSelect.appendChild(option);
    }
  }

  if (reservationForm) {
    reservationForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Fetch input values
      const name = document.getElementById('resName').value.trim();
      const phone = document.getElementById('resPhone').value.trim();
      const guests = document.getElementById('resGuests').value;
      const date = document.getElementById('resDate').value;
      const time = document.getElementById('resTime').value;
      const requests = document.getElementById('resRequests').value.trim() || 'No special requirements';

      if (!name || !phone || !guests || !date || !time) {
        alert('Please fill out all required fields.');
        return;
      }

      // Format date for display without year
      const formattedDate = new Date(date).toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'short',
        day: 'numeric'
      });

      // Get seating preference text
      const seatingSelect = document.getElementById('resSeating');
      const seatingPref = seatingSelect ? seatingSelect.options[seatingSelect.selectedIndex].text : 'No Preference';

      // Format WhatsApp message
      const waMessage = `*New Table Reservation - SGF Spice Grill Flame (Sector 102)*
---------------------------------
*Guest Name:* ${name}
*Contact No:* ${phone}
*Table for:* ${guests} Guests
*Date:* ${formattedDate}
*Time Slot:* ${time}
*Seating Preference:* ${seatingPref}
*Special Requests:* "${requests}"
---------------------------------
Please confirm our booking. Thank you!`;

      const encodedText = encodeURIComponent(waMessage);
      const waUrl = `https://api.whatsapp.com/message/IJ5LGR7Y7EGVC1?autoload=1&app_absent=0&text=${encodedText}`;

      // Populate success summary with a fallback send button
      successSummary.innerHTML = `
        <div style="margin-bottom: 12px;"><strong>Guest Name:</strong> ${name}</div>
        <div style="margin-bottom: 12px;"><strong>Contact No:</strong> ${phone}</div>
        <div style="margin-bottom: 12px;"><strong>Table for:</strong> ${guests} Guests</div>
        <div style="margin-bottom: 12px;"><strong>Date & Time:</strong> ${formattedDate} at ${time}</div>
        <div style="margin-bottom: 12px;"><strong>Seating Pref:</strong> ${seatingPref}</div>
        <div style="margin-bottom: 12px;"><strong>Special Requests:</strong> "${requests}"</div>
        <div style="margin-top: 24px; text-align: center;">
          <a href="${waUrl}" target="_blank" class="btn btn-primary" style="font-size: 0.95rem; padding: 12px 24px; width: 100%; display: inline-flex; justify-content: center; align-items: center; gap: 8px;">
            Send Details to WhatsApp <i class="fa-brands fa-whatsapp" style="font-size: 1.25rem;"></i>
          </a>
        </div>
        <div style="margin-top: 12px; font-size: 0.82rem; color: #555555; text-align: center; line-height: 1.4;">
          We opened a WhatsApp tab for you. If it didn't load, please click the red button above to complete confirmation.
        </div>
      `;

      // Open WhatsApp chat with prefilled message in a new tab
      window.open(waUrl, '_blank');

      // Animate success screen transition
      reservationForm.style.transition = 'opacity 0.4s ease';
      bookingCardHeader.style.transition = 'opacity 0.4s ease';
      
      reservationForm.style.opacity = '0';
      bookingCardHeader.style.opacity = '0';

      setTimeout(() => {
        reservationForm.style.display = 'none';
        bookingCardHeader.style.display = 'none';
        
        bookingSuccessMessage.style.display = 'block';
        bookingSuccessMessage.style.opacity = '0';
        bookingSuccessMessage.style.transition = 'opacity 0.6s ease';
        
        setTimeout(() => {
          bookingSuccessMessage.style.opacity = '1';
        }, 50);
      }, 400);
    });
  }
});
