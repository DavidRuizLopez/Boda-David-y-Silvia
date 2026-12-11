const weddingDate = new Date("2027-11-13T13:00:00+01:00");
const emailServiceId = "service_df0q03d";
const emailTemplateId = "template_imez8f2";
const emailAutoReplyTemplateId = "template_ncyisa8";
const emailPublicKey = "o4FZuQ5OUmxJiqJAS";
const rsvpSessionKey = "david-silvia-rsvp";
let emailJsInitialized = false;

function sendWeddingEmail(templateId, templateParams, rateLimitId) {
  if (!window.emailjs) {
    return Promise.reject(new Error("EmailJS no está disponible. Comprueba tu conexión e inténtalo de nuevo."));
  }

  if (!emailJsInitialized) {
    window.emailjs.init({
      publicKey: emailPublicKey,
      blockHeadless: true,
      limitRate: { id: "david-silvia-wedding", throttle: 10000 },
    });
    emailJsInitialized = true;
  }

  return window.emailjs.send(emailServiceId, templateId, templateParams, {
    limitRate: { id: rateLimitId, throttle: 10000 },
  });
}

async function sendWeddingEmails(templateParams) {
  await sendWeddingEmail(emailTemplateId, templateParams, "wedding-notification");
  await new Promise((resolve) => window.setTimeout(resolve, 1100));

  try {
    await sendWeddingEmail(emailAutoReplyTemplateId, templateParams, "wedding-autoreply");
  } catch (error) {
    const partialDeliveryError = new Error("La notificación para Silvia se envió, pero falló la copia para el invitado.");
    partialDeliveryError.notificationSent = true;
    throw partialDeliveryError;
  }
}

function readRsvpSession() {
  try {
    return JSON.parse(window.sessionStorage.getItem(rsvpSessionKey) || "null");
  } catch {
    return null;
  }
}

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
  const submitButton = document.getElementById("rsvp-submit-button");
  const submitLabel = form?.querySelector(".rsvp-submit-label");
  const attendanceOptions = [...(form?.querySelectorAll('input[name="attendance"]') || [])];
  if (!form || !note || !submitButton) return;

  function updateSubmitLabel() {
    const attendance = attendanceOptions.find((option) => option.checked)?.value || "";
    submitButton.disabled = !attendance;
    if (submitLabel) {
      submitLabel.textContent = attendance.startsWith("Sí")
        ? "Continuar"
        : attendance
          ? "Enviar confirmación"
          : "Elige una opción";
    }
  }

  attendanceOptions.forEach((option) => option.addEventListener("change", updateSubmitLabel));
  updateSubmitLabel();

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const attendance = String(data.get("attendance") || "");
    const guestComments = String(data.get("notes") || "").trim();

    if (attendance.startsWith("Sí")) {
      try {
        window.sessionStorage.setItem(
          rsvpSessionKey,
          JSON.stringify({ name, email, attendance: "Sí, asistiré", guestComments }),
        );
        window.location.href = "menu.html#eleccion-menu";
      } catch {
        note.textContent = "No se pudo continuar al formulario del menú. Vuelve a intentarlo.";
      }
      return;
    }

    try {
      window.sessionStorage.removeItem(rsvpSessionKey);
    } catch {
      // A confirmation for a guest who cannot attend does not depend on browser storage.
    }

    submitButton.disabled = true;
    if (submitLabel) submitLabel.textContent = "Enviando…";
    note.textContent = "Enviando la confirmación a Silvia y una copia a tu correo…";
    let partialDelivery = false;

    try {
      await sendWeddingEmails({
        guest_name: name,
        user_email: email,
        attendance,
        guest_comments: guestComments || "Sin comentarios adicionales.",
        first_course: "No aplica",
        child_menu: "No aplica",
        child_menu_count: "No aplica",
        dietary_notes: "No aplica",
        has_menu_details: false,
        has_child_menu_count: false,
        has_dietary_notes: false,
        has_guest_comments: Boolean(guestComments),
      });
      note.textContent = "¡Gracias! Tu confirmación se ha enviado a Silvia y una copia a tu correo.";
      form.reset();
    } catch (error) {
      partialDelivery = Boolean(error.notificationSent);
      note.textContent = partialDelivery
        ? "Silvia ha recibido tu confirmación, pero no pudimos enviar la copia a tu correo."
        : "No se pudo enviar el correo. Comprueba tu conexión e inténtalo de nuevo.";
    } finally {
      if (partialDelivery) {
        submitButton.disabled = true;
      } else {
        updateSubmitLabel();
      }
    }
  });
}

function setupMenuFeedbackForm() {
  const form = document.getElementById("menu-feedback-form");
  const note = document.getElementById("menu-feedback-note");
  if (!form || !note) return;

  const storedRsvp = readRsvpSession();
  const nameInput = form.querySelector('[name="name"]');
  const emailInput = form.querySelector('[name="email"]');
  if (storedRsvp?.name && nameInput) nameInput.value = storedRsvp.name;
  if (storedRsvp?.email && emailInput) emailInput.value = storedRsvp.email;

  const childMenuOptions = [...form.querySelectorAll('input[name="childMenu"]')];
  const childQuantity = document.getElementById("child-menu-quantity");
  const childCount = document.getElementById("child-menu-count");

  function updateChildMenuQuantity() {
    if (!childQuantity || !childCount) return;
    const wantsChildMenu = childMenuOptions.some((option) => option.checked && option.value === "Sí");
    childQuantity.hidden = !wantsChildMenu;
    childCount.disabled = !wantsChildMenu;
    childCount.required = wantsChildMenu;
    if (!wantsChildMenu) childCount.value = "1";
  }

  childMenuOptions.forEach((option) => option.addEventListener("change", updateChildMenuQuantity));
  updateChildMenuQuantity();

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const firstCourse = String(data.get("firstCourse") || "");
    const dietaryNotes = String(data.get("dietaryNotes") || "").trim();
    const childMenu = String(data.get("childMenu") || "No");
    const childCountValue = Number(data.get("childMenuCount") || 0);
    const rsvp = readRsvpSession();
    const guestComments = rsvp?.guestComments || "";
    const submitButton = document.getElementById("menu-submit-button");
    if (submitButton) submitButton.disabled = true;
    note.textContent = "Enviando tu respuesta a Silvia y una copia a tu correo…";
    let partialDelivery = false;

    try {
      await sendWeddingEmails({
        guest_name: name,
        user_email: email,
        attendance: rsvp?.attendance || "Sí, asistiré",
        guest_comments: guestComments || "Sin comentarios adicionales.",
        first_course: firstCourse,
        child_menu: childMenu,
        child_menu_count: childMenu === "Sí" ? String(childCountValue) : "No aplica",
        dietary_notes: dietaryNotes || "No indicadas.",
        has_menu_details: true,
        has_child_menu_count: childMenu === "Sí",
        has_dietary_notes: Boolean(dietaryNotes),
        has_guest_comments: Boolean(guestComments.trim()),
      });
      try {
        window.sessionStorage.removeItem(rsvpSessionKey);
      } catch {
        // Clearing the temporary RSVP state is best-effort only.
      }
      note.textContent = "¡Gracias! Hemos enviado toda tu respuesta a Silvia y una copia a tu correo.";
    } catch (error) {
      partialDelivery = Boolean(error.notificationSent);
      note.textContent = partialDelivery
        ? "Silvia ha recibido tu respuesta, pero no pudimos enviar la copia a tu correo."
        : "No se pudo enviar el correo. Comprueba tu conexión e inténtalo de nuevo.";
      if (submitButton && !partialDelivery) submitButton.disabled = false;
    }
  });
}

function setupExclusiveMenuAccordions() {
  const accordions = document.querySelectorAll(".menu-accordion");
  if (!accordions.length) return;

  accordions.forEach((accordion) => {
    const summary = accordion.querySelector(":scope > summary");
    if (!summary) return;

    summary.addEventListener("click", () => {
      if (accordion.open) return;
      accordions.forEach((other) => {
        if (other !== accordion) other.open = false;
      });
    });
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

function setupVenuePlanInteractions() {
  const controls = [...document.querySelectorAll("[data-plan-space]")];
  const descriptions = [...document.querySelectorAll(".venue-plan-description")];
  if (!controls.length || !descriptions.length) return;

  let selectedSpace = null;

  function selectSpace(space) {
    selectedSpace = selectedSpace === space ? null : space;

    controls.forEach((control) => {
      const isSelected = control.dataset.planSpace === selectedSpace;
      control.classList.toggle("is-active", isSelected);
      control.setAttribute("aria-pressed", String(isSelected));
      if (control.hasAttribute("aria-expanded")) {
        control.setAttribute("aria-expanded", String(isSelected));
      }
    });

    descriptions.forEach((description) => {
      description.hidden = description.id !== `plan-description-${selectedSpace}`;
    });
  }

  controls.forEach((control) => {
    control.addEventListener("click", () => selectSpace(control.dataset.planSpace));
  });
}

startCountdown();
setupNavigation();
setupRsvpForm();
setupMenuFeedbackForm();
setupExclusiveMenuAccordions();
setupRevealAnimations();
setupFloatingBackToTop();
setupVenuePlanInteractions();
