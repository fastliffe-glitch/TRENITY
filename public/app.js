"use strict";

const chat = document.querySelector("#chat");
const prompt = document.querySelector("#prompt");
const status = document.querySelector("#status");
const send = document.querySelector("#send");
const clear = document.querySelector("#clear");

function message(role, content) {
  const el = document.createElement("div");
  el.className = `message ${role}`;
  el.textContent = content;
  chat.appendChild(el);
  el.scrollIntoView({ behavior: "smooth" });
}

async function verifier() {
  status.textContent = "VERIFICATION DU SERVEUR";

  try {
    const response = await fetch("/health", {
      cache: "no-store"
    });

    if (!response.ok) {
      throw new Error("HTTP " + response.status);
    }

    const data = await response.json();

    status.textContent = data.status === "online"
      ? "SERVEUR CONNECTE"
      : "SERVEUR INDISPONIBLE";

  } catch {
    status.textContent = "ERREUR DE CONNEXION";
  }
}

send.addEventListener("click", () => {
  const text = prompt.value.trim();

  if (!text) return;

  message("user", text);
  prompt.value = "";

  message(
    "assistant",
    "Interface opérationnelle. Mode diagnostic."
  );
});

clear.addEventListener("click", () => {
  chat.replaceChildren();
  verifier();
});

verifier();
