// This tells the script to wait until the page is fully loaded before running
document.addEventListener("DOMContentLoaded", function() {
  highlightActiveLink();
});

// This tells the script to also run whenever the URL's hash changes (when you click a link like #home)
window.addEventListener("hashchange", function() {
  highlightActiveLink();
});

function highlightActiveLink() {
  // Get the current page's URL and the hash (e.g., "#home")
  const currentUrl = window.location.href;

  // Find all the navigation links (the <a> tags inside the unordered list)
  const navLinks = document.querySelectorAll('.nav-links a');

  // Remove the "active" class from any link that already has it
  navLinks.forEach(link => {
    link.classList.remove('active');
  });

  // Go through each link one by one
  navLinks.forEach(link => {
    // If the link's full address (href) matches the current page's full address
    if (link.href === currentUrl) {
      // Add the "active" class to that link to highlight it
      link.classList.add('active');
    }
  });
}

document.addEventListener("DOMContentLoaded", ()=>{
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  const navLinkItems = document.querySelector('.nav-links a');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
  });
  //close the menu on link click
 navLinkItems.forEach(link=>{
  link.addEventListener('click', () =>{
    //check if the menu is active before closing
    if(navLinks.classList.contains('active')){
      hamburger.classList.remove('active');
      navLinks.classList.remove('active');
    }
  });
 })
});

