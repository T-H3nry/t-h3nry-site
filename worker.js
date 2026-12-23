export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Only redirect the root domain to www
    if (url.hostname === 't-h3nry.com') {
      return Response.redirect('https://www.t-h3nry.com' + url.pathname + url.search, 301);
    }

    // For www.t-h3nry.com (and everything else), serve static assets
    return env.ASSETS.fetch(request);
  }
};
