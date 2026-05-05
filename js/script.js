document.addEventListener("DOMContentLoaded", function () {
  // Mobile navigation active state tracking
  const navLinks = document.querySelectorAll(".nav-link");
  const currentPath = window.location.pathname;

  navLinks.forEach((link) => {
    // Basic logic to make menu active based on URL
    if (link.getAttribute("href") && currentPath.includes(link.getAttribute("href").split(".")[0])) {
      navLinks.forEach((l) => l.classList.remove("active"));
      link.classList.add("active");
    }
  });

  // Example functionality: Add reveal animation on scroll
  const revealElements = document.querySelectorAll(".feature-box, .product-card");

  const revealOnScroll = function() {
    const windowHeight = window.innerHeight;
    const elementVisible = 100;

    revealElements.forEach((element) => {
      const elementTop = element.getBoundingClientRect().top;
      if (elementTop < windowHeight - elementVisible) {
        element.classList.add("fade-in-up");
      }
    });
  };

  window.addEventListener("scroll", revealOnScroll);
  // Trigger once on load
  revealOnScroll();

  // Contact form → WhatsApp redirect
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const name    = document.getElementById("name").value.trim();
      const phone   = document.getElementById("phone").value.trim();
      const subject = document.getElementById("subject").value.trim();
      const message = document.getElementById("message").value.trim();

      // Build a nicely formatted WhatsApp message
      const waText =
        `*New Inquiry – GM Motors Website*\n\n` +
        `*Name:* ${name}\n` +
        `*Phone / WhatsApp:* ${phone}\n` +
        `*Subject:* ${subject}\n\n` +
        `*Message:*\n${message}`;

      const submitBtn = contactForm.querySelector('button[type="submit"]');
      submitBtn.innerHTML = '<i class="fab fa-whatsapp me-2"></i>Opening WhatsApp...';
      submitBtn.disabled = true;

      // Open WhatsApp with pre-filled message
      const waURL = "https://wa.me/94775699694?text=" + encodeURIComponent(waText);
      window.open(waURL, "_blank");

      // Reset button after 3 seconds
      setTimeout(() => {
        submitBtn.innerHTML = '<i class="fab fa-whatsapp me-2"></i>Send via WhatsApp';
        submitBtn.disabled = false;
        contactForm.reset();
      }, 3000);
    });
  }
});
