// === Select all sections ===
const sections = document.querySelectorAll('.section');

// === Function to show section when visible on screen ===
function revealSections() {
  const triggerBottom = window.innerHeight * 0.85;

  sections.forEach(section => {
    const sectionTop = section.getBoundingClientRect().top;

    if (sectionTop < triggerBottom) {
      section.classList.add('show');
    } else {
      section.classList.remove('show');
    }
  });
}

// === Run when page loads and when scrolling ===
window.addEventListener('scroll', revealSections);
revealSections();

// === Smooth animation trigger when nav link is clicked ===
const navLinks = document.querySelectorAll('a[href^="#"]'); 
// ^ selects all links that point to an ID (like #home, #about)

navLinks.forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault(); // stop instant jump to section

    // Get target section ID (e.g. "#about")
    const targetId = link.getAttribute('href');
    const targetSection = document.querySelector(targetId);

    // Scroll smoothly to that section
    targetSection.scrollIntoView({ behavior: 'smooth' });

    // Optional: instantly trigger animation on click
    setTimeout(() => {
      targetSection.classList.add('show');
    }, 300); // waits a bit for scroll to reach the section
  });
});
