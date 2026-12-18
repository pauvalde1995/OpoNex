// opovers.com és l'adreça oficial: www.opovers.com i opovers.app hi redirigeixen (301),
// conservant la ruta. La resta la serveixen els fitxers estàtics.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname !== 'opovers.com') {
      return Response.redirect('https://opovers.com' + url.pathname + url.search, 301);
    }
    return env.ASSETS.fetch(request);
  },
};
