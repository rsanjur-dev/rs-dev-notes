import { version } from '$app/env';
import { assets, immutable, prerendered } from '$app/manifest';
import { self } from '$app/service-worker';

const prefix = 'rs-dev-notes-';
const cacheName = prefix + version;
const routes = new Set<string>([...assets, ...immutable, ...prerendered].map(({ path }) => new URL(path, self.registration.scope).pathname));

const precacheBatchSize = 12;
const precacheAttempts = 3;

async function cacheRoute(cache: Cache, path: string) {
	for (let attempt = 0; attempt < precacheAttempts; attempt++) {
		try {
			const response = await fetch(path, { cache: attempt === 0 ? 'default' : 'reload' });
			if (!response.ok) throw new Error(`Could not precache ${path} (HTTP ${response.status})`);

			await cache.put(path, response);
			return;
		} catch (error) {
			if (attempt === precacheAttempts - 1) throw error;
			await new Promise((resolve) => setTimeout(resolve, 250 * (attempt + 1)));
		}
	}
}

async function installCatalog() {
	const cache = await caches.open(cacheName);
	const paths = [...routes];
	try {
		for (let start = 0; start < paths.length; start += precacheBatchSize) {
			const batch = paths.slice(start, start + precacheBatchSize);
			const results = await Promise.allSettled(batch.map((path) => cacheRoute(cache, path)));
			const failure = results.find((result) => result.status === 'rejected');
			if (failure) throw failure.reason;
		}
	} catch (error) {
		await caches.delete(cacheName);
		throw error;
	}
}

self.addEventListener('install', (event) => {
	event.waitUntil(installCatalog());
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
