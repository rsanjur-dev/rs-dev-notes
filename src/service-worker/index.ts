import { version } from '$app/env';
import { assets, immutable, prerendered } from '$app/manifest';
import { self } from '$app/service-worker';

const prefix = 'rs-dev-notes-';
const cacheName = prefix + version;
const routes = new Set<string>([...assets, ...immutable, ...prerendered].map(({ path }) => new URL(path, self.registration.scope).pathname));

self.addEventListener('install', (event) => {
	event.waitUntil(caches.open(cacheName).then((cache) => cache.addAll([...routes])));
});

self.addEventListener('activate', (event) => {
	event.waitUntil((async () => {
		const keys = await caches.keys();
		await Promise.all(
			keys.filter((key) => key.startsWith(prefix) && key !== cacheName).map((key) => caches.delete(key))
		);
		await self.clients.claim();
	})());
});

self.addEventListener('fetch', (event) => {
	const { request } = event;
	const url = new URL(request.url);
	if (request.method !== 'GET' || url.origin !== self.location.origin || !routes.has(url.pathname)) return;

	event.respondWith((async () => {
		const cache = await caches.open(cacheName);
		const cached = await cache.match(url.pathname);
		return cached ?? fetch(request);
	})());
});
