/**
 * CINEMATIC DEVELOPER PORTFOLIO - SCRIPT
 * Author: Akanksha Ramesh Vishwasrao
 * Pure Vanilla JavaScript — High Performance, Accessible, Zero Framework Dependencies
 */

(function () {
  'use strict';

  // --------------------------------------------------
  // 1. HERO ROLE TYPEWRITER
  // --------------------------------------------------
  const roles = [
    'Python Full Stack Developer',
    'Django & Flask Engineer',
    'REST API & Backend Systems',
    'AI API & Chatbot Integration',
  ];

  let roleIdx = 0;
  let charIdx = 0;
  let isDeleting = false;
  const typedEl = document.getElementById('typed-label');

  function typeRole() {
    if (!typedEl) return;
    const currentRole = roles[roleIdx];

    if (isDeleting) {
      typedEl.textContent = currentRole.substring(0, charIdx--);
      if (charIdx < 0) {
        isDeleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
        setTimeout(typeRole, 450);
        return;
      }
    } else {
      typedEl.textContent = currentRole.substring(0, charIdx++);
      if (charIdx > currentRole.length) {
        isDeleting = true;
        setTimeout(typeRole, 2000);
        return;
      }
    }
    setTimeout(typeRole, isDeleting ? 40 : 75);
  }

  // Start typing after initial slight delay
  setTimeout(typeRole, 600);

  // --------------------------------------------------
  // 2. NAVBAR SCROLL & ACTIVE SECTION SPY
  // --------------------------------------------------
  const navbar = document.getElementById('navbar');
  const scrollTopBtn = document.getElementById('scroll-top');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  function handleScroll() {
    const scrollY = window.scrollY;

    // Navbar blur background toggle
    if (navbar) {
      navbar.classList.toggle('scrolled', scrollY > 50);
    }

    // Scroll to Top visibility
    if (scrollTopBtn) {
      scrollTopBtn.classList.toggle('visible', scrollY > 400);
    }

    // Active link highlighting via scroll spy
    let currentSectionId = '';
    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 140;
      const sectionHeight = section.offsetHeight;
      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute('id');
      }
    });

    navLinks.forEach((link) => {
      const href = link.getAttribute('href');
      if (href === `#${currentSectionId}`) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });

    // Update experience timeline progress fill
    updateTimelineProgress();
  }

  window.addEventListener('scroll', handleScroll, { passive: true });

  // --------------------------------------------------
  // 3. MOBILE HAMBURGER MENU
  // --------------------------------------------------
  const hamburger = document.getElementById('hamburger');
  const navMenuWrapper = document.getElementById('nav-menu-wrapper');

  if (hamburger && navMenuWrapper) {
    function toggleMenu(forceClose) {
      const isOpen = forceClose ? false : !navMenuWrapper.classList.contains('open');
      navMenuWrapper.classList.toggle('open', isOpen);
      hamburger.classList.toggle('is-active', isOpen);
      hamburger.setAttribute('aria-expanded', isOpen.toString());
    }

    hamburger.addEventListener('click', function () {
      toggleMenu();
    });

    // Close mobile menu when any nav link is clicked
    navLinks.forEach((link) => {
      link.addEventListener('click', function () {
        toggleMenu(true);
      });
    });

    // Close on outside click
    document.addEventListener('click', function (e) {
      if (
        navMenuWrapper.classList.contains('open') &&
        !navMenuWrapper.contains(e.target) &&
        !hamburger.contains(e.target)
      ) {
        toggleMenu(true);
      }
    });

    // Close on Escape key
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && navMenuWrapper.classList.contains('open')) {
        toggleMenu(true);
      }
    });
  }

  // --------------------------------------------------
  // 4. SCROLL TO TOP ACTION
  // --------------------------------------------------
  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', function () {
      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      });
    });
  }

  // --------------------------------------------------
  // 5. INTERSECTION OBSERVER FOR SCROLL REVEALS
  // --------------------------------------------------
  const revealElements = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    // Fallback if IntersectionObserver is not supported
    revealElements.forEach((el) => el.classList.add('visible'));
  }

  // --------------------------------------------------
  // 6. TIMELINE SCROLL PROGRESS TRACKER
  // --------------------------------------------------
  const expSection = document.getElementById('experience');
  const progressFill = document.getElementById('timeline-progress-fill');

  function updateTimelineProgress() {
    if (!expSection || !progressFill) return;
    const rect = expSection.getBoundingClientRect();
    const windowHeight = window.innerHeight;

    // Calculate how much of experience section has been traversed
    const totalHeight = expSection.offsetHeight;
    const visibleTop = windowHeight - rect.top;

    if (rect.top <= windowHeight && rect.bottom >= 0) {
      const progress = Math.min(Math.max((visibleTop / (totalHeight + windowHeight * 0.4)) * 100, 0), 100);
      progressFill.style.height = `${progress}%`;
    }
  }

  // --------------------------------------------------
  // 7. INTERACTIVE TECH STACK CONTEXT PANEL
  // --------------------------------------------------
  const techPills = document.querySelectorAll('.tech-pill');
  const contextName = document.getElementById('context-tech-name');
  const contextDetail = document.getElementById('context-tech-detail');

  techPills.forEach((pill) => {
    function activateTech() {
      techPills.forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');

      const name = pill.getAttribute('data-name') || pill.textContent.trim();
      const usage = pill.getAttribute('data-usage') || '';

      if (contextName) contextName.textContent = name.toUpperCase();
      if (contextDetail) contextDetail.textContent = usage;
    }

    pill.addEventListener('mouseenter', activateTech);
    pill.addEventListener('click', activateTech);
  });

  // --------------------------------------------------
  // 8. COPY EMAIL BUTTON TO CLIPBOARD
  // --------------------------------------------------
  const copyBtn = document.getElementById('btn-copy-email');
  const copyTooltip = document.getElementById('copy-tooltip');
  const targetEmail = 'akankshavishwasrao3000@gmail.com';

  if (copyBtn && copyTooltip) {
    copyBtn.addEventListener('click', function () {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(targetEmail).then(showCopiedFeedback);
      } else {
        // Fallback for older browsers
        const tempInput = document.createElement('input');
        tempInput.value = targetEmail;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);
        showCopiedFeedback();
      }
    });

    function showCopiedFeedback() {
      copyBtn.classList.add('copied');
      copyTooltip.textContent = 'Copied!';
      setTimeout(() => {
        copyBtn.classList.remove('copied');
        copyTooltip.textContent = 'Copy';
      }, 2200);
    }
  }

  // --------------------------------------------------
  // 9. SUBTLE AMBIENT CANVAS (Amber & White Dust)
  // --------------------------------------------------
  const canvas = document.getElementById('ambient-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    let particles = [];
    let animationFrameId = null;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function resizeCanvas() {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
      initParticles();
    }

    class AmbientParticle {
      constructor() {
        this.reset(true);
      }

      reset(initial) {
        this.x = Math.random() * width;
        this.y = initial ? Math.random() * height : height + 10;
        // Extremely gentle upward & lateral drift
        this.vx = (Math.random() - 0.5) * 0.25;
        this.vy = -(Math.random() * 0.3 + 0.1);
        this.radius = Math.random() * 1.4 + 0.6;
        // 80% subtle white, 20% delicate amber
        this.isAmber = Math.random() > 0.8;
        this.baseAlpha = Math.random() * 0.25 + 0.08;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        // Wrap or reset when going off bounds
        if (this.y < -10) this.reset(false);
        if (this.x < -10) this.x = width + 10;
        if (this.x > width + 10) this.x = -10;
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        if (this.isAmber) {
          ctx.fillStyle = `rgba(255, 191, 0, ${this.baseAlpha * 1.2})`;
        } else {
          ctx.fillStyle = `rgba(255, 255, 255, ${this.baseAlpha})`;
        }
        ctx.fill();
      }
    }

    function initParticles() {
      particles = [];
      // Keep particle count low for effortless 60fps performance
      const count = width < 768 ? 16 : 36;
      for (let i = 0; i < count; i++) {
        particles.push(new AmbientParticle());
      }
    }

    function animate() {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();
      }

      animationFrameId = requestAnimationFrame(animate);
    }

    // Initialize and run only if reduced motion is not requested
    window.addEventListener('resize', resizeCanvas, { passive: true });
    resizeCanvas();

    if (!prefersReducedMotion) {
      animate();
    }

    // Stop animation when page is hidden to save power/battery
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) {
        if (animationFrameId) cancelAnimationFrame(animationFrameId);
      } else if (!prefersReducedMotion) {
        animate();
      }
    });
  }
})();
