self.addEventListener('push', (event) => {
  if (!event.data) return;

  let payload;
  try {
    payload = event.data.json();
  } catch {
    payload = { notification: { title: 'CNL Shop', body: event.data.text() } };
  }

  const title = payload.notification?.title || payload.data?.title || 'CNL Shop';
  const options = {
    body: payload.notification?.body || payload.data?.body || 'Nuovo aggiornamento sul tuo ordine.',
    icon: '/cnl_shop.png',
    badge: '/cnl_shop.png',
    data: { url: payload.data?.url || '/' }
  };

  event.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const targetUrl = event.notification?.data?.url || '/';
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if ('focus' in client) return client.focus();
      }
      return self.clients.openWindow(targetUrl);
    })
  );
});
