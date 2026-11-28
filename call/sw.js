// Нужен только чтобы браузер разрешил установить звонилку как приложение.
// Ничего не кэширует: всегда грузится свежая версия с сервера.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{});
