export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    return Response.json({ echo: url.searchParams.get("msg") ?? "" });
  },
};
