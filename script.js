const root = document.documentElement;
const body = document.body;
const loader = document.querySelector('.loader');
const themeToggle = document.querySelector('.theme-toggle');
const themeIcon = document.querySelector('.theme-toggle__icon');
const scrollTop = document.querySelector('.scroll-top');
const cookieBanner = document.querySelector('.cookie-banner');
const acceptCookies = document.getElementById('accept-cookies');
const declineCookies = document.getElementById('decline-cookies');
const contactForm = document.getElementById('contact-form');
const formFeedback = document.querySelector('.form-feedback');
const revealItems = document.querySelectorAll('.reveal');
const navLinks = document.querySelectorAll('.site-nav a');
const filters = document.querySelectorAll('.filter');
const portfolioCards = document.querySelectorAll('.portfolio-card');
const testimonials = Array.from(document.querySelectorAll('.testimonial'));
const sliderButtons = document.querySelectorAll('.slider-btn');
const cursorDot = document.querySelector('.cursor-dot');
const cursorOutline = document.querySelector('.cursor-outline');



let activeTestimonial = 0;
let theme = localStorage.getItem('uqbyte-theme') || 'light';
function whenload(){
  
 document.getElementsByClassName("header-actions")[0].style.display='none'          ;
}
function opennav(){
  let width = window.innerWidth;
 if(width > 500){
  
 }
  else{

    let sitenav = document.getElementsByClassName("site-nav")[0];
    let thestyle = window.getComputedStyle(sitenav)
    let ham = document.querySelector("#ham")
    // if(sitenav.style.display =='none'){
      //  sitenav.style.display='grid'
      //  ham.innerHTML="&#10005;";
  // }
  if(thestyle.display=='none'){
    sitenav.style.display='grid';
     ham.innerHTML="&#10005;";
     }
  else{
    sitenav.style.display='none';
     ham.innerHTML="&#9776";
  }
  
  // else{
    // ham.innerHTML="&#9776";
    // sitenav.style.display='none'
    // }
  }
}

function applyTheme(mode) {
  body.classList.toggle('dark', mode === 'dark');
  themeIcon.textContent = mode === 'dark' ? '🌙' : '☀️';
}

function initTheme() {
  applyTheme(theme);
  themeToggle?.addEventListener('click', () => {
    theme = theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('uqbyte-theme', theme);
    applyTheme(theme);
  });
}

function revealOnScroll() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealItems.forEach((item) => observer.observe(item));
}

function animateStats() {
  const counters = document.querySelectorAll('[data-count]');
  counters.forEach((counter) => {
    const target = Number(counter.getAttribute('data-count'));
    let current = 0;
    const duration = 1200;
    const start = performance.now();

    function step(now) {
      const progress = Math.min((now - start) / duration, 1);
      current = Math.floor(progress * target);
      counter.textContent = `${current}${target === 99 ? '%' : target === 7 ? '+' : ''}`;
      if (progress < 1) requestAnimationFrame(step);
    }

    requestAnimationFrame(step);
  });
}

function initPortfolioFilters() {
  filters.forEach((button) => {
    button.addEventListener('click', () => {
      filters.forEach((item) => item.classList.remove('active'));
      button.classList.add('active');
      const filter = button.getAttribute('data-filter');
      portfolioCards.forEach((card) => {
        const category = card.getAttribute('data-category');
        card.style.display = filter === 'all' || filter === category ? 'block' : 'none';
      });
    });
  });
}

function rotateTestimonials(direction = 1) {
  testimonials[activeTestimonial].classList.remove('active');
  activeTestimonial = (activeTestimonial + direction + testimonials.length) % testimonials.length;
  testimonials[activeTestimonial].classList.add('active');
}

function initTestimonials() {
  sliderButtons.forEach((button) => {
    button.addEventListener('click', () => {
      rotateTestimonials(button.dataset.direction === 'next' ? 1 : -1);
    });
  });
  setInterval(() => rotateTestimonials(1), 6000);
}

function updateScrollState() {
  const shouldShow = window.scrollY > 600;
  scrollTop.classList.toggle('visible', shouldShow);
}

function initScrollBehavior() {
  window.addEventListener('scroll', updateScrollState, { passive: true });
  scrollTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

function updateActiveNav() {
  const sections = [...document.querySelectorAll('main section[id]')];
  const scrollY = window.scrollY + 140;

  sections.forEach((section) => {
    const top = section.offsetTop;
    const bottom = top + section.offsetHeight;
    const link = document.querySelector(`.site-nav a[href="#${section.id}"]`);
    if (scrollY >= top && scrollY < bottom) {
      navLinks.forEach((item) => item.classList.remove('active'));
      link?.classList.add('active');
    }
  });
}

window.addEventListener('scroll', updateActiveNav, { passive: true });

function initForm() {
  contactForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = contactForm.name.value.trim();
    const email = contactForm.email.value.trim();
    const message = contactForm.message.value.trim();

    if (!name || !email || !message) {
      formFeedback.textContent = 'Please complete all fields before sending your inquiry.';
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      formFeedback.textContent = 'Please enter a valid email address.';
      return;
    }

    formFeedback.textContent = 'Thank you! Your message is ready and will be sent to UQBYTE Concept.';
    contactForm.reset();
  });
}

function initCookieBanner() {
  const hasAccepted = localStorage.getItem('uqbyte-cookies');
  if (!hasAccepted) {
    cookieBanner?.classList.add('show');
  }

  acceptCookies?.addEventListener('click', () => {
    localStorage.setItem('uqbyte-cookies', 'accepted');
    cookieBanner?.classList.remove('show');
  });

  declineCookies?.addEventListener('click', () => {
    localStorage.setItem('uqbyte-cookies', 'declined');
    cookieBanner?.classList.remove('show');
  });
}

function createParticleBackground() {
  const canvas = document.createElement('canvas');
  canvas.className = 'particle-canvas';
  document.body.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  const particles = Array.from({ length: 55 }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    r: Math.random() * 2 + 0.5,
    dx: (Math.random() - 0.5) * 0.4,
    dy: (Math.random() - 0.5) * 0.4
  }));

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function render() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach((p) => {
      p.x += p.dx;
      p.y += p.dy;
      if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = body.classList.contains('dark') ? 'rgba(255,255,255,0.55)' : 'rgba(0,153,255,0.28)';
      ctx.fill();
    });
    requestAnimationFrame(render);
  }

  resize();
  render();
  window.addEventListener('resize', resize);
}

function initCursor() {
  window.addEventListener('mousemove', (event) => {
    cursorDot.style.left = `${event.clientX}px`;
    cursorDot.style.top = `${event.clientY}px`;
    cursorOutline.style.left = `${event.clientX}px`;
    cursorOutline.style.top = `${event.clientY}px`;
  });

  document.querySelectorAll('a, button, input, textarea, .card, .portfolio-card').forEach((element) => {
    element.addEventListener('mouseenter', () => {
      cursorOutline.style.width = '52px';
      cursorOutline.style.height = '52px';
    });
    element.addEventListener('mouseleave', () => {
      cursorOutline.style.width = '36px';
      cursorOutline.style.height = '36px';
    });
  });
}

function initGsapEffects() {
  if (window.gsap) {
    gsap.from('.hero__content', { opacity: 0, y: 40, duration: 1.1, ease: 'power3.out' });
    gsap.from('.hero__visual', { opacity: 0, x: 50, duration: 1.2, delay: 0.15, ease: 'power3.out' });
  }
}

document.getElementById("contact_form").addEventListener("submit", function(e) {
  e.preventDefault();

  let formData = new FormData(this);
//5026988cbbb5aae8403aad8c589321d4
//https://formsubmit.co/daudgafar01@gmail.com
  fetch("https://formsubmit.co/daudgafar01@gmail.com", {
    method: "POST",
    body: formData
  })
  .then(response => {
    if (response.ok) {
      document.getElementById("result").innerHTML = "Message is deliered successfully";
      this.reset();
    } else {
      document.getElementById("result").innerHTML = "Error sending message.";
    }
  })
  .catch(error => {
    document.getElementById("result").innerHTML = "Something went wrong!";
  });
});


window.addEventListener('load', () => {
  setTimeout(() => {
    loader?.classList.add('hidden');
  }, 950);
  initTheme();
  revealOnScroll();
  animateStats();
  initPortfolioFilters();
  initTestimonials();
  initScrollBehavior();
  updateActiveNav();
  initForm();
  initCookieBanner();
  createParticleBackground();
  initCursor();
  initGsapEffects();
  setInterval(whenload,5000);
});
