// 1. SKILLS TOGGLE — click to expand/collapse
document.querySelectorAll('.skill-item').forEach(function (item) {
  item.addEventListener('click', function () {
    var details = this.querySelector('.skill-details');
    if (details) {
      details.classList.toggle('hidden');
    }
  });
});

// 2. EDUCATION TABLE — sort by Year column (asc/desc)
var sortAscending = true; // start ascending
var sortBtn = document.getElementById('sort-year-btn');
var table = document.getElementById('education-table');

if (sortBtn && table) {
  sortBtn.addEventListener('click', function () {
    var rows = Array.from(table.querySelectorAll('tbody tr'));
    
    rows.sort(function (a, b) {
      var yearA = a.cells[2].textContent.trim();
      var yearB = b.cells[2].textContent.trim();
      
      // Handle "present" or ranges like "2025-present"
      var numA = parseInt(yearA) || 9999;
      var numB = parseInt(yearB) || 9999;
      return sortAscending ? numA - numB : numB - numA;
    });

    // Clear tbody and re-insert sorted rows
    var tbody = table.querySelector('tbody');
    rows.forEach(function (row) {
      tbody.appendChild(row);
    });

    // Toggle direction and update button label
    sortAscending = !sortAscending;
    sortBtn.textContent = sortAscending ? 'Sort by Year ▲' : 'Sort by Year ▼';
  });
}

// 3. HOBBIES — Read More / Read Less toggle
document.querySelectorAll('.hobby-item').forEach(function (item) {
  var fullText  = item.getAttribute('data-full');
  var shortText = item.getAttribute('data-short');
  var toggle    = item.querySelector('.read-toggle');

  if (!toggle || !fullText || !shortText) return;

  var expanded = false;

  toggle.addEventListener('click', function () {
    var textEl = item.querySelector('.hobby-text');
    if (!textEl) return;

    expanded = !expanded;
    textEl.textContent  = expanded ? fullText : shortText;
    toggle.textContent  = expanded ? 'Read Less' : 'Read More';
  });
});



// 4. IMAGE LIGHTBOX — click image to open overlay

// Create lightbox elements dynamically
var overlay = document.createElement('div');
overlay.id = 'lightbox-overlay';
overlay.style.cssText = [
  'display:none',
  'position:fixed',
  'top:0', 'left:0',
  'width:100%', 'height:100%',
  'background:rgba(0,0,0,0.85)',
  'z-index:1000',
  'display:flex',
  'justify-content:center',
  'align-items:center'
].join(';');

var lightboxImg = document.createElement('img');
lightboxImg.id = 'lightbox-img';
lightboxImg.style.cssText = 'max-width:90%;max-height:90%;border-radius:10px;box-shadow:0 0 40px rgba(0,0,0,0.6)';

var closeBtn = document.createElement('button');
closeBtn.textContent = '✕';
closeBtn.style.cssText = [
  'position:absolute',
  'top:20px', 'right:30px',
  'font-size:28px',
  'background:transparent',
  'color:#fff',
  'border:none',
  'cursor:pointer'
].join(';');

overlay.appendChild(lightboxImg);
overlay.appendChild(closeBtn);
document.body.appendChild(overlay);

// Open lightbox when a gallery image is clicked
document.querySelectorAll('.gallery-img').forEach(function (img) {
  img.style.cursor = 'pointer';
  img.addEventListener('click', function () {
    lightboxImg.src        = this.src;
    lightboxImg.alt        = this.alt;
    overlay.style.display  = 'flex';
  });
});

// Close lightbox on button click or clicking outside the image
closeBtn.addEventListener('click', function () {
  overlay.style.display = 'none';
});

overlay.addEventListener('click', function (e) {
  if (e.target === overlay) {
    overlay.style.display = 'none';
  }
});


// 5. SCROLL-TO-TOP BUTTON
//    Appears after user scrolls 200px down


var scrollTopBtn = document.getElementById('scroll-top-btn');

if (scrollTopBtn) {
  window.addEventListener('scroll', function () {
    if (window.scrollY > 200) {
      scrollTopBtn.style.display = 'block';
    } else {
      scrollTopBtn.style.display = 'none';
    }
  });

  scrollTopBtn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}



// 6. DARK / LIGHT MODE TOGGLE
//    Switches a CSS class on <body>
var modeToggleBtn = document.getElementById('mode-toggle-btn');

if (modeToggleBtn) {
  // Check if user has saved preference, otherwise default to dark mode
  var savedMode = localStorage.getItem('feisal-theme-mode') || 'dark';
  
  if (savedMode === 'light') {
    document.body.classList.add('light-mode');
    modeToggleBtn.textContent = 'Dark Mode';
  } else {
    document.body.classList.remove('light-mode');
    modeToggleBtn.textContent = 'Light Mode';
  }
  
  modeToggleBtn.addEventListener('click', function () {
    document.body.classList.toggle('light-mode');
    
    // Update button text and save preference
    if (document.body.classList.contains('light-mode')) {
      modeToggleBtn.textContent = 'Dark Mode';
      localStorage.setItem('feisal-theme-mode', 'light');
    } else {
      modeToggleBtn.textContent = 'Light Mode';
      localStorage.setItem('feisal-theme-mode', 'dark');
    }
  });
}