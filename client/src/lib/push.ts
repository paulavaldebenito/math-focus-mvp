// Avisos en el celular con Web Push (specs/032). Android (Chrome) los recibe desde el navegador; en
// iPhone (iOS 16.4+) solo si Eureka se agregó a la pantalla de inicio.

/** El navegador puede recibir avisos (service worker + Push + Notification). */
export function pushSupported(): boolean {
  return typeof window !== "undefined" && "serviceWorker" in navigator && "PushManager" in window && "Notification" in window;
}

/** iPhone o iPad en el navegador (no instalado): ahí los avisos solo funcionan desde la pantalla de inicio. */
export function iosNeedsInstall(): boolean {
  if (typeof window === "undefined") return false;
  const ios = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const standalone = window.matchMedia?.("(display-mode: standalone)").matches || (navigator as Navigator & { standalone?: boolean }).standalone === true;
  return ios && !standalone;
}

/** Registra el service worker (al cargar la app). No hace nada si el navegador no lo soporta. */
export function registerServiceWorker(): void {
  if (typeof window === "undefined" || !("serviceWorker" in navigator)) return;
  navigator.serviceWorker.register("/sw.js").catch(() => {
    // Sin service worker la app funciona igual; solo no llegan avisos al celular.
  });
}

function base64UrlToUint8Array(base64Url: string): Uint8Array<ArrayBuffer> {
  const padded = (base64Url + "=".repeat((4 - (base64Url.length % 4)) % 4)).replace(/-/g, "+").replace(/_/g, "/");
  const raw = atob(padded);
  const out = new Uint8Array(new ArrayBuffer(raw.length));
  for (let i = 0; i < raw.length; i++) out[i] = raw.charCodeAt(i);
  return out;
}

export type PushResult = "ok" | "denied" | "unsupported";

/** Pide permiso (debe llamarse desde un toque) y suscribe este celular. */
export async function subscribeThisDevice(publicKey: string): Promise<{ result: PushResult; subscription?: PushSubscriptionJSON }> {
  if (!pushSupported()) return { result: "unsupported" };
  const permission = await Notification.requestPermission();
  if (permission !== "granted") return { result: "denied" };
  const reg = await navigator.serviceWorker.ready;
  const sub =
    (await reg.pushManager.getSubscription()) ??
    (await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: base64UrlToUint8Array(publicKey) }));
  return { result: "ok", subscription: sub.toJSON() };
}

/** Suscripción de este celular, si existe. */
export async function currentSubscription(): Promise<PushSubscription | null> {
  if (!pushSupported()) return null;
  const reg = await navigator.serviceWorker.getRegistration();
  return (await reg?.pushManager.getSubscription()) ?? null;
}
