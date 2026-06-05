/* main.js - Interactive Scripts and Premium Animations for Aiora Academy */

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initMobileMenu();
  initCanvasParticles();
  initTimelineProgress();
  initScrollAnimations();
  initStatsCounter();
  initFaqAccordion();
});

/* 1. Header scroll effect and active link tracking */
function initNavbar() {
  const header = document.querySelector('header');
  const navItems = document.querySelectorAll('.nav-item');
  const sections = document.querySelectorAll('section');

  window.addEventListener('scroll', () => {
    // Add scrolled class to header
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Active navigation item highlight on scroll
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (window.scrollY >= (sectionTop - 220)) {
        current = section.getAttribute('id');
      }
    });

    navItems.forEach(item => {
      item.classList.remove('active');
      if (item.getAttribute('href') === `#${current}`) {
        item.classList.add('active');
      }
    });
  });
}

/* 2. Mobile menu toggle */
function initMobileMenu() {
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  const navWrapper = document.querySelector('.nav-wrapper');
  const navItems = document.querySelectorAll('.nav-links a');

  if (!hamburger) return;

  hamburger.addEventListener('click', () => {
    if (navLinks) navLinks.classList.toggle('active');
    if (navWrapper) navWrapper.classList.toggle('active');
  });

  // Close menu when clicking a link
  navItems.forEach(item => {
    item.addEventListener('click', () => {
      if (navLinks) navLinks.classList.remove('active');
      if (navWrapper) navWrapper.classList.remove('active');
    });
  });
}

/* 3. Interactive canvas particle background */
function initCanvasParticles() {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let particlesArray = [];
  let numberOfParticles = 70;

  // Set canvas size
  function setCanvasSize() {
    canvas.width = canvas.parentElement.offsetWidth;
    canvas.height = canvas.parentElement.offsetHeight;
  }
  setCanvasSize();
  window.addEventListener('resize', setCanvasSize);

  // Mouse interaction
  let mouse = {
    x: null,
    y: null,
    radius: 120
  };

  window.addEventListener('mousemove', (event) => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = event.clientX - rect.left;
    mouse.y = event.clientY - rect.top;
  });

  window.addEventListener('mouseleave', () => {
    mouse.x = null;
    mouse.y = null;
  });

  // Particle Class
  class Particle {
    constructor() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 2 + 1;
      this.speedX = (Math.random() - 0.5) * 0.5;
      this.speedY = (Math.random() - 0.5) * 0.5;
      this.opacity = Math.random() * 0.4 + 0.15;
    }

    update() {
      this.x += this.speedX;
      this.y += this.speedY;

      // Bounce off boundaries
      if (this.x > canvas.width || this.x < 0) this.speedX = -this.speedX;
      if (this.y > canvas.height || this.y < 0) this.speedY = -this.speedY;

      // Mouse interactive push
      if (mouse.x != null && mouse.y != null) {
        let dx = this.x - mouse.x;
        let dy = this.y - mouse.y;
        let distance = Math.sqrt(dx * dx + dy * dy);
        if (distance < mouse.radius) {
          let force = (mouse.radius - distance) / mouse.radius;
          let directionX = dx / distance;
          let directionY = dy / distance;
          this.x += directionX * force * 1.5;
          this.y += directionY * force * 1.5;
        }
      }
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(0, 198, 122, ${this.opacity})`;
      ctx.shadowBlur = 8;
      ctx.shadowColor = '#00C67A';
      ctx.fill();
      ctx.shadowBlur = 0; // Reset shadow blur for performance
    }
  }

  // Populate particles
  function init() {
    particlesArray = [];
    for (let i = 0; i < numberOfParticles; i++) {
      particlesArray.push(new Particle());
    }
  }
  init();

  // Draw connections between nearby particles
  function connect() {
    let opacityValue = 1;
    for (let a = 0; a < particlesArray.length; a++) {
      for (let b = a; b < particlesArray.length; b++) {
        let dx = particlesArray[a].x - particlesArray[b].x;
        let dy = particlesArray[a].y - particlesArray[b].y;
        let distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < 110) {
          opacityValue = 1 - (distance / 110);
          ctx.strokeStyle = `rgba(0, 198, 122, ${opacityValue * 0.12})`;
          ctx.lineWidth = 0.6;
          ctx.beginPath();
          ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
          ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
          ctx.stroke();
        }
      }

      // Draw connections to mouse
      if (mouse.x != null && mouse.y != null) {
        let dxMouse = particlesArray[a].x - mouse.x;
        let dyMouse = particlesArray[a].y - mouse.y;
        let distMouse = Math.sqrt(dxMouse * dxMouse + dyMouse * dyMouse);
        if (distMouse < mouse.radius) {
          opacityValue = 1 - (distMouse / mouse.radius);
          ctx.strokeStyle = `rgba(0, 227, 138, ${opacityValue * 0.2})`;
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
      }
    }
  }

  // Animation Loop
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < particlesArray.length; i++) {
      particlesArray[i].update();
      particlesArray[i].draw();
    }
    connect();
    requestAnimationFrame(animate);
  }
  animate();

  // Handle resizing re-init
  window.addEventListener('resize', () => {
    init();
  });
}

/* 4. Timeline glowing line height based on scroll */
function initTimelineProgress() {
  const timeline = document.querySelector('.timeline-wrapper');
  const progressLine = document.querySelector('.timeline-progress');
  if (!timeline || !progressLine) return;

  window.addEventListener('scroll', () => {
    const timelineRect = timeline.getBoundingClientRect();
    const windowHeight = window.innerHeight;

    // Calculate how much of the timeline is visible/scrolled past
    const timelineHeight = timelineRect.height;
    const startTrigger = windowHeight * 0.7; // Start growing progress line early
    const currentScrollY = startTrigger - timelineRect.top;

    let scrollPercent = (currentScrollY / timelineHeight) * 100;
    scrollPercent = Math.max(0, Math.min(100, scrollPercent)); // Bound between 0% and 100%
    
    progressLine.style.height = `${scrollPercent}%`;
  });
}

/* 5. Scroll animation: Fade-in timeline cards using IntersectionObserver */
function initScrollAnimations() {
  const steps = document.querySelectorAll('.timeline-step');
  
  const stepObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  }, {
    threshold: 0.2,
    rootMargin: '0px 0px -40px 0px' // Trigger slightly before it hits center screen
  });

  steps.forEach(step => {
    stepObserver.observe(step);
  });
}



/* 7. Success section metric digit rolls on view */
function initStatsCounter() {
  const stats = document.querySelectorAll('.stat-number');
  if (stats.length === 0) return;

  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const statEl = entry.target;
        const targetValue = statEl.getAttribute('data-value');
        const suffix = statEl.getAttribute('data-suffix') || '';
        
        // Skip text-only stats if parsing fails
        let start = 0;
        const targetNum = parseInt(targetValue, 10);
        if (isNaN(targetNum)) {
          statEl.textContent = targetValue + suffix;
          return;
        }

        const duration = 2000; // 2 seconds
        const startTime = performance.now();

        const updateCounter = (currentTime) => {
          const elapsedTime = currentTime - startTime;
          const progress = Math.min(elapsedTime / duration, 1);
          
          // Ease-out quad formula for premium feel
          const easeProgress = progress * (2 - progress);
          const currentValue = Math.floor(easeProgress * targetNum);
          
          statEl.textContent = currentValue + suffix;

          if (progress < 1) {
            requestAnimationFrame(updateCounter);
          } else {
            statEl.textContent = targetValue + suffix;
          }
        };

        requestAnimationFrame(updateCounter);
        statsObserver.unobserve(statEl); // Animate only once
      }
    });
  }, {
    threshold: 0.3
  });

  stats.forEach(stat => {
    statsObserver.observe(stat);
  });
}

/* 8. FAQ Accordion logic */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');
    
    question.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      
      // Close all other FAQ items first
      faqItems.forEach(otherItem => {
        otherItem.classList.remove('active');
        otherItem.querySelector('.faq-answer').style.maxHeight = null;
      });
      
      if (!isActive) {
        item.classList.add('active');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });
}


