
// ==========================================
// ASTRAL CIRCLE SDN BHD
// Website interactions and enquiry form
// ==========================================

// Update copyright year
document.getElementById("year").textContent =
  new Date().getFullYear();


// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("active");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "✕" : "☰";
});

// Close mobile navigation after clicking a link
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});


// Enquiry form
const enquiryForm = document.getElementById("enquiryForm");
const formStatus = document.getElementById("formStatus");
const submitButton = document.getElementById("submitButton");

enquiryForm.addEventListener("submit", function(event) {
  event.preventDefault();

  // Basic spam protection
  const honeypot = document.getElementById("website");

  if (honeypot.value.trim() !== "") {
    formStatus.textContent = "Unable to process this submission.";
    return;
  }

  // Browser checks required fields and email format
  if (!enquiryForm.checkValidity()) {
    enquiryForm.reportValidity();
    return;
  }

  const formData = new FormData(enquiryForm);

  const name = formData.get("name").trim();
  const company = formData.get("company").trim();
  const email = formData.get("email").trim();
  const phone = formData.get("phone").trim();
  const service = formData.get("service");
  const message = formData.get("message").trim();

  // Prepare email
  const subject = encodeURIComponent(
    "Website Enquiry - " + service
  );

  const body = encodeURIComponent(
`NEW WEBSITE ENQUIRY
----------------------------

Full Name: ${name}
Company Name: ${company || "Not provided"}
Email Address: ${email}
Contact Number: ${phone || "Not provided"}
Enquiry Type: ${service}

Message:
${message}

----------------------------
Sent through Astral Circle Sdn Bhd website.`
  );

  const recipient = "astralci2010@gmail.com";

  const mailtoLink =
    `mailto:${recipient}?subject=${subject}&body=${body}`;

  formStatus.textContent =
    "Your email application should open with your enquiry prepared.";

  submitButton.disabled = true;

  // Open the visitor's default email application
  window.location.href = mailtoLink;

  // Re-enable the button after a short delay
  setTimeout(() => {
    submitButton.disabled = false;
  }, 2000);
});
  