export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/chat") {
      return Response.json({
        error: "AI_NOT_CONFIGURED"
      }, {
        status: 503
      });
    }

    if (url.pathname === "/health") {
      return Response.json({
        application: "TRENITY",
        status: "online"
      });
    }

    return env.ASSETS.fetch(request);
  }
};