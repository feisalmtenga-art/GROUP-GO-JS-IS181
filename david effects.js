document.addEventListener('DOMContentLoaded', function () {
    document.body.classList.add('js-enabled');

    const contentBlocks = document.querySelectorAll('.content');
    contentBlocks.forEach(function (section, index) {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        setTimeout(function () {
            section.style.opacity = '1';
            section.style.transform = 'translateY(0)';
        }, index * 120);
    });

    var themeToggle = document.getElementById('theme-toggle');
    var savedTheme = localStorage.getItem('portfolioTheme');
    if (savedTheme === 'light') {
        document.body.classList.add('light-mode');
        if (themeToggle) themeToggle.textContent = 'Dark Mode';
    }

    if (themeToggle) {
        themeToggle.addEventListener('click', function () {
            document.body.classList.toggle('light-mode');
            var isLight = document.body.classList.contains('light-mode');
            localStorage.setItem('portfolioTheme', isLight ? 'light' : 'dark');
            themeToggle.textContent = isLight ? 'Dark Mode' : 'Light Mode';
        });
    }

    var skillButtons = document.querySelectorAll('.skill-toggle');
    skillButtons.forEach(function (button) {
        button.addEventListener('click', function () {
            var details = button.nextElementSibling;
            if (!details) return;
            details.classList.toggle('hidden');
            button.classList.toggle('active');
        });
    });

    var sortBtn = document.getElementById('sort-year-btn');
    var sortAscending = true;
    if (sortBtn) {
        sortBtn.addEventListener('click', function () {
            var tbody = document.querySelector('#education-table tbody');
            if (!tbody) return;
            var rows = Array.from(tbody.querySelectorAll('tr'));
            rows.sort(function (rowA, rowB) {
                var valueA = parseInt(rowA.cells[3].textContent.match(/\d{4}/g).shift(), 10);
                var valueB = parseInt(rowB.cells[3].textContent.match(/\d{4}/g).shift(), 10);
                return sortAscending ? valueA - valueB : valueB - valueA;
            });
            rows.forEach(function (row) {
                tbody.appendChild(row);
            });
            sortAscending = !sortAscending;
            sortBtn.textContent = 'Sort by Year ' + (sortAscending ? '↑' : '↓');
        });
    }

    var readMoreButtons = document.querySelectorAll('.read-more-btn');
    readMoreButtons.forEach(function (button) {
        button.addEventListener('click', function () {
            var card = button.closest('.hobby-card');
            if (!card) return;
            var fullText = card.querySelector('.hobby-full');
            if (fullText) {
                fullText.classList.toggle('hidden');
            }
            button.textContent = fullText && !fullText.classList.contains('hidden') ? 'Read Less' : 'Read More';
        });
    });

    var lightbox = document.getElementById('lightbox');
    var lightboxImage = document.querySelector('.lightbox-img');
    var lightboxClose = document.getElementById('lightbox-close');
    var lightboxTriggers = document.querySelectorAll('.lightbox-trigger');
    var lightboxOverlay = document.querySelector('.lightbox-overlay');

    function openLightbox(source, altText) {
        if (!lightbox || !lightboxImage) return;
        lightboxImage.src = source;
        lightboxImage.alt = altText || 'Expanded image';
        lightbox.classList.remove('hidden');
        lightbox.classList.add('visible');
    }

    function closeLightbox() {
        if (!lightbox) return;
        lightbox.classList.add('hidden');
        lightbox.classList.remove('visible');
    }

    lightboxTriggers.forEach(function (trigger) {
        trigger.addEventListener('click', function () {
            openLightbox(trigger.src, trigger.alt);
        });
    });

    if (lightboxClose) {
        lightboxClose.addEventListener('click', closeLightbox);
    }

    if (lightboxOverlay) {
        lightboxOverlay.addEventListener('click', closeLightbox);
    }

    document.addEventListener('keyup', function (event) {
        if (event.key === 'Escape') {
            closeLightbox();
        }
    });

    var scrollTopBtn = document.getElementById('scroll-top-btn');
    window.addEventListener('scroll', function () {
        if (!scrollTopBtn) return;
        if (window.scrollY > 200) {
            scrollTopBtn.classList.remove('hidden');
        } else {
            scrollTopBtn.classList.add('hidden');
        }
    });

    if (scrollTopBtn) {
        scrollTopBtn.addEventListener('click', function () {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
});
