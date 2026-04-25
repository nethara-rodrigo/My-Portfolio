// ===== MOBILE MENU =====
const menuIcon = document.getElementById("menu-icon");
const navbar = document.querySelector(".navbar");

if (menuIcon && navbar) {
  menuIcon.addEventListener("click", () => {
    menuIcon.classList.toggle("bx-x");
    navbar.classList.toggle("active");
  });

  // Close menu when a nav link is clicked
  navbar.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      menuIcon.classList.remove("bx-x");
      navbar.classList.remove("active");
    });
  });
}


// ===== CONTACT FORM (contact.html only) =====
const contactForm = document.getElementById("contactForm");

if (contactForm) {

  const fields = {
    fullName: document.getElementById("fullName"),
    email:    document.getElementById("email"),
    phone:    document.getElementById("phone"),
    subject:  document.getElementById("subject"),
    message:  document.getElementById("message"),
  };

  const rules = {
    fullName: v => v.trim().length > 0,
    email:    v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),
    phone:    v => /^[\d\s\-\+\(\)]{7,}$/.test(v.trim()),
    subject:  v => v.trim().length > 0,
    message:  v => v.trim().length > 0,
  };

  const messages = {
    fullName: "Please enter your full name.",
    email:    "Please enter a valid email address.",
    phone:    "Please enter a valid phone number.",
    subject:  "Please enter a subject.",
    message:  "Please enter your message.",
  };

  function setError(name, msg) {
    const el = document.getElementById("err-" + name);
    const input = fields[name];
    if (el) el.textContent = msg;
    if (input) input.classList.toggle("input-error", !!msg);
  }

  function validateField(name) {
    const value = fields[name] ? fields[name].value : "";
    const ok = rules[name](value);
    setError(name, ok ? "" : messages[name]);
    return ok;
  }

  // Live validation on blur / fix-as-you-type
  Object.keys(fields).forEach(name => {
    const input = fields[name];
    if (!input) return;
    input.addEventListener("blur", () => validateField(name));
    input.addEventListener("input", () => {
      if (input.classList.contains("input-error")) validateField(name);
    });
  });

  contactForm.addEventListener("submit", e => {
    e.preventDefault();

    const allValid = Object.keys(fields).map(n => validateField(n)).every(Boolean);

    if (!allValid) return;

    // Store submission
    const submission = {
      fullName:  fields.fullName.value,
      email:     fields.email.value,
      phone:     fields.phone.value,
      subject:   fields.subject.value,
      message:   fields.message.value,
      timestamp: new Date().toLocaleString(),
    };

    const stored = JSON.parse(localStorage.getItem("formSubmissions") || "[]");
    stored.push(submission);
    localStorage.setItem("formSubmissions", JSON.stringify(stored));

    // Show success
    const successEl = document.getElementById("form-success");
    if (successEl) {
      successEl.style.display = "block";
      setTimeout(() => (successEl.style.display = "none"), 5000);
    }

    contactForm.reset();
    Object.keys(fields).forEach(n => setError(n, ""));
  });
}
