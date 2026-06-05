document.addEventListener('DOMContentLoaded', () => {
  const modeToggle = document.getElementById('modeToggle');
  const scrollUpBtn = document.getElementById('scrollUpBtn');
  const sortYearBtn = document.getElementById('sortYearBtn');
  const educationTable = document.getElementById('educationTable');

  let sortAscending = true;

  modeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    modeToggle.textContent = isDark ? 'Light Mode' : 'Dark Mode';
  });

  window.addEventListener('scroll', () => {
    if (window.scrollY > 200) {
      scrollUpBtn.classList.remove('hidden');
    } else {
      scrollUpBtn.classList.add('hidden');
    }

  scrollUpBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Toggle inline info blocks beneath each button (skills and hobbies)
  document.addEventListener('click', (event) => {
    const btn = event.target.closest('.info-button');
    if (!btn) return;
    const info = btn.nextElementSibling;
    //hide all other sections
      document.querySelectorAll('.info-inline').forEach((el) => {
        if (el !== info) {
          el.classList.add('hidden');
        }
      });
    // Toggle current one
    info.classList.toggle('hidden');
  });

  function getYearValue(text) {
    const match = text.match(/\d{4}/);
    return match ? Number(match[0]) : 0;
  }

  function sortEducationTable() {
    const tbody = educationTable.querySelector('tbody');
    const rows = Array.from(tbody.querySelectorAll('tr'));
    rows.sort((a, b) => {
      const aYear = getYearValue(a.cells[2].textContent);
      const bYear = getYearValue(b.cells[2].textContent);
      return sortAscending ? aYear - bYear : bYear - aYear;
    });
    rows.forEach((row) => tbody.appendChild(row));
    sortYearBtn.textContent = `Sort by Year ${sortAscending ? '↑' : '↓'}`;
    sortAscending = !sortAscending;
  }

  sortYearBtn.addEventListener('click', sortEducationTable);
 }); 
}); 