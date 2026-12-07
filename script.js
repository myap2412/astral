
// ==========================================
// ASTRAL CIRCLE SDN BHD
// Website interactions and WhatsApp enquiries
// ==========================================

// 1. AUTOMATIC COPYRIGHT YEAR

const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}


// 2. MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.textContent = isOpen ? "✕" : "☰";
  });

  document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.textContent = "☰";
    });
  });
}


// 3. WHATSAPP ENQUIRY FORM

const enquiryForm = document.getElementById("enquiryForm");
const formStatus = document.getElementById("formStatus");
const submitButton = document.getElementById("submitButton");

// Astral Circle WhatsApp number
const WHATSAPP_NUMBER = "60122100720";

if (enquiryForm) {
  enquiryForm.addEventListener("submit", function(event) {

    event.preventDefault();

    // Spam protection
    const honeypot = document.getElementById("website");

    if (honeypot && honeypot.value.trim() !== "") {
      return;
    }

    // Validate form
    if (!enquiryForm.checkValidity()) {
      enquiryForm.reportValidity();
      return;
    }

    // Collect customer information
    const formData = new FormData(enquiryForm);

    const name = formData.get("name") || "";
    const company = formData.get("company") || "Not provided";
    const email = formData.get("email") || "";
    const phone = formData.get("phone") || "Not provided";
    const service = formData.get("service") || "";
    const message = formData.get("message") || "";

    // Prepare WhatsApp message
    const whatsappMessage =
`Hello Astral Circle Sdn Bhd,

I would like to make an enquiry.

Full Name: ${name}
Company Name: ${company}
Email Address: ${email}
Contact Number: ${phone}

Enquiry Type: ${service}

Message:
${message}`;

    // Create WhatsApp link
    const whatsappURL =
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`;

    // Update status
    formStatus.textContent =
      "Opening WhatsApp. Please send your prepared enquiry there.";

    formStatus.style.color = "#16834a";

    // Open WhatsApp
    const whatsappWindow = window.open(
      whatsappURL,
      "_blank",
      "noopener,noreferrer"
    );

    // Fallback if the browser blocks the new window
    if (!whatsappWindow) {
      window.location.href = whatsappURL;
    }

  });
}
