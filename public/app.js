"use strict";

const prompt = document.querySelector("#prompt");
const status = document.querySelector("#status");
const copy = document.querySelector("#copy");
const clear = document.querySelector("#clear");
const check = document.querySelector("#check");

async function verifier() {
  check.disabled = true;
  status.textContent = "Vérification du serveur…";
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10000);
  try {
    const response = await fetch("/health", { cache: "no-store", signal: controller.signal });
    if (!response.ok) throw new Error("HTTP " + response.status);
    const data = await response.json();
    if (data.application !== "TRENITY" || data.status !== "online") throw new Error("État inattendu");
    status.textContent = "Serveur joignable · assistant IA indisponible";
  } catch {
    status.textContent = "Serveur non joignable · brouillon disponible";
  } finally {
    clearTimeout(timeout);
    check.disabled = false;
  }
}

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
