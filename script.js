// Mobile Menu Toggle
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

if (menuToggle) {
  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });
}

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
      // Close mobile menu if open
      navLinks.classList.remove('active');
    }
  });
});

// Newsletter Subscription with animation
const subscribeBtn = document.getElementById('subscribeBtn');
const emailInput = document.getElementById('emailInput');

if (subscribeBtn) {
  subscribeBtn.addEventListener('click', () => {
    const email = emailInput.value.trim();
    if (email === "" || !email.includes("@")) {
      // Error animation
      emailInput.style.animation = 'shake 0.3s ease';
      setTimeout(() => {
        emailInput.style.animation = '';
      }, 300);
      alert("❌ Please enter a valid email address!");
    } else {
      // Success animation
      subscribeBtn.innerHTML = '🎉 Subscribed!';
      subscribeBtn.style.background = 'linear-gradient(135deg, #00f2fe, #4facfe)';
      alert(`✨ Thanks for joining Fusion! We'll send style inspiration to ${email}`);
      emailInput.value = "";
      setTimeout(() => {
        subscribeBtn.innerHTML = 'Subscribe →';
        subscribeBtn.style.background = '';
      }, 2000);
    }
  });
}

// Carousel Functionality
const carouselTrack = document.getElementById('carouselTrack');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

if (carouselTrack && prevBtn && nextBtn) {
  let currentIndex = 0;
  const cards = document.querySelectorAll('.product-card');
  const cardsPerView = window.innerWidth > 1024 ? 4 : window.innerWidth > 768 ? 3 : 1;
  const cardWidth = 300; // width + gap
  
  function updateCarousel() {
    const maxIndex = Math.max(0, cards.length - cardsPerView);
    currentIndex = Math.min(currentIndex, maxIndex);
    currentIndex = Math.max(0, currentIndex);
    carouselTrack.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
  }
  
  nextBtn.addEventListener('click', () => {
    const maxIndex = Math.max(0, cards.length - cardsPerView);
    if (currentIndex < maxIndex) {
      currentIndex++;
      updateCarousel();
    }
  });
  
  prevBtn.addEventListener('click', () => {
    if (currentIndex > 0) {
      currentIndex--;
      updateCarousel();
    }
  });
  
  window.addEventListener('resize', () => {
    updateCarousel();
  });
}

// Quick Add Button Animation
document.querySelectorAll('.quick-add').forEach(button => {
  button.addEventListener('click', (e) => {
    e.target.innerHTML = '✓ Added!';
    e.target.style.background = 'linear-gradient(135deg, #00f2fe, #4facfe)';
    setTimeout(() => {
      e.target.innerHTML = 'Quick Add';
      e.target.style.background = '';
    }, 1500);
  });
});

// Animate brand cards on scroll
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

document.querySelectorAll('.brand-card, .lookbook-item, .product-card').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'all 0.6s ease';
  observer.observe(el);
});

// Hover effect for lookbook items
document.querySelectorAll('.lookbook-item').forEach(item => {
  item.addEventListener('mouseenter', () => {
    const img = item.querySelector('.lookbook-img');
    if (img) {
      img.style.transform = 'scale(1.1)';
    }
  });
  
  item.addEventListener('mouseleave', () => {
    const img = item.querySelector('.lookbook-img');
    if (img) {
      img.style.transform = 'scale(1)';
    }
  });
});

// Add floating animation to badges
const badges = document.querySelectorAll('.hero-badge, .section-tag');
badges.forEach(badge => {
  badge.style.animation = 'pulse 2s infinite';
});

// Console welcome message
console.log('%c✨ Welcome to FUSION Fashion! ✨', 'color: #667eea; font-size: 20px; font-weight: bold;');
console.log('%cYour style destination for streetwear & luxury', 'color: #764ba2; font-size: 14px;');