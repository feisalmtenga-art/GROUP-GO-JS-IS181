const body = document.body;
const themeToggleBtn = document.getElementById('themeToggleBtn');
const topBtn = document.getElementById('topBtn');
const sortYearBtn = document.getElementById('sortYearBtn');
const educationBody = document.querySelector('.education-table tbody');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCloseBtn = document.getElementById('lightboxCloseBtn');

let educationAscending = true;

function setTheme(mode) {
  const isDark = mode === 'dark';
  body.classList.toggle('dark-mode', isDark);
  themeToggleBtn.textContent = isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode';
  localStorage.setItem('portfolioTheme', mode);
}

function updateScrollButton() {
  if (window.pageYOffset > 200) {
    topBtn.classList.add('visible');
  } else {
    topBtn.classList.remove('visible');
  }
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function sortEducation() {
  const rows = Array.from(educationBody.querySelectorAll('tr'));
  rows.sort((a, b) => {
    const yearA = parseInt(a.dataset.year, 10);
    const yearB = parseInt(b.dataset.year, 10);
    return educationAscending ? yearA - yearB : yearB - yearA;
  });
  educationBody.innerHTML = '';
  rows.forEach((row) => educationBody.appendChild(row));
  educationAscending = !educationAscending;
  sortYearBtn.textContent = `Sort by Year ${educationAscending ? '↑' : '↓'}`;
}

function openLightbox(src, alt) {
  lightboxImg.src = src;
  lightboxImg.alt = alt;
  lightbox.classList.remove('hidden');
  lightbox.classList.add('visible');
}

function closeLightbox() {
  lightbox.classList.remove('visible');
  lightbox.classList.add('hidden');
}

function initialize() {
  const skillButtons = document.querySelectorAll('.skill-toggle');
  skillButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const detail = button.nextElementSibling;
      const isOpen = detail && !detail.classList.contains('hidden');
      if (detail) {
        detail.classList.toggle('hidden');
        button.setAttribute('aria-expanded', String(!isOpen));
      }
    });
  });

  const hobbyButtons = document.querySelectorAll('.hobby-toggle');
  hobbyButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const hobbyText = button.previousElementSibling;
      if (!hobbyText) {
        return;
      }
      const expanded = hobbyText.classList.toggle('collapsed') === false;
      button.textContent = expanded ? 'Read Less' : 'Read More';
    });
  });

  const lightboxImages = document.querySelectorAll('.lightbox-image');
  lightboxImages.forEach((image) => {
    image.addEventListener('click', () => openLightbox(image.src, image.alt));
  });

  lightboxCloseBtn.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });

  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && lightbox.classList.contains('visible')) {
      closeLightbox();
    }
  });

  sortYearBtn.addEventListener('click', sortEducation);
  topBtn.addEventListener('click', scrollToTop);
  window.addEventListener('scroll', updateScrollButton);

  const savedTheme = localStorage.getItem('portfolioTheme') || 'light';
  setTheme(savedTheme);
  themeToggleBtn.addEventListener('click', () => {
    setTheme(body.classList.contains('dark-mode') ? 'light' : 'dark');
  });
}

initialize();
