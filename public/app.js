(() => {
  "use strict";

  const LS = "trinity.cfg";
  let cfg = { url: "", token: "", stream: true };
  try { Object.assign(cfg, JSON.parse(localStorage.getItem(LS) || "{}")); } catch {}
  const saveCfg = () => localStorage.setItem(LS, JSON.stringify(cfg));

  const css = `
  #app{font:15px/1.5 system-ui,sans-serif;max-width:820px;margin:0 auto;padding:12px;display:flex;flex-direction:column;height:100dvh;box-sizing:border-box}
  #log{flex:1;overflow-y:auto;display:flex;flex-direction:column;gap:10px;padding:8px 0}
  .m{max-width:88%;padding:9px 12px;border-radius:12px;white-space:pre-wrap;word-break:break-word}
  .u{align-self:flex-end;background:#1f6feb;color:#fff}
  .a{align-self:flex-start;background:#22262b;color:#e6e6e6}
  .e{align-self:stretch;background:#3a1d1d;border:1px solid #7a2b2b;color:#ffb4b4;font:12px/1.4 ui-monospace,monospace;white-space:pre-wrap}
  .row{display:flex;gap:8px;align-items:flex-end}
  #in{flex:1;resize:none;min-height:46px;max-height:140px;padding:10px;border-radius:10px;border:1px solid #333;background:#111;color:#eee;font:inherit}
  button{padding:10px 14px;border-radius:10px;border:0;background:#2ea043;color:#fff;font-weight:600;cursor:pointer}
  button:disabled{opacity:.5;cursor:default}
  #bar{display:flex;gap:8px;align-items:center;font-size:12px;color:#888;flex-wrap:wrap;padding-bottom:6px}
  #pill{padding:2px 8px;border-radius:999px;background:#333;color:#aaa}
  #pill.on{background:#12351d;color:#4ade80}
  #pill.off{background:#3a1d1d;color:#ff8080}
  #set{display:none;flex-direction:column;gap:6px;padding:8px 0}
  #set.open{display:flex}
  #set input{width:100%;padding:8px;border-radius:8px;border:1px solid #333;background:#111;color:#eee;font:12px ui-monospace,monospace;box-sizing:border-box}
  #set label{font-size:11px;color:#888}
  `;
  const style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);

  const host = document.createElement("div");
  host.id = "app";
  host.innerHTML = `
    <div id="bar">
      <span id="pill">hors ligne</span>
      <button id="chk" type="button">Tester</button>
      <button id="cfgbtn" type="button">Réglages</button>
      <span id="info"></span>
    </div>
    <div id="set">
      <label>URL du Worker</label>
      <input id="curl" placeholder="https://ton-worker.workers.dev" />
      <label>APP_TOKEN</label>
      <input id="ctok" type="password" placeholder="ton token" />
      <label><input id="cstream" type="checkbox" style="width:auto" /> streaming</label>
      <button id="csave" type="button">Enregistrer</button>
    </div>
    <div id="log"></div>
    <div class="row">
      <textarea id="in" placeholder="Écris ton message…"></textarea>
      <button id="send" type="button">TRANSMETTRE</button>
    </div>`;
  document.body.appendChild(host);

  const $ = (id) => document.getElementById(id);
  const log = $("log"), input = $("in"), sendBtn = $("send"), pill = $("pill"), info = $("info");

  $("curl").value = cfg.url;
  $("ctok").value = cfg.token;
  $("cstream").checked = cfg.stream;

  $("cfgbtn").onclick = () => $("set").classList.toggle("open");
  $("csave").onclick = () => {
    cfg.url = $("curl").value.trim().replace(/\/+$/, "");
    cfg.token = $("ctok").value.trim();
    cfg.stream = $("cstream").checked;
    saveCfg();
    $("set").classList.remove("open");
    verifier();
  };

  const history = [];
  const base = () => (cfg.url || location.origin).replace(/\/+$/, "");

  function bubble(role, text) {
    const d = document.createElement("div");
    d.className = "m " + role;
    d.textContent = text;
    log.appendChild(d);
    log.scrollTop = log.scrollHeight;
    return d;
  }

  function erreur(e) {
    const d = document.createElement("div");
    d.className = "m e";
    const lignes = ["ERREUR " + (e.code || "INCONNUE")];
    if (e.status) lignes.push("HTTP " + e.status);
    if (e.detail) lignes.push("", e.detail);
    d.textContent = lignes.join("\n");
    log.appendChild(d);
    log.scrollTop = log.scrollHeight;
  }

  async function appel(payload, onDelta) {
    const res = await fetch(base() + "/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: "Bearer " + cfg.token },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      let d = {};
      try { d = await res.json(); } catch {}
      throw { status: res.status, code: d.error || "HTTP_" + res.status, detail: d.detail || "" };
    }

    if (!payload.stream) {
      const d = await res.json();
      onDelta(d.content || "");
      return;
    }

    const reader = res.body.getReader();
    const dec = new TextDecoder();
    let buf = "";
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      buf += dec.decode(value, { stream: true });
      let i;
      while ((i = buf.indexOf("\n\n")) >= 0) {
        const bloc = buf.slice(0, i);
        buf = buf.slice(i + 2);
        for (const ligne of bloc.split("\n")) {
          if (!ligne.startsWith("data:")) continue;
          const brut = ligne.slice(5).trim();
          if (!brut || brut === "[DONE]") continue;
          let j;
          try { j = JSON.parse(brut); } catch { continue; }
          if (j.error) throw { status: 502, code: "PROVIDER", detail: j.error.message || JSON.stringify(j.error) };
          const t = j.choices && j.choices[0] && j.choices[0].delta && j.choices[0].delta.content;
          if (t) onDelta(t);
        }
      }
    }
  }

  async function envoyer() {
    const texte = input.value.trim();
    if (!texte) return;
    if (!cfg.url || !cfg.token) {
      $("set").classList.add("open");
      erreur({ code: "CONFIG_MANQUANTE", detail: "Renseigne l'URL du Worker et le token dans Réglages." });
      return;
    }

    input.value = "";
    sendBtn.disabled = true;
    bubble("u", texte);
    const cible = bubble("a", "");

    const messages = [...history, { role: "user", content: texte }];
    let complet = "";

    try {
      await appel({ messages, stream: cfg.stream }, (t) => {
        complet += t;
        cible.textContent = complet;
        log.scrollTop = log.scrollHeight;
      });
      if (!complet) cible.textContent = "(réponse vide)";
      history.push({ role: "user", content: texte }, { role: "assistant", content: complet });
      if (history.length > 20) history.splice(0, history.length - 20);
    } catch (e) {
      cible.remove();
      erreur(e);
    } finally {
      sendBtn.disabled = false;
      input.focus();
    }
  }

  async function verifier() {
    info.textContent = "";
    if (!cfg.url) {
      pill.className = "off";
      pill.textContent = "non configuré";
      return;
    }
    try {
      const res = await fetch(base() + "/health");
      const d = await res.json();
      const pret = d.ai && d.auth;
      pill.className = pret ? "on" : "off";
      pill.textContent = pret ? "prêt" : d.ai ? "auth manquante" : "clé fournisseur absente";
      if (pret && cfg.token) {
        const r2 = await fetch(base() + "/models", { headers: { Authorization: "Bearer " + cfg.token } });
        if (r2.ok) {
          const m = await r2.json();
          info.textContent = "modèles : " + (m.models || []).join(", ");
        }
      }
    } catch {
      pill.className = "off";
      pill.textContent = "injoignable";
    }
  }

  sendBtn.onclick = envoyer;
  $("chk").onclick = verifier;
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); envoyer(); }
  });

  document.addEventListener("DOMContentLoaded", verifier);
  if (document.readyState !== "loading") verifier();
})();
