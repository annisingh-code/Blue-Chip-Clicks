

document.addEventListener("DOMContentLoaded", () => {

  /* Mobile Menu Toggle */
  const mobileMenuToggle = document.querySelector(".mobile-menu-toggle");
  const navMenu          = document.querySelector(".nav-menu");
  const navbar           = document.querySelector(".navbar");

  mobileMenuToggle.addEventListener("click", () => {
    mobileMenuToggle.classList.toggle("open");
    navMenu.classList.toggle("open");
    document.body.style.overflow = navMenu.classList.contains("open") ? "hidden" : "";
    mobileMenuToggle.setAttribute(
      "aria-expanded",
      navMenu.classList.contains("open").toString()
    );
  });

  // Close when clicking outside the menu
  document.addEventListener("click", (e) => {
    if (
      navMenu.classList.contains("open") &&
      !navMenu.contains(e.target) &&
      !mobileMenuToggle.contains(e.target)
    ) {
      mobileMenuToggle.classList.remove("open");
      navMenu.classList.remove("open");
      document.body.style.overflow = "";
      mobileMenuToggle.setAttribute("aria-expanded", "false");
    }
  });

  // Close on Escape key
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && navMenu.classList.contains("open")) {
      mobileMenuToggle.classList.remove("open");
      navMenu.classList.remove("open");
      document.body.style.overflow = "";
      mobileMenuToggle.setAttribute("aria-expanded", "false");
    }
  });

  // Auto-close on desktop resize
  window.addEventListener("resize", () => {
    if (window.innerWidth > 768 && navMenu.classList.contains("open")) {
      mobileMenuToggle.classList.remove("open");
      navMenu.classList.remove("open");
      document.body.style.overflow = "";
      mobileMenuToggle.setAttribute("aria-expanded", "false");
    }
  });

  // Close when a nav link is tapped on mobile
  document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", () => {
      if (navMenu.classList.contains("open")) {
        mobileMenuToggle.classList.remove("open");
        navMenu.classList.remove("open");
        document.body.style.overflow = "";
        mobileMenuToggle.setAttribute("aria-expanded", "false");
      }
    });
  });


  /* Navbar scroll effect */
  window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 20);
  }, { passive: true });


  /* Smooth scroll for anchor links */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const target = document.querySelector(anchor.getAttribute("href"));
      if (target) {
        e.preventDefault();
        const offset = navbar.offsetHeight + 12;
        const top    = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: "smooth" });
      }
    });
  });

  /* Modal Form */
  const modal = document.getElementById("contact-modal");
  const modalClose = document.querySelector(".modal-close");
  const modalTriggers = document.querySelectorAll("[data-modal-trigger]");
  
  const openModal = (e) => {
    e.preventDefault();
    modal.classList.add("visible");
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    modal.classList.remove("visible");
    document.body.style.overflow = "";
    // Reset form states on close
    const contactForm = document.getElementById("contact-form");
    if (contactForm) contactForm.reset();
    const formError = document.getElementById("form-error");
    if (formError) formError.style.display = "none";
    const formSuccess = document.getElementById("form-success");
    if (formSuccess) formSuccess.style.display = "none";
  };

  if (modalTriggers) {
    modalTriggers.forEach(trigger => {
      trigger.addEventListener("click", openModal);
    });
  }

  if (modalClose) {
    modalClose.addEventListener("click", closeModal);
  }

  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) {
        closeModal();
      }
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && modal.classList.contains("visible")) {
      closeModal();
    }
  });

  /* Form Validation and Submission */
  const contactForm = document.getElementById("contact-form");
  const formError = document.getElementById("form-error");
  const formSuccess = document.getElementById("form-success");

  if (contactForm) {
    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      formError.style.display = "none";
      formSuccess.style.display = "none";

      const fullName = document.getElementById("fullName").value.trim();
      const email = document.getElementById("email").value.trim();
      const phone = document.getElementById("phone").value.trim();
      const message = document.getElementById("message").value.trim();

      // Basic Validation
      if (!fullName || !email || !message) {
        formError.textContent = "Please fill in all required fields.";
        formError.style.display = "block";
        return;
      }
      
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        formError.textContent = "Please enter a valid email address.";
        formError.style.display = "block";
        return;
      }

      // Submission to existing formspree endpoint
      try {
        const response = await fetch("https://formspree.io/f/mojblawp", {
          method: "POST",
          headers: {
            "Accept": "application/json",
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ name: fullName, email, phone, message })
        });
        
        if (response.ok) {
          formSuccess.textContent = "Thank you! Your message has been sent successfully.";
          formSuccess.style.display = "block";
          contactForm.reset();
        } else {
          formError.textContent = "Oops! There was a problem submitting your form.";
          formError.style.display = "block";
        }
      } catch (error) {
        formError.textContent = "Oops! There was a problem submitting your form.";
        formError.style.display = "block";
      }
    });
  }

});