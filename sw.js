importScripts('db.js');
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

// Prueba B: el aviso viene de un servidor (enviar.js en tu PC).
self.addEventListener('push', e => e.waitUntil((async () => {
  const d = e.data ? e.data.json() : {};
  const ahora = Date.now();
  await self.registration.showNotification('Hora de tu medicamento', {
    body: 'Prueba B: enviado por el servidor', icon: 'icono-192.png',
    vibrate: [400, 200, 400], requireInteraction: true, tag: String(d.id || ahora)
  });
  await guardar({ id: d.id || ahora, tipo: 'B', caso: d.caso || 'sin indicar', prevista: d.prevista || ahora, llego: ahora });
  for (const c of await self.clients.matchAll()) c.postMessage('cambio');
})()));

self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil((async () => {
    const [c] = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    return c ? c.focus() : self.clients.openWindow('./');
  })());
});
