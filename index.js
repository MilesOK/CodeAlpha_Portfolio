// Smooth scroll to section
function scrollToSection(id) {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  }
  
  // Add a subtle scroll animation
  window.addEventListener("scroll", () => {
    document.querySelectorAll("section").forEach((sec) => {
      const pos = sec.getBoundingClientRect().top;
      if (pos < window.innerHeight - 100) {
        sec.classList.add("visible");
      }
    });
  });
  