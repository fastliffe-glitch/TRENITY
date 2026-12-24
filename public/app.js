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


const byId = id => document.getElementById(id);
const token = byId("app-token"), draft = byId("prompt"), status = byId("status");
const log = byId("chat"), send = byId("send"), clear = byId("clear");
let history = [];
function line(label, text, role) {
  const box = document.createElement("div");
  box.className = "message " + role;
  box.textContent = label + "\n" + text;
  log.appendChild(box);
  return box;
}
clear.onclick = () => {
  history = [];
  log.replaceChildren();
  draft.value = token.value = status.textContent = "";
};
byId("ask").onsubmit = async event => {
  event.preventDefault();
  if (send.disabled || !draft.value.trim()) return;
  if (!token.value.trim() || token.value.trim().startsWith("sk-")) {
    status.textContent = "Utilise uniquement le jeton TRENITY.";
    token.focus();
    return;
  }
  const input = draft.value.trim();
  const context = [...history.slice(-10), input];
  while (context.join("").length > 60000) context.splice(0,2);
  send.disabled = clear.disabled = draft.disabled = true;
  status.textContent = "Réponse en cours…";
  const controller = new AbortController();
  const timeout = setTimeout(()=>controller.abort(),65000);
  try {
    const response = await fetch("/chat", {
      method:"POST", cache:"no-store", redirect:"error", signal:controller.signal,
      headers:{"Content-Type":"application/json",Authorization:"Bearer " + token.value.trim()},
      body:JSON.stringify(context)
    });
    const data = await response.json();
    if (!response.ok || !data.reply) {
      status.textContent = Object.hasOwn(errors,data.error) ? errors[data.error] : "Envoi impossible. Ton message est conservé.";
      return;
    }
    history = [...context,data.reply];
    line("Toi", input, "user");
    const reply = line("TRENITY", data.reply, "assistant");
    draft.value = "";
    status.textContent = data.model;
    reply.scrollIntoView({block:"start"});
  } catch {
    status.textContent = "Connexion interrompue. Réessaie.";
  } finally {
    clearTimeout(timeout);
    send.disabled = clear.disabled = draft.disabled = false;
  }
};
