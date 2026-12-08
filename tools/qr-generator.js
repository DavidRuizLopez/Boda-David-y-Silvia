const form = document.getElementById("qr-form");
const input = document.getElementById("qr-url");
const output = document.getElementById("qr-output");
const download = document.getElementById("qr-download");
const message = document.getElementById("qr-message");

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

  if (!["http:", "https:"].includes(url.protocol)) {
    message.textContent = "El enlace debe empezar por http:// o https://.";
    input.focus();
    return;
  }

  if (typeof window.QRCode !== "function") {
    message.textContent = "No se ha podido cargar QRCode.js. Comprueba tu conexión y vuelve a intentarlo.";
    return;
  }

  output.replaceChildren();
  new window.QRCode(output, {
    text: url.href,
    width: 240,
    height: 240,
    colorDark: "#123d47",
    colorLight: "#ffffff",
    correctLevel: window.QRCode.CorrectLevel.H,
  });
  message.textContent = "QR listo. Escanéalo para comprobar que abre el enlace correcto.";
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
    message.textContent = "No se pudo preparar la imagen. Vuelve a crear el código QR.";
    return;
  }

  const link = document.createElement("a");
  link.href = dataUrl;
  link.download = "invitacion-david-y-silvia-qr.png";
  link.click();
});

createQr(input.value.trim());
