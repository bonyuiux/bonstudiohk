// Bon Studio on Cloudflare Workers. The site itself is static files (./out); this only
// sends www.bonstudiohk.com to bonstudiohk.com, then hands every request to the files.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname === "www.bonstudiohk.com") {
      url.hostname = "bonstudiohk.com";
      return Response.redirect(url.toString(), 301);
    }
    return env.ASSETS.fetch(request);
  },
};
