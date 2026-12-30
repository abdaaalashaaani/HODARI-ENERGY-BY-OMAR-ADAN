/* =====================================
   HODARI ENERGY WEBSITE JAVASCRIPT
===================================== */

document.addEventListener("DOMContentLoaded", () => {

  // CURRENT YEAR

  const year = document.getElementById("year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }


  // MOBILE NAVIGATION

  const menuToggle = document.getElementById("menuToggle");
  const navMenu = document.getElementById("navMenu");

  if (menuToggle && navMenu) {

    menuToggle.addEventListener("click", () => {

      const isOpen = navMenu.classList.toggle("open");

      menuToggle.setAttribute("aria-expanded", String(isOpen));

      menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
      );

    });

    const navigationLinks = navMenu.querySelectorAll("a");

    navigationLinks.forEach(link => {

      link.addEventListener("click", () => {

        navMenu.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute(
          "aria-label",
          "Open navigation menu"
        );

      });

    });

  }


  // ACTIVE NAVIGATION LINKS

  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  function updateActiveNavigation() {

    let currentSection = "home";

    sections.forEach(section => {

      const sectionTop = section.offsetTop;

      if (window.scrollY >= sectionTop - 180) {
        currentSection = section.id;
      }

    });

    navLinks.forEach(link => {

      const href = link.getAttribute("href");

      link.classList.toggle(
        "active",
        href === "#" + currentSection
      );

    });

  }

  window.addEventListener(
    "scroll",
    updateActiveNavigation,
    { passive: true }
  );

  updateActiveNavigation();


  // SCROLL REVEAL ANIMATION

  const revealElements = document.querySelectorAll(
    ".service-card, " +
    ".product-card, " +
    ".mission-card, " +
    ".industry-card, " +
    ".process-item, " +
    ".about-content, " +
    ".safety-content, " +
    ".contact-grid"
  );

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if ("IntersectionObserver" in window && !reducedMotion) {

    revealElements.forEach(element => {
      element.classList.add("reveal");
    });

    const revealObserver = new IntersectionObserver(
      entries => {

        entries.forEach(entry => {

          if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            revealObserver.unobserve(entry.target);

          }

        });

      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px 30px 0px"
      }
    );

    revealElements.forEach(element => {
      revealObserver.observe(element);
    });

  }


  // FAQ: KEEP ONLY ONE ANSWER OPEN

  const faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach(item => {

    item.addEventListener("toggle", () => {

      if (item.open) {

        faqItems.forEach(otherItem => {

          if (otherItem !== item) {
            otherItem.open = false;
          }

        });

      }

    });

  });


  // CONTACT FORM

  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");

  /*
    IMPORTANT:

    Replace the email below with the real
    Hodari Energy company email address.

    The form uses mailto, which opens the
    visitor's email application.

    It does NOT automatically send an email.

    For automatic submissions, connect
    a backend or a trusted form service.
  */

  const COMPANY_EMAIL = "REPLACE_WITH_COMPANY_EMAIL";

  if (contactForm) {

    contactForm.addEventListener("submit", event => {

      event.preventDefault();

      if (!contactForm.reportValidity()) {
        return;
      }

      if (COMPANY_EMAIL === "REPLACE_WITH_COMPANY_EMAIL") {

        formStatus.textContent =
          "The company email address must be configured before enquiries can be sent.";

        return;
      }

      const fullName =
        document.getElementById("fullName").value.trim();

      const company =
        document.getElementById("company").value.trim();

      const email =
        document.getElementById("email").value.trim();

      const phone =
        document.getElementById("phone").value.trim();

      const service =
        document.getElementById("service").value;

      const quantity =
        document.getElementById("quantity").value.trim();

      const location =
        document.getElementById("location").value.trim();

      const message =
        document.getElementById("message").value.trim();


      const subject =
        "Hodari Energy Enquiry - " + service;


      const body = [
        "HODARI ENERGY - BUSINESS ENQUIRY",
        "",
        "Full Name: " + fullName,
        "Company: " + (company || "Not provided"),
        "Email: " + email,
        "Phone: " + phone,
        "Enquiry Type: " + service,
        "Quantity: " + (quantity || "Not specified"),
        "Location: " + (location || "Not specified"),
        "",
        "MESSAGE:",
        message
      ].join("\n");


      const mailtoLink =
        "mailto:" + COMPANY_EMAIL +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);


      formStatus.textContent =
        "Your email application will open with a prepared enquiry. Please review and send it.";

      window.location.href = mailtoLink;

    });

  }


  // CLOSE MOBILE MENU WITH ESCAPE

  document.addEventListener("keydown", event => {

    if (event.key === "Escape" && navMenu && menuToggle) {

      navMenu.classList.remove("open");

      menuToggle.setAttribute("aria-expanded", "false");

    }

  });


  // CLOSE MENU WHEN CLICKING OUTSIDE

  document.addEventListener("click", event => {

    if (!navMenu || !menuToggle) {
      return;
    }

    const clickedInsideMenu = navMenu.contains(event.target);

    const clickedToggle = menuToggle.contains(event.target);

    if (!clickedInsideMenu && !clickedToggle) {

      navMenu.classList.remove("open");

      menuToggle.setAttribute("aria-expanded", "false");

    }

  });

});