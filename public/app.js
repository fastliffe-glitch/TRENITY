import { CONFIG } from "./config.js";

const prompt = document.querySelector("#prompt");
const status = document.querySelector("#status");
const copy = document.querySelector("#copy");
const clear = document.querySelector("#clear");
const check = document.querySelector("#check");
const testForm = document.querySelector("#ai-test");
const tokenInput = document.querySelector("#app-token");
const aiStatus = document.querySelector("#ai-status");
const aiButton = document.querySelector("#test-ai");

const errors = Object.freeze({
  AUTH_NOT_CONFIGURED: "Le jeton TRENITY n’est pas configuré sur le serveur.",
  UNAUTHORIZED: "Jeton TRENITY incorrect.",
  PROVIDER_NOT_CONFIGURED: "Clé OpenRouter absente du serveur.",
  FREE_MODEL_NOT_CONFIGURED: "Modèle gratuit non configuré.",
  PROVIDER_AUTH_REJECTED: "OpenRouter a refusé la clé du serveur.",
  BILLING_BLOCKED: "Appel bloqué par le fournisseur. Aucun modèle payant ne sera choisi.",
  PROVIDER_RATE_LIMIT: "Quota OpenRouter atteint. Réessayez plus tard.",
  MODEL_UNAVAILABLE: "Modèle gratuit indisponible.",
  PROVIDER_TIMEOUT: "Délai de réponse dépassé.",
  UNEXPECTED_AI_RESPONSE: "Réponse inattendue du modèle.",
  PROVIDER_UNAVAILABLE: "Fournisseur temporairement indisponible."
});

async function verifier() {
  check.disabled = true;
  status.textContent = "Vérification du serveur…";
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), CONFIG.healthTimeout);
  try {
    const response = await fetch(CONFIG.healthEndpoint, { cache: "no-store", signal: controller.signal });
    if (!response.ok) throw new Error("HTTP " + response.status);
    const data = await response.json();
    if (data.application !== CONFIG.application || data.status !== "online") throw new Error("État inattendu");
    status.textContent = data.provider_configured && data.authentication_configured && data.model_configured
      ? "Serveur joignable · configuration IA détectée"
      : "Serveur joignable · configuration IA incomplète";
  } catch {
    status.textContent = "Serveur non joignable · brouillon disponible";
  } finally {
    clearTimeout(timeout);
    check.disabled = false;
  }
}

testForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (aiButton.disabled || !tokenInput.value) return;
  const token = tokenInput.value;
  tokenInput.value = "";
  aiButton.disabled = true;
  aiStatus.textContent = "Test de connexion Qwen en cours…";
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), CONFIG.aiTimeout);
  try {
    const response = await fetch(CONFIG.aiCheckEndpoint, {
      method: "POST",
      headers: { "Authorization": "Bearer " + token },
      cache: "no-store",
      signal: controller.signal
    });
    const data = await response.json();
    if (response.ok && data.status === "connected" && data.reply === "TRENITY_OK" && data.scope === "connectivity_test_only") {
      aiStatus.textContent = "Connexion Qwen confirmée · réponse réelle : " + data.reply;
    } else {
      aiStatus.textContent = Object.hasOwn(errors, data.error) ? errors[data.error] : "Test non confirmé.";
    }
  } catch {
    aiStatus.textContent = "Test non confirmé : le serveur n’a pas répondu.";
  } finally {
    clearTimeout(timeout);
    aiButton.disabled = false;
  }
});

copy.addEventListener("click", async () => {
  if (!prompt.value.trim()) return;
  try {
    await navigator.clipboard.writeText(prompt.value);
    status.textContent = "Brouillon copié";
  } catch {
    prompt.focus();
    prompt.select();
    status.textContent = "Sélectionnez Copier dans le menu de Safari.";
  }
});
clear.addEventListener("click", () => { prompt.value = ""; prompt.focus(); });
check.addEventListener("click", verifier);
verifier();
