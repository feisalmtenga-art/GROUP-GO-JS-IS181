const themeToggle = document.getElementById('theme-toggle');
const body = document.body;
const savedTheme = localStorage.getItem('preferredTheme');
const skillToggles = document.querySelectorAll('.skill-toggle');
const sortButton = document.getElementById('sort-year');
const educationTable = document.querySelector('.education-table');
const readMoreButtons = document.querySelectorAll('.read-more-btn');
const galleryImages = document.querySelectorAll('.gallery-img');
const lightboxOverlay = document.getElementById('lightbox-overlay');
const lightboxImage = document.getElementById('lightbox-image');
const lightboxCaption = document.getElementById('lightbox-caption');
const lightboxClose = document.getElementById('lightbox-close');
const scrollTopButton = document.getElementById('scroll-top');
let sortAscending = true;

const updateTheme = (mode) => {
    if (mode === 'light') {
        body.classList.add('light-mode');
        themeToggle.textContent = 'Dark Mode';
    } else {
        body.classList.remove('light-mode');
        themeToggle.textContent = 'Light Mode';
    }
    localStorage.setItem('preferredTheme', mode);
};

const parseEndYear = (text) => {
    const matches = text.match(/(\d{4})(?!.*\d)/g);
    return matches ? Number(matches[matches.length - 1]) : 0;
};

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        updateTheme(body.classList.contains('light-mode') ? 'dark' : 'light');
    });
}

if (sortButton && educationTable) {
    sortButton.addEventListener('click', () => {
        const rows = Array.from(educationTable.querySelectorAll('tr')).slice(1);
        rows.sort((rowA, rowB) => {
            const yearA = parseEndYear(rowA.querySelector('td:last-child').textContent);
            const yearB = parseEndYear(rowB.querySelector('td:last-child').textContent);
            return sortAscending ? yearA - yearB : yearB - yearA;
        });
        sortAscending = !sortAscending;
        sortButton.textContent = sortAscending ? 'Sort Year ↑' : 'Sort Year ↓';
        rows.forEach((row) => educationTable.appendChild(row));
    });
}

skillToggles.forEach((toggle) => {
    const detail = toggle.nextElementSibling;
    toggle.addEventListener('click', () => {
        if (detail) {
            detail.classList.toggle('hidden');
        }
        toggle.classList.toggle('active');
    });
});

readMoreButtons.forEach((button) => {
    button.addEventListener('click', () => {
        const description = button.previousElementSibling;
        const expanded = description.classList.toggle('expanded');
        description.classList.toggle('collapsed', !expanded);
        button.textContent = expanded ? 'Read Less' : 'Read More';
    });
});

galleryImages.forEach((image) => {
    image.addEventListener('click', () => {
        lightboxImage.src = image.src;
        lightboxImage.alt = image.alt;
        lightboxCaption.textContent = image.alt || 'Gallery photo';
        lightboxOverlay.classList.remove('hidden');
        lightboxOverlay.setAttribute('aria-hidden', 'false');
    });
});

const hideLightbox = () => {
    lightboxOverlay.classList.add('hidden');
    lightboxOverlay.setAttribute('aria-hidden', 'true');
};

if (lightboxClose) {
    lightboxClose.addEventListener('click', hideLightbox);
}

if (lightboxOverlay) {
    lightboxOverlay.addEventListener('click', (event) => {
        if (event.target === lightboxOverlay) {
            hideLightbox();
        }
    });
}

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        hideLightbox();
    }
});

window.addEventListener('scroll', () => {
    if (scrollTopButton) {
        scrollTopButton.classList.toggle('visible', window.scrollY > 200);
    }
});

if (scrollTopButton) {
    scrollTopButton.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}


updateTheme(savedTheme === 'light' ? 'light' : 'dark');
