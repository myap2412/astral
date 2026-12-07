
// ==========================================
// ASTRAL CIRCLE SDN BHD
// Website interactions and enquiry form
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

  // Close navigation after clicking a link
  document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {
      navLinks.classList.remove("active");

      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.textContent = "☰";
    });

  });

}


// 3. ENQUIRY FORM - FORMSPREE

const enquiryForm = document.getElementById("enquiryForm");

const formStatus = document.getElementById("formStatus");

const submitButton = document.getElementById("submitButton");


// IMPORTANT:
// Replace YOUR_FORM_ID with your actual Formspree form ID.

const FORM_ENDPOINT = "https://formspree.io/f/maejnywj";


if (enquiryForm) {

  enquiryForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    // Check honeypot spam protection
    const honeypot = document.getElementById("website");

    if (honeypot && honeypot.value.trim() !== "") {
      return;
    }

    // Validate all required fields
    if (!enquiryForm.checkValidity()) {
      enquiryForm.reportValidity();
      return;
    }

    // Prevent multiple submissions
    submitButton.disabled = true;
    submitButton.textContent = "Sending...";

    formStatus.textContent = "Please wait while we submit your enquiry.";

    try {

      // Collect form information
      const formData = new FormData(enquiryForm);

      // Send enquiry to Formspree
      const response = await fetch(FORM_ENDPOINT, {

        method: "POST",

        body: formData,

        headers: {
          "Accept": "application/json"
        }

      });


      // Successful submission
      if (response.ok) {

        formStatus.textContent =
          "Thank you! Your enquiry has been submitted successfully. We will get back to you soon.";

        formStatus.style.color = "#16834a";

        enquiryForm.reset();

      } else {

        const result = await response.json().catch(() => ({}));

        formStatus.textContent =
          result.errors?.map(error => error.message).join(", ") ||
          "Unable to submit your enquiry. Please try again.";

        formStatus.style.color = "#b42318";

      }

    } catch (error) {

      // Connection error
      formStatus.textContent =
        "Connection error. Please check your internet connection and try again.";

      formStatus.style.color = "#b42318";

    } finally {

      // Re-enable submission button
      submitButton.disabled = false;

      submitButton.innerHTML =
        'Submit Enquiry <span>→</span>';

    }

  });

}
