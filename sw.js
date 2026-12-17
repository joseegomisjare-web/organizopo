// Guarda la aplicación en el dispositivo para que abra sin conexión. La compilación rellena la versión y la lista.
// Solo toca archivos de la propia app: los datos están en IndexedDB y la nube va siempre por la red.
const VERSION = '6db7abd0c2f4'
const ARCHIVOS = ["./assets/index-Bx7xSOPh.css","./assets/index-DJ5v3vih.js","./assets/inter-latin-ext-opsz-normal-DpK-iCPk.woff2","./assets/inter-latin-opsz-normal-BwkfbSeq.woff2","./assets/supabase-CvmPmAbJ.js","./icono-180.png","./icono-192.png","./icono-512-recortable.png","./icono-512.png","./icono.svg","./index.html","./manifest.webmanifest"]
const PREFIJO = 'organizopo-app-'

self.addEventListener('install', (e) => {
  // «reload» evita que la caché del navegador cuele un archivo antiguo en la versión nueva.
  e.waitUntil(caches.open(PREFIJO + VERSION).then((c) => c.addAll(ARCHIVOS.map((a) => new Request(a, { cache: 'reload' })))))
})
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((ks) => Promise.all(ks.filter((k) => k.startsWith(PREFIJO) && k !== PREFIJO + VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  )
})
self.addEventListener('message', (e) => {
  if (e.data === 'activar') self.skipWaiting()
})
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url)
  if (e.request.method !== 'GET' || u.origin !== location.origin) return
  const pedido = e.request.mode === 'navigate' ? './index.html' : e.request
  e.respondWith(caches.open(PREFIJO + VERSION).then((c) => c.match(pedido, { ignoreSearch: true, ignoreVary: true })).then((r) => r ?? fetch(e.request)))
})
