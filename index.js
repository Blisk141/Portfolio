/* ============================================
   WATCH DOGS / ctOS — BLISK PORTFOLIO JS
   ============================================ */

// ---- Accessibility: keyboard tab focus ----
const handleFirstTab = (e) => {
  if (e.key === 'Tab') {
    document.body.classList.add('user-is-tabbing');
    window.removeEventListener('keydown', handleFirstTab);
    window.addEventListener('mousedown', handleMouseDownOnce);
  }
};

const handleMouseDownOnce = () => {
  document.body.classList.remove('user-is-tabbing');
  window.removeEventListener('mousedown', handleMouseDownOnce);
  window.addEventListener('keydown', handleFirstTab);
};

window.addEventListener('keydown', handleFirstTab);

// ---- Boot Screen ----
const bootLines = [
  '> ctOS v7.3.1 boot sequence initiated...',
  '> Connecting to NSK-47 node...',
  '> Decrypting profile data...',
  '> Loading modules: python.exe, aiogram.dll...',
  '> Scanning network interfaces... OK',
  '> Access level: DEVELOPER',
  '> Profile: BLISK — UNLOCKED',
  '> System ready.',
];

const bootScreen = document.getElementById('boot-screen');
const bootTerminal = document.getElementById('boot-terminal');
const bootProgress = document.getElementById('boot-progress');
const bootStatus = document.getElementById('boot-status');

function runBootSequence() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    bootScreen.classList.add('hidden');
    document.body.classList.remove('booting');
    return;
  }

  document.body.classList.add('booting');
  let lineIndex = 0;
  const totalLines = bootLines.length;

  const addLine = () => {
    if (lineIndex >= totalLines) {
      setTimeout(() => {
        bootScreen.classList.add('hidden');
        document.body.classList.remove('booting');
      }, 600);
      return;
    }

    const line = document.createElement('div');
    line.className = 'line';
    line.textContent = bootLines[lineIndex];
    bootTerminal.appendChild(line);

    const progress = ((lineIndex + 1) / totalLines) * 100;
    bootProgress.style.width = progress + '%';
    bootStatus.textContent = `LOADING... ${Math.round(progress)}%`;

    lineIndex++;
    setTimeout(addLine, 300 + Math.random() * 200);
  };

  setTimeout(addLine, 500);
}

runBootSequence();

// ---- HUD Clock ----
const hudClock = document.getElementById('hud-clock');

function updateClock() {
  const now = new Date();
  const h = String(now.getHours()).padStart(2, '0');
  const m = String(now.getMinutes()).padStart(2, '0');
  const s = String(now.getSeconds()).padStart(2, '0');
  hudClock.textContent = `${h}:${m}:${s}`;
}

updateClock();
setInterval(updateClock, 1000);

// ---- Matrix Rain Background ----
const canvas = document.getElementById('matrix-canvas');
const ctx = canvas.getContext('2d');

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener('resize', resizeCanvas);

const chars = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン';
const fontSize = 14;
let columns;
let drops;

function initMatrix() {
  columns = Math.floor(canvas.width / fontSize);
  drops = Array(columns).fill(1);
}

initMatrix();
window.addEventListener('resize', initMatrix);

function drawMatrix() {
  ctx.fillStyle = 'rgba(8, 8, 8, 0.05)';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.font = fontSize + 'px Share Tech Mono, monospace';

  for (let i = 0; i < drops.length; i++) {
    const char = chars[Math.floor(Math.random() * chars.length)];
    const opacity = Math.random() * 0.35 + 0.05;
    ctx.fillStyle = `rgba(200, 200, 200, ${opacity})`;
    ctx.fillText(char, i * fontSize, drops[i] * fontSize);

    if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
      drops[i] = 0;
    }
    drops[i]++;
  }
}

if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  setInterval(drawMatrix, 50);
}

// ---- Navigation ----
const navToggle = document.getElementById('nav-toggle');
const navItems = document.getElementById('nav-items');

const setMenuOpen = (isOpen) => {
  navItems.classList.toggle('open', isOpen);
  navToggle.classList.toggle('open', isOpen);
  navToggle.setAttribute('aria-expanded', String(isOpen));
  document.body.classList.toggle('menu-open', isOpen);
};

navToggle.addEventListener('click', () => {
  setMenuOpen(!navItems.classList.contains('open'));
});

navItems.querySelectorAll('.nav__link').forEach(link => {
  link.addEventListener('click', () => {
    setMenuOpen(false);
  });
});

window.addEventListener('resize', () => {
  if (window.innerWidth > 900) {
    setMenuOpen(false);
  }
});

// ---- Back to Top ----
const backToTop = document.getElementById('back-to-top');

window.addEventListener('scroll', () => {
  backToTop.classList.toggle('visible', window.scrollY > 700);
});

// ---- Scroll Reveal ----
const revealElements = document.querySelectorAll('[data-reveal]');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

revealElements.forEach(el => revealObserver.observe(el));

// Also observe project cards
document.querySelectorAll('.project-card').forEach((card, i) => {
  card.style.transitionDelay = `${i * 0.15}s`;
  revealObserver.observe(card);
});

// ---- Skill Bars Animation ----
const skillBars = document.querySelectorAll('.skill-item__fill');

const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const width = entry.target.dataset.width;
      entry.target.style.width = width + '%';
      skillObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

skillBars.forEach(bar => skillObserver.observe(bar));

// ---- Counter Animation ----
const counters = document.querySelectorAll('[data-count]');

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const target = parseInt(entry.target.dataset.count, 10);
      let current = 0;
      const increment = target / 30;
      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          entry.target.textContent = target;
          clearInterval(timer);
        } else {
          entry.target.textContent = Math.floor(current);
        }
      }, 40);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

counters.forEach(counter => counterObserver.observe(counter));

// ---- Smooth scroll offset for fixed nav ----
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const id = anchor.getAttribute('href');
    if (id === '#') return;
    const target = document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    const offset = 80;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

// ---- Eday screenshot carousel ----
(() => {
  const root = document.querySelector('[data-eday-carousel]');
  if (!root) return;

  const slides = [
    './images/eday/home.png',
    './images/eday/login.png',
    './images/eday/register.png',
    './images/eday/welcome.png',
    './images/eday/listings.png',
  ];

  const mainImg = root.querySelector('[data-eday-slide]');
  const dots = [...root.querySelectorAll('[data-eday-dot]')];
  let index = 0;
  let timer;

  const show = (i) => {
    index = (i + slides.length) % slides.length;
    mainImg.src = slides[index];
    dots.forEach((dot, di) => dot.classList.toggle('is-active', di === index));
  };

  const start = () => {
    clearInterval(timer);
    timer = setInterval(() => show(index + 1), 3200);
  };

  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      show(Number(dot.dataset.edayDot));
      start();
    });
  });

  show(0);
  start();
})();
