document.addEventListener('DOMContentLoaded', () => {
  const navLinks = document.querySelectorAll('.nav-link');
  const categories = document.querySelectorAll('.category');

  function showCategory(category) {
    categories.forEach((section) => {
      if (category === 'all' || section.dataset.category === category) {
        section.style.display = 'block';
      } else {
        section.style.display = 'none';
      }
    });
  }

  navLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const category = link.dataset.category;
      // Update active link styling
      navLinks.forEach((lnk) => lnk.classList.remove('active'));
      link.classList.add('active');
      // Show relevant category
      showCategory(category);
    });
  });

  // Initially show all categories
  showCategory('all');
});