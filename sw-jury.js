/* Jury-Benachrichtigung: Web Push ohne Nutzlast. Alle Pfade relativ zum Scope (läuft auch unter einem Unterpfad). */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));

self.addEventListener('push', (e) => {
  e.waitUntil(self.registration.showNotification('Deine Bewertungen sind da', {
    body: 'Tippe, um das Ergebnis zu sehen.', tag: 'mhd-jury', icon: './favicon.svg',
  }));
});

self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const scope = self.registration.scope;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
    const open = list.find((c) => c.url.startsWith(scope));
    if (!open) return self.clients.openWindow(scope + '?jury=1');
    open.postMessage({ type: 'mhd-jury' });
    return open.focus();
  }));
});
