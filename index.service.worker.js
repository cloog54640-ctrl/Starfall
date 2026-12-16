/* Service worker "auto-nettoyage" : remplace l'ancien service worker du jeu.
   Quand un navigateur a encore l'ancienne version en cache, il télécharge ce fichier,
   vide tous les caches, se désinstalle et recharge la page : la dernière version s'affiche. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => {
	event.waitUntil((async () => {
		for (const key of await caches.keys()) { await caches.delete(key); }
		await self.registration.unregister();
		const clients = await self.clients.matchAll({ type: 'window' });
		clients.forEach((c) => c.navigate(c.url));
	})());
});
self.addEventListener('fetch', () => {});
