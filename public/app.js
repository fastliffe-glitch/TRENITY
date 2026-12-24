import { CONFIG } from "./config.js";

const chat = document.querySelector("#chat");
const prompt = document.querySelector("#prompt");
const token = document.querySelector("#token");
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
  try {
    const response = await fetch(CONFIG.healthEndpoint);
    const data = await response.json();

    status.textContent = data.status === "online"
      ? "SERVEUR CONNECTE"
      : "SERVEUR INDISPONIBLE";
  } catch {
    status.textContent = "CONNEXION EN ATTENTE";
  }
}

send.addEventListener("click", async () => {
  const text = prompt.value.trim();

  if (!text) return;

  if (text.length > CONFIG.maxPromptLength) {
    status.textContent = "PROMPT TROP LONG";
    return;
  }

  message("user", text);
  prompt.value = "";

  message(
    "assistant",
    "Interface operationnelle. Connexion IA en attente de configuration."
  );
});

clear.addEventListener("click", () => {
  chat.replaceChildren();
  status.textContent = "MEMOIRE REINITIALISEE";
});

verifier();