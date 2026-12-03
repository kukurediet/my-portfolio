// ===== 1. Mobile navigation menu =====
const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");

// Open or close the menu when the hamburger button is clicked
menuBtn.addEventListener("click", function () {
  const isOpen = navLinks.classList.toggle("open");
  menuBtn.classList.toggle("open", isOpen);
  menuBtn.setAttribute("aria-expanded", isOpen);
});

// Close the menu after a link is clicked
navLinks.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () {
    navLinks.classList.remove("open");
    menuBtn.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  });
});

// ===== 2. Contact form validation =====
const form = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

// Show an error message under a field (an empty message clears the error)
function setError(id, message) {
  document.getElementById(id).classList.toggle("invalid", message !== "");
  document.getElementById(id + "-error").textContent = message;
}

// Check every field and return true only if all are valid
function validateForm() {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const subject = document.getElementById("subject").value.trim();
  const message = document.getElementById("message").value.trim();
  let valid = true;

  // Simple email pattern: text@text.text
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (name.length < 2) {
    setError("name", "Please enter your name (at least 2 characters).");
    valid = false;
  } else {
    setError("name", "");
  }

  if (!emailPattern.test(email)) {
    setError("email", "Please enter a valid email address.");
    valid = false;
  } else {
    setError("email", "");
  }

  if (subject === "") {
    setError("subject", "Please enter a subject.");
    valid = false;
  } else {
    setError("subject", "");
  }

  if (message.length < 10) {
    setError("message", "Your message must be at least 10 characters.");
    valid = false;
  } else {
    setError("message", "");
  }

  return valid;
}

form.addEventListener("submit", function (event) {
  event.preventDefault(); // stop the page from reloading

  if (validateForm()) {
    // No backend is connected yet, so the message is not actually sent.
    // To send real messages, connect a form service such as Netlify Forms or Formspree.
    formStatus.textContent = "Your message is valid. This demo form does not send emails yet.";
    form.reset();
  } else {
    formStatus.textContent = "";
  }
});
const toggle = document.getElementById("theme-toggle");

toggle.addEventListener("click", () => {
    document.body.classList.toggle("light-theme");

    toggle.textContent =
        document.body.classList.contains("light-theme")
            ? "Dark"
            : "Light";
});