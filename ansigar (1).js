const body = document.body;
const themeToggleBtn = document.getElementById('themeToggleBtn');
const topBtn = document.getElementById('topBtn');
const sortYearBtn = document.getElementById('sortYearBtn');
const educationBody = document.querySelector('.education-table tbody');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCloseBtn = document.getElementById('lightboxCloseBtn');

let ascendingOrder = true;

function parseYearValue(yearText) {
  const match = yearText.match(/\d{4}/);
  return match ? parseInt(match[0], 10) : 0;
}

function sortEducationRows() {
  const rows = Array.from(educationBody.querySelectorAll('tr'));
  rows.sort((rowA, rowB) => {
    const yearA = parseYearValue(rowA.querySelector('td:last-child').textContent);
    const yearB = parseYearValue(rowB.querySelector('td:last-child').textContent);
    return ascendingOrder ? yearA - yearB : yearB - yearA;
  });
  educationBody.innerHTML = '';
  rows.forEach((row) => educationBody.appendChild(row));
  ascendingOrder = !ascendingOrder;
  sortYearBtn.textContent = `Sort by Year ${ascendingOrder ? '↑' : '↓'}`;
}

function updateTheme() {
  const isDark = body.classList.contains('dark-mode');
  themeToggleBtn.textContent = isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode';
}

function setTheme(theme) {
  body.classList.toggle('dark-mode', theme === 'dark');
  updateTheme();
  localStorage.setItem('profileTheme', theme);
}

function updateTopButton() {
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

function initializeInteractions() {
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
      const description = button.previousElementSibling;
      if (!description) return;
      const expanded = description.classList.toggle('collapsed') === false;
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

  sortYearBtn.addEventListener('click', sortEducationRows);
  topBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  window.addEventListener('scroll', updateTopButton);

  themeToggleBtn.addEventListener('click', () => {
    setTheme(body.classList.contains('dark-mode') ? 'light' : 'dark');
  });

  const savedTheme = localStorage.getItem('profileTheme') || 'light';
  setTheme(savedTheme);
}

initializeInteractions();
