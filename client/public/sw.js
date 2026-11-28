// Service worker de Eureka (specs/032): solo recibe los avisos para la familia (Web Push) y abre la app
// al tocarlos. No guarda nada en caché ni intercepta pedidos: la app funciona igual que sin él.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => event.waitUntil(self.clients.claim()));

self.addEventListener("push", (event) => {
  let data = { title: "Eureka", body: "", url: "/", tag: "eureka" };
  try {
    data = { ...data, ...event.data.json() };
  } catch {
    // Sin datos legibles: se muestra un aviso genérico.
  }
  event.waitUntil(
    self.registration.showNotification(data.title, {
      body: data.body,
      tag: data.tag,
      icon: "/brand/eureka-icon-192.png",
      badge: "/brand/eureka-icon-192.png",
      data: { url: data.url },
    }),
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const url = new URL(event.notification.data?.url ?? "/", self.location.origin).href;
  event.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((wins) => {
      const open = wins.find((w) => w.url.startsWith(self.location.origin));
      return open ? open.focus() : self.clients.openWindow(url);
    }),
  );
});
