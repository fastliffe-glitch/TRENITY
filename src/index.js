const FREE_MODEL = "qwen/qwen3-235b-a22b-2507:free";
const PROVIDER_URL = "https://openrouter.ai/api/v1/chat/completions";

function json(body, status = 200, headers = {}) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store", ...headers } });
}

async function tokenMatches(header, secret) {
  if (!header.startsWith("Bearer ") || header.length > 2048) return false;
  const encoder = new TextEncoder();
  const [presented, expected] = await Promise.all([
    crypto.subtle.digest("SHA-256", encoder.encode(header.slice(7))),
    crypto.subtle.digest("SHA-256", encoder.encode(secret))
  ]);
  let diff = 0;
  const a = new Uint8Array(presented);
  const b = new Uint8Array(expected);
  for (let i = 0; i < a.length; i++) diff |= a[i] ^ b[i];
  return diff === 0;
}

// A fixed connectivity test, never a proxy for user instructions or tools.
async function checkAI(request, env, url) {
  if (request.method !== "POST") return json({ error: "METHOD_NOT_ALLOWED" }, 405, { Allow: "POST" });
  if (request.headers.has("Origin") && request.headers.get("Origin") !== url.origin) {
    return json({ error: "ORIGIN_NOT_ALLOWED" }, 403);
  }
  if (!env.APP_TOKEN) return json({ error: "AUTH_NOT_CONFIGURED" }, 503);
  if (!(await tokenMatches(request.headers.get("Authorization") || "", env.APP_TOKEN))) {
    return json({ error: "UNAUTHORIZED" }, 401);
  }
  if (request.body !== null || url.search) return json({ error: "TEST_ACCEPTS_NO_INPUT" }, 400);
  if (!env.PROVIDER_API_KEY) return json({ error: "PROVIDER_NOT_CONFIGURED" }, 503);
  if (env.MODEL !== FREE_MODEL || env.PROVIDER_BASE !== "https://openrouter.ai/api/v1") {
    return json({ error: "FREE_MODEL_NOT_CONFIGURED" }, 503);
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), Math.min(60000, Math.max(1000, Number(env.TIMEOUT_MS) || 45000)));
  try {
    const upstream = await fetch(PROVIDER_URL, {
      method: "POST",
      redirect: "error",
      signal: controller.signal,
      headers: {
        "Authorization": "Bearer " + env.PROVIDER_API_KEY,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: FREE_MODEL,
        messages: [{ role: "user", content: "Réponds uniquement par le texte TRENITY_OK." }],
        max_tokens: 32,
        stream: false,
        provider: { allow_fallbacks: false, max_price: { prompt: 0, completion: 0, request: 0 } }
      })
    });
    if (upstream.status === 401 || upstream.status === 403) return json({ error: "PROVIDER_AUTH_REJECTED" }, 502);
    if (upstream.status === 402) return json({ error: "BILLING_BLOCKED" }, 503);
    if (upstream.status === 429) return json({ error: "PROVIDER_RATE_LIMIT" }, 429);
    if (upstream.status === 404) return json({ error: "MODEL_UNAVAILABLE" }, 503);
    if (!upstream.ok) return json({ error: "PROVIDER_UNAVAILABLE" }, 502);
    const data = await upstream.json();
    const reply = data?.choices?.[0]?.message?.content;
    if (typeof reply !== "string" || reply.trim() !== "TRENITY_OK") {
      return json({ error: "UNEXPECTED_AI_RESPONSE" }, 502);
    }
    return json({ status: "connected", model: FREE_MODEL, reply: reply.trim(), scope: "connectivity_test_only" });
  } catch {
    return json({ error: controller.signal.aborted ? "PROVIDER_TIMEOUT" : "PROVIDER_UNAVAILABLE" }, 502);
  } finally {
    clearTimeout(timeout);
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/health") {
      return json({
        application: "TRENITY",
        status: "online",
        provider_configured: Boolean(env.PROVIDER_API_KEY),
        authentication_configured: Boolean(env.APP_TOKEN),
        model_configured: env.MODEL === FREE_MODEL,
        ai_mode: "connectivity_test_only"
      });
    }
    if (url.pathname === "/ai-check") return checkAI(request, env, url);
    if (url.pathname === "/chat") return json({ error: "CHAT_NOT_AVAILABLE" }, 503);
    return env.ASSETS.fetch(request);
  }
};
