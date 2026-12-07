
const FORM_ENDPOINT = "";
const FALLBACK_EMAIL = "astralci2010@gmail.com";

const form = document.getElementById("enquiry");
const statusEl = document.getElementById("status");
const sendBtn = document.getElementById("send");

document.getElementById("year").textContent =
  new Date().getFullYear();

const rules = {
  name: v =>
    v.trim() ? "" : "Enter your name.",

  email: v =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())
      ? ""
      : "Enter a valid email address, like name@company.com.",

  topic: v =>
    v ? "" : "Choose what your enquiry is about.",

  message: v =>
    v.trim().length >= 10
      ? ""
      : "Write at least 10 characters so we can help properly.",

  consent: (v, el) =>
    el.checked
      ? ""
      : "Tick the box so we can reply to you."
};

function check(name) {
  const el = form.elements[name];
  const msg = rules[name](el.value, el);

  form.querySelector(
    `.err[data-for="${name}"]`
  ).textContent = msg;

  el.classList.toggle("invalid", !!msg);

  el.setAttribute(
    "aria-invalid",
    msg ? "true" : "false"
  );

  return !msg;
}

Object.keys(rules).forEach(name => {
  const el = form.elements[name];

  el.addEventListener("blur", () => check(name));

  el.addEventListener("input", () => {
    if (el.classList.contains("invalid")) {
      check(name);
    }
  });

  if (el.type === "checkbox") {
    el.addEventListener("change", () => check(name));
  }
});

form.addEventListener("submit", async e => {
  e.preventDefault();

  statusEl.className = "";
  statusEl.textContent = "";

  const valid = Object.keys(rules).map(check).every(Boolean);

  if (!valid) {
    const first = form.querySelector(".invalid");
    first?.focus();
    return;
  }

  const data = Object.fromEntries(new FormData(form));

  // Honeypot spam protection
  if (data.website) return;

  // Email app fallback when Formspree is not configured
  if (!FORM_ENDPOINT) {
    const body = `
Name: ${data.name}
Email: ${data.email}
Phone: ${data.phone || "-"}
Company: ${data.company || "-"}

${data.message}
    `;

    window.location.href =
      `mailto:${FALLBACK_EMAIL}?subject=${
        encodeURIComponent("Enquiry: " + data.topic)
      }&body=${encodeURIComponent(body)}`;

    statusEl.className = "ok";
    statusEl.textContent =
      "Your email app should open with the enquiry ready to send.";

    return;
  }

  sendBtn.disabled = true;
  sendBtn.textContent = "Sending…";

  try {
    const res = await fetch(FORM_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify(data)
    });

    if (!res.ok) {
      throw new Error(res.status);
    }

    form.reset();

    statusEl.className = "ok";
    statusEl.textContent =
      "Thank you. We have your enquiry and will reply within one working day.";

  } catch (err) {
    statusEl.className = "fail";
    statusEl.textContent =
      `We could not send your enquiry. Try again, or email ${FALLBACK_EMAIL}.`;

  } finally {
    sendBtn.disabled = false;
    sendBtn.textContent = "Send enquiry";
  }
});
