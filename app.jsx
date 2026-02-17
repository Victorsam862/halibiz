/* ============================================
   HALIBIZ INDUSTRIES LTD — MAIN.JS
   - Sticky navbar + scroll effect
   - Mobile burger menu
   - Scroll-triggered fade-in animations
   - Contact form handler (WhatsApp redirect)
   - Smooth scroll
   ============================================ */

   'use strict';

   // ===== DOM ELEMENTS =====
   const navbar   = document.getElementById('navbar');
   const burger   = document.getElementById('burger');
   const navLinks = document.getElementById('navLinks');
   const form     = document.getElementById('contactForm');
   
   // ===== NAVBAR SCROLL EFFECT =====
   function handleNavbarScroll() {
     if (window.scrollY > 60) {
       navbar.classList.add('scrolled');
     } else {
       navbar.classList.remove('scrolled');
     }
   }
   
   window.addEventListener('scroll', handleNavbarScroll, { passive: true });
   
   // ===== BURGER MENU =====
   function toggleMenu() {
     const isOpen = navLinks.classList.toggle('open');
     burger.setAttribute('aria-expanded', isOpen);
     document.body.style.overflow = isOpen ? 'hidden' : '';
   }
   
   burger.addEventListener('click', toggleMenu);
   
   // Close menu when a link is clicked
   navLinks.querySelectorAll('a').forEach(link => {
     link.addEventListener('click', () => {
       navLinks.classList.remove('open');
       burger.setAttribute('aria-expanded', 'false');
       document.body.style.overflow = '';
     });
   });
   
   // Close menu on outside click
   document.addEventListener('click', (e) => {
     if (!burger.contains(e.target) && !navLinks.contains(e.target)) {
       navLinks.classList.remove('open');
       burger.setAttribute('aria-expanded', 'false');
       document.body.style.overflow = '';
     }
   });
   
   // ===== SCROLL FADE-IN ANIMATIONS =====
   function setupScrollAnimations() {
     const targets = document.querySelectorAll([
       '.service-card',
       '.why-card',
       '.mission-card',
       '.vision-card',
       '.about-text',
       '.about-cards',
       '.location-info',
       '.map-container',
       '.contact-text',
       '.contact-form',
       '.loc-detail',
       '.value-chip',
     ].join(','));
   
     targets.forEach(el => el.classList.add('fade-in'));
   
     const observer = new IntersectionObserver((entries) => {
       entries.forEach(entry => {
         if (entry.isIntersecting) {
           entry.target.classList.add('visible');
           observer.unobserve(entry.target);
         }
       });
     }, {
       threshold: 0.12,
       rootMargin: '0px 0px -40px 0px',
     });
   
     targets.forEach(el => observer.observe(el));
   }
   
   // Stagger child elements within grid containers
   function staggerGridChildren() {
     const grids = document.querySelectorAll('.services-grid, .why-grid, .about-values');
     grids.forEach(grid => {
       const children = grid.querySelectorAll('.service-card, .why-card, .value-chip');
       children.forEach((child, i) => {
         child.style.transitionDelay = `${i * 0.08}s`;
       });
     });
   }
   
   // ===== ACTIVE NAV LINK (highlight on scroll) =====
   function setupActiveNav() {
     const sections  = document.querySelectorAll('section[id]');
     const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');
   
     const sectionObserver = new IntersectionObserver((entries) => {
       entries.forEach(entry => {
         if (entry.isIntersecting) {
           const id = entry.target.getAttribute('id');
           navAnchors.forEach(a => {
             a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
           });
         }
       });
     }, { threshold: 0.4 });
   
     sections.forEach(s => sectionObserver.observe(s));
   }
   
   // ===== CONTACT FORM — WhatsApp redirect =====
   function setupContactForm() {
     if (!form) return;
   
     form.addEventListener('submit', (e) => {
       e.preventDefault();
   
       const name    = form.name.value.trim();
       const company = form.company.value.trim();
       const phone   = form.phone.value.trim();
       const email   = form.email.value.trim();
       const service = form.service.value;
       const message = form.message.value.trim();
   
       // Basic validation
       if (!name) { showError('Please enter your full name.'); return; }
       if (!phone) { showError('Please enter your phone number.'); return; }
       if (!message) { showError('Please describe your supply needs.'); return; }
   
       // Compose WhatsApp message
       const waMessage = encodeURIComponent(
         `Hello Halibiz Industries,\n\n` +
         `*Name:* ${name}\n` +
         (company ? `*Company:* ${company}\n` : '') +
         `*Phone:* ${phone}\n` +
         (email ? `*Email:* ${email}\n` : '') +
         (service ? `*Service Needed:* ${service}\n` : '') +
         `\n*Message:*\n${message}\n\n` +
         `Sent from halibizindustries.com`
       );
   
       const waURL = `https://wa.me/2347017777050?text=${waMessage}`;
   
       // Open WhatsApp
       window.open(waURL, '_blank', 'noopener,noreferrer');
   
       // Success feedback
       showSuccess();
       form.reset();
     });
   }
   
   function showError(msg) {
     removeNotification();
     const div = document.createElement('div');
     div.className = 'form-notification error';
     div.style.cssText = `
       background:#fee2e2; border:1px solid #fca5a5; color:#991b1b;
       padding:12px 16px; border-radius:10px; font-size:0.88rem;
       font-weight:500; margin-bottom:14px; animation:fadeUp 0.3s ease both;
     `;
     div.textContent = '⚠️ ' + msg;
     form.prepend(div);
     setTimeout(removeNotification, 5000);
   }
   
   function showSuccess() {
     removeNotification();
     const div = document.createElement('div');
     div.className = 'form-notification success';
     div.style.cssText = `
       background:#dcfce7; border:1px solid #86efac; color:#14532d;
       padding:12px 16px; border-radius:10px; font-size:0.88rem;
       font-weight:500; margin-bottom:14px; animation:fadeUp 0.3s ease both;
     `;
     div.textContent = '✅ Message sent! We\'ve opened WhatsApp — send to complete your enquiry.';
     form.prepend(div);
     setTimeout(removeNotification, 8000);
   }
   
   function removeNotification() {
     form.querySelectorAll('.form-notification').forEach(n => n.remove());
   }
   
   // ===== SMOOTH SCROLL POLYFILL (for older browsers) =====
   function setupSmoothScroll() {
     document.querySelectorAll('a[href^="#"]').forEach(anchor => {
       anchor.addEventListener('click', (e) => {
         const target = document.querySelector(anchor.getAttribute('href'));
         if (!target) return;
         e.preventDefault();
         const offset = navbar ? navbar.offsetHeight + 8 : 70;
         const top = target.getBoundingClientRect().top + window.scrollY - offset;
         window.scrollTo({ top, behavior: 'smooth' });
       });
     });
   }
   
   // ===== STATS COUNTER ANIMATION =====
   function animateCounter(el, target, suffix = '') {
     let current = 0;
     const step = Math.ceil(target / 40);
     const timer = setInterval(() => {
       current = Math.min(current + step, target);
       el.textContent = current + suffix;
       if (current >= target) clearInterval(timer);
     }, 40);
   }
   
   function setupCounters() {
     const statsSection = document.querySelector('.hero-stats');
     if (!statsSection) return;
   
     let animated = false;
     const io = new IntersectionObserver(entries => {
       if (entries[0].isIntersecting && !animated) {
         animated = true;
         // Only animate the review count — rating stays as-is
         const reviewStat = document.querySelector('.stat-num:nth-child(1)');
         if (reviewStat) {
           // We keep the rating static; just add a nice entrance
         }
         io.disconnect();
       }
     });
     io.observe(statsSection);
   }
   
   // ===== INIT =====
   document.addEventListener('DOMContentLoaded', () => {
     setupScrollAnimations();
     staggerGridChildren();
     setupActiveNav();
     setupContactForm();
     setupSmoothScroll();
     setupCounters();
   
     // Add active style to CSS at runtime
     const style = document.createElement('style');
     style.textContent = `
       .nav-links a.active {
         color: var(--orange) !important;
       }
       .form-notification {
         transition: all 0.3s ease;
       }
       @keyframes fadeUp {
         from { opacity: 0; transform: translateY(10px); }
         to { opacity: 1; transform: translateY(0); }
       }
     `;
     document.head.appendChild(style);
   });
   
   // ===== PERFORMANCE: Lazy load iframes =====
   if ('loading' in HTMLIFrameElement.prototype) {
     // Native lazy load supported — already set on the iframe
   } else {
     // Fallback: use IntersectionObserver for older browsers
     const iframes = document.querySelectorAll('iframe[loading="lazy"]');
     const lazyIO = new IntersectionObserver(entries => {
       entries.forEach(entry => {
         if (entry.isIntersecting) {
           const iframe = entry.target;
           iframe.src = iframe.dataset.src || iframe.src;
           lazyIO.unobserve(iframe);
         }
       });
     });
     iframes.forEach(iframe => lazyIO.observe(iframe));
   }