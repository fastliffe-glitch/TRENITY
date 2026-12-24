 export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/health") {
      return Response.json({
        application: "TRENITY",
        status: "online",
        provider_configured: Boolean(env.PROVIDER_API_KEY),
        authentication_configured: Boolean(env.APP_TOKEN)
      });
    }

    if (url.pathname === "/chat") {
      return Response.json({
        error: "AI_NOT_CONFIGURED"
      }, {
        status: 503
      });
    }

    return env.ASSETS.fetch(request);
  }
};
