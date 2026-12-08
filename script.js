const weddingDate = new Date("2027-11-13T13:00:00+01:00");

function startCountdown() {
  const values = {
    days: document.querySelector('[data-count="days"]'),
    hours: document.querySelector('[data-count="hours"]'),
    minutes: document.querySelector('[data-count="minutes"]'),
    seconds: document.querySelector('[data-count="seconds"]'),
  };
  const note = document.getElementById("countdown-note");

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

function setupQrGenerator() {
  const form = document.getElementById("qr-form");
  const input = document.getElementById("qr-url");
  const output = document.getElementById("qr-output");
  const download = document.getElementById("qr-download");
  const message = document.getElementById("qr-message");
  if (!form || !input || !output || !download || !message) return;

  let generated = false;

  function createQr(value) {
    let url;
    try {
      url = new URL(value);
    } catch {
      message.textContent = "Escribe una dirección web completa, por ejemplo https://tu-dominio.com.";
      input.focus();
      return;
    }

    if (!['http:', 'https:'].includes(url.protocol)) {
      message.textContent = "El enlace debe empezar por http:// o https://.";
      input.focus();
      return;
    }

    if (typeof window.QRCode !== "function") {
      message.textContent = "No se ha podido cargar la librería de QR. Comprueba tu conexión y vuelve a intentarlo.";
      return;
    }

    output.replaceChildren();
    new window.QRCode(output, {
      text: url.href,
      width: 220,
      height: 220,
      colorDark: "#123d47",
      colorLight: "#ffffff",
      correctLevel: window.QRCode.CorrectLevel.H,
    });
    message.textContent = "¡Listo! Escanea el código para abrir la invitación.";
    download.disabled = false;
    generated = true;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    createQr(input.value.trim());
  });

  download.addEventListener("click", () => {
    if (!generated) return;
    const canvas = output.querySelector("canvas");
    const image = output.querySelector("img");
    const dataUrl = canvas?.toDataURL("image/png") || image?.src;
    if (!dataUrl) {
      message.textContent = "No se ha podido preparar la imagen. Prueba a crear el código de nuevo.";
      return;
    }

    const link = document.createElement("a");
    link.href = dataUrl;
    link.download = "invitacion-david-y-silvia-qr.png";
    link.click();
  });

  if (/^https?:$/.test(window.location.protocol)) {
    input.value = window.location.href.split(/[?#]/, 1)[0];
    createQr(input.value);
  }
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

startCountdown();
setupNavigation();
setupRsvpForm();
setupQrGenerator();
setupRevealAnimations();
