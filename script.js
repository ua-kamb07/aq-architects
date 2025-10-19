// Smooth scrolling for nav links
const navLinks = document.querySelectorAll(".nav-links li a");

navLinks.forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute("href"));
    target.scrollIntoView({ behavior: "smooth" });
  });
});

// Contact Form (temporary front-end validation)
const form = document.querySelector("form");
form.addEventListener("submit", e => {
  e.preventDefault();
  alert("Thank you for your message! Backend integration coming soon.");
  form.reset();
});
