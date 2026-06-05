const body = document.body;
const themeToggleBtn = document.getElementById('themeToggleBtn');
const topBtn = document.getElementById('topBtn');
const sortYearBtn = document.getElementById('sortYearBtn');
const educationBody = document.querySelector('.education-table tbody');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCloseBtn = document.getElementById('lightboxCloseBtn');

let yearAscending = true;

function extractYear(text) {
  const match = text.match(/\d{4}/);
  return match ? parseInt(match[0], 10) : 0;
}

function sortEducation() {
  const rows = Array.from(educationBody.querySelectorAll('tr'));
  rows.sort((a, b) => {
    const yearA = extractYear(a.cells[a.cells.length - 1].textContent);
    const yearB = extractYear(b.cells[b.cells.length - 1].textContent);
    return yearAscending ? yearA - yearB : yearB - yearA;
  });
  educationBody.innerHTML = '';
  rows.forEach((row) => educationBody.appendChild(row));
  yearAscending = !yearAscending;
  sortYearBtn.textContent = `Sort by Year ${yearAscending ? '↑' : '↓'}`;
}

function updateThemeButton() {
  themeToggleBtn.textContent = body.classList.contains('dark-mode')
    ? 'Switch to Light Mode'
    : 'Switch to Dark Mode';
}

function setTheme(theme) {
  body.classList.toggle('dark-mode', theme === 'dark');
  updateThemeButton();
  localStorage.setItem('manassehTheme', theme);
}

function updateScrollButton() {
  if (window.pageYOffset > 200) {
    topBtn.classList.add('visible');
  } else {
    topBtn.classList.remove('visible');
  }
}

function openLightbox(src, alt) {
  lightboxImg.src = src;
  lightboxImg.alt = alt;
  lightbox.classList.add('visible');
  lightbox.classList.remove('hidden');
}

function closeLightbox() {
  lightbox.classList.remove('visible');
  lightbox.classList.add('hidden');
}

function initInteractions() {
  document.querySelectorAll('.skill-toggle').forEach((button) => {
    button.addEventListener('click', () => {
      const detail = button.nextElementSibling;
      if (!detail) return;
      const isOpen = !detail.classList.contains('hidden');
      detail.classList.toggle('hidden');
      button.setAttribute('aria-expanded', String(!isOpen));
    });
  });

  document.querySelectorAll('.hobby-toggle').forEach((button) => {
    button.addEventListener('click', () => {
      const text = button.previousElementSibling;
      if (!text) return;
      const expanded = !text.classList.toggle('collapsed');
      button.textContent = expanded ? 'Read Less' : 'Read More';
    });
  });

  document.querySelectorAll('.lightbox-image').forEach((image) => {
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
  topBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  window.addEventListener('scroll', updateScrollButton);
  themeToggleBtn.addEventListener('click', () => setTheme(body.classList.contains('dark-mode') ? 'light' : 'dark'));

  const savedTheme = localStorage.getItem('manassehTheme') || 'light';
  setTheme(savedTheme);
}

initInteractions();
