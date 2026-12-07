
const WHATSAPP_NUMBER = "60122100720";

// Mobile navigation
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

// WhatsApp enquiry form
const enquiryForm = document.getElementById("enquiryForm");
const formStatus = document.getElementById("formStatus");

if (enquiryForm) {
  enquiryForm.addEventListener("submit", function(event) {
    event.preventDefault();

    if (!enquiryForm.checkValidity()) {
      enquiryForm.reportValidity();
      return;
    }

    const formData = new FormData(enquiryForm);

    // Spam protection
    const honeypot = document.getElementById("website");
    if (honeypot && honeypot.value.trim() !== "") return;

    const name = formData.get("name") || "";
    const company = formData.get("company") || "Not provided";
    const email = formData.get("email") || "";
    const phone = formData.get("phone") || "Not provided";
    const service = formData.get("service") || "Not specified";
    const message = formData.get("message") || "";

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

    const whatsappURL =
      "https://wa.me/" + WHATSAPP_NUMBER +
      "?text=" + encodeURIComponent(whatsappMessage);

    // Show website confirmation
    if (formStatus) {
      formStatus.textContent =
        "Your enquiry is ready! WhatsApp will open with your message. Please press Send to submit it.";
      formStatus.style.color = "#16834a";
    }

    // Open WhatsApp
    const whatsappWindow = window.open(
      whatsappURL,
      "_blank"
    );

    // Fallback if popup is blocked
    if (!whatsappWindow) {
      window.location.href = whatsappURL;
    }
  });
}

// Automatic copyright year
const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}
