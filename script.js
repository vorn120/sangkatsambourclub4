// Show only the section that matches the button clicked
function showContent(sectionId) {
  // Hide all sections
  const sections = document.querySelectorAll('section');
  sections.forEach(sec => sec.style.display = 'none');

  // Show the selected section
  const target = document.getElementById(sectionId);
  if (target) {
    target.style.display = 'block';
    target.scrollIntoView({ behavior: 'smooth' }); // smooth scroll
  }
}

// Handle welcome → main content transition
function enterSite() {
  document.getElementById('welcome').style.display = 'none';
  document.getElementById('main-content').style.display = 'block';

  // By default, show the intro section first
  showContent('intro');
}