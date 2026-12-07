// ---- Configuration ---------------------------------------------------------
// 1. Create a free form at https://formspree.io (or similar) and paste its URL.
// 2. Until you do, the form falls back to opening the visitor's email app.
const FORM_ENDPOINT = "";                       // e.g. "https://formspree.io/f/xxxxxxxx"
const FALLBACK_EMAIL = "hello@astralcircle.example";
// ----------------------------------------------------------------------------

const form = document.getElementById("enquiry");
const statusEl = document.getElementById("status");
const sendBtn = document.getElementById("send");
document.getElementById("year").textContent = new Date().getFullYear();

const rules = {
  name:    v => v.trim() ? "" : "Enter your name.",
  email:   v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? "" : "Enter a valid email address, like name@company.com.",
  topic:   v => v ? "" : "Choose what your enquiry is about.",
  message: v => v.trim().length >= 10 ? "" : "Write at least 10 characters so we can help properly.",
  consent: (v, el) => el.checked ? "" : "Tick the box so we can reply to you."
};

function check(name) {
  const el = form.elements[name];
  const msg = rules[name](el.value, el);
  form.querySelector(`.err[data-for="${name}"]`).textContent = msg;
  el.classList.toggle("invalid", !!msg);
  el.setAttribute("aria-invalid", msg ? "true" : "false");
  return !msg;
}

Object.keys(rules).forEach(n => {
  form.elements[n].addEventListener("blur", () => check(n));
  form.elements[n].addEventListener("input", () => form.elements[n].classList.contains("invalid") && check(n));
});

form.addEventListener("submit", async e => {
  e.preventDefault();
  statusEl.className = "";
  statusEl.textContent = "";

  const results = Object.keys(rules).map(check);
  if (results.includes(false)) {
    const first = form.querySelector(".invalid");
    first && first.focus();
    return;
  }

  const data = Object.fromEntries(new FormData(form));
  if (data.website) return;                       // honeypot filled: bot

  if (!FORM_ENDPOINT) {                           // fallback: open email app
    const body = `Name: ${data.name}\nEmail: ${data.email}\nPhone: ${data.phone || "-"}\nCompany: ${data.company || "-"}\n\n${data.message}`;
    window.location.href = `mailto:${FALLBACK_EMAIL}?subject=${encodeURIComponent("Enquiry: " + data.topic)}&body=${encodeURIComponent(body)}`;
    statusEl.className = "ok";
    statusEl.textContent = "Your email app should open with the enquiry ready to send.";
    return;
  }

  sendBtn.disabled = true;
  sendBtn.textContent = "Sending…";
  try {
    const res = await fetch(FORM_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify(data)
    });
    if (!res.ok) throw new Error(res.status);
    form.reset();
    statusEl.className = "ok";
    statusEl.textContent = "Thank you. We have your enquiry and will reply within one working day.";
  } catch (err) {
    statusEl.className = "fail";
    statusEl.textContent = `We could not send your enquiry. Try again, or email ${FALLBACK_EMAIL}.`;
  } finally {
    sendBtn.disabled = false;
    sendBtn.textContent = "Send enquiry";
  }
}); 