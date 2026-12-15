/* Service worker mínimo: hace que el celular reconozca la tienda y el panel como apps instalables.
   No guarda nada en caché: todo se carga siempre de internet, así cada cambio que publicás se ve al instante.
   Sin conexión muestra un aviso en lugar de una página de error. */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(fetch(e.request).catch(function () {
    return new Response('<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
      '<body style="font-family:Arial,sans-serif;background:#FFF1D6;color:#4E271D;display:grid;place-items:center;height:100vh;margin:0;text-align:center">' +
      '<div><h2 style="color:#C41E24">Sin conexión</h2><p>Conectate a internet y volvé a abrir Facuoco.</p></div>',
      { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
  }));
});
