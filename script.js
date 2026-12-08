const weddingDate = new Date("2027-11-13T13:00:00+01:00");

function startCountdown() {
  const values = {
    days: document.querySelector('[data-count="days"]'),
    hours: document.querySelector('[data-count="hours"]'),
    minutes: document.querySelector('[data-count="minutes"]'),
    seconds: document.querySelector('[data-count="seconds"]'),
  };
  const note = document.getElementById("countdown-note");
  if (!Object.values(values).every(Boolean) || !note) return;

  function update() {
    const remaining = Math.max(0, weddingDate.getTime() - Date.now());
    const seconds = Math.floor(remaining / 1000);
    const days = Math.floor(seconds / 86_400);
    const hours = Math.floor((seconds % 86_400) / 3_600);
    const minutes = Math.floor((seconds % 3_600) / 60);
    const rest = seconds % 60;

    values.days.textContent = String(days).padStart(2, "0");
    values.hours.textContent = String(hours).padStart(2, "0");
    values.minutes.textContent = String(minutes).padStart(2, "0");
    values.seconds.textContent = String(rest).padStart(2, "0");

    if (remaining === 0) {
      note.textContent = "¡Llegó el gran día!";
    }
  }

  update();
  window.setInterval(update, 1000);
}

function setupNavigation() {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.getElementById("nav-principal");
  if (!toggle || !nav) return;

  const closeMenu = () => {
    toggle.setAttribute("aria-expanded", "false");
    nav.classList.remove("is-open");
  };

  toggle.addEventListener("click", () => {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!isOpen));
    nav.classList.toggle("is-open", !isOpen);
  });

  nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
}

function setupRsvpForm() {
  const form = document.getElementById("rsvp-form");
  const note = document.getElementById("form-note");
  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const attendance = String(data.get("attendance") || "");
    const extra = String(data.get("notes") || "").trim();

    const message = [
      "¡Hola, David y Silvia!",
      "",
      `Soy ${name}. ${attendance}.`,
      extra ? `Os cuento también: ${extra}` : "",
      "¡Un abrazo!",
    ]
      .filter(Boolean)
      .join("\n");

    const whatsappUrl = `https://wa.me/34617546178?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    note.textContent = "Hemos preparado tu mensaje en WhatsApp. ¡Gracias por responder!";
  });
}

function setupMenuFeedbackForm() {
  const form = document.getElementById("menu-feedback-form");
  const note = document.getElementById("menu-feedback-note");
  if (!form || !note) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const dietaryNotes = String(data.get("dietaryNotes") || "").trim();
    const message = [
      "¡Hola, David! Te escribo por el menú de la boda de David y Silvia.",
      "",
      `Soy ${name}.`,
      `Quería comentarte: ${dietaryNotes}`,
    ].join("\n");

    window.open(`https://wa.me/34617546178?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
    note.textContent = "Hemos preparado el mensaje en WhatsApp. Recuerda enviarlo para que podamos tenerlo en cuenta.";
  });
}

function setupRevealAnimations() {
  const elements = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    elements.forEach((element) => element.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 },
  );

  elements.forEach((element) => observer.observe(element));
}

function setupFloatingBackToTop() {
  const button = document.querySelector(".floating-back-to-top");
  const footer = document.querySelector(".site-footer");
  if (!button) return;

  const updateVisibility = () => {
    const footerBounds = footer?.getBoundingClientRect();
    const footerIsVisible = footerBounds
      && footerBounds.top < window.innerHeight
      && footerBounds.bottom > 0;

    button.classList.toggle("is-visible", window.scrollY > 120 && !footerIsVisible);
  };

  updateVisibility();
  window.addEventListener("scroll", updateVisibility, { passive: true });
}

startCountdown();
setupNavigation();
setupRsvpForm();
setupMenuFeedbackForm();
setupRevealAnimations();
setupFloatingBackToTop();
