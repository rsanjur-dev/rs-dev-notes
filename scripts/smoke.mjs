import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const base = process.argv[2] ?? 'http://127.0.0.1:4175';
const browser = await chromium.launch();
try {
	const context = await browser.newContext({ permissions: ['clipboard-read', 'clipboard-write'] });
	const page = await context.newPage();
	const errors = [];
	const pageDataRequests = [];
	context.on('request', (request) => {
		if (new URL(request.url()).pathname.endsWith('/__data.json')) pageDataRequests.push(request.url());
	});
	page.on('pageerror', (error) => errors.push(error.message));

	const home = await page.goto(base);
	assert.equal(home?.status(), 200);
	assert.match(await home.text(), /href="\/html\/button"/);
	assert.equal(await page.locator('html').getAttribute('lang'), 'es');
	assert.equal(await page.getByRole('link', { name: 'RS Dev Notes', exact: true }).locator('img').getAttribute('src', { timeout: 3000 }), '/favicon.svg');
	assert.equal(await page.locator('meta[name=theme-color]').getAttribute('content'), '#071329');
	const desktopIndex = page.locator('.docs-sidebar');
	assert.equal(await desktopIndex.getByText('CSS', { exact: true }).locator('..').getAttribute('open'), null);
	await page.getByLabel('Buscar fichas').fill('<BUTTON>');
	await page.getByRole('status').getByText('1 ficha', { exact: true }).waitFor();
	const button = page.getByRole('main').getByRole('link', { name: /<button>/ });
	await button.click();
	await page.getByRole('heading', { name: '<button>', exact: true }).waitFor();
	assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'), 'https://dev.rsanjur.com/html/button');
	assert.match(await page.title(), /<button> en HTML/);
	await page.getByRole('button', { name: 'Copiar código' }).click();
	await page.getByRole('status').getByText('Ejemplo copiado.').waitFor();
	assert.match(await page.evaluate(() => navigator.clipboard.readText()), /<button type="button">/);

	const sitemap = await context.request.get(base + '/sitemap.xml');
	assert.equal(sitemap.status(), 200);
	const sitemapXml = await sitemap.text();
	const publicRoutes = [
		'/html/button', '/html/textarea', '/html/video', '/html/thead', '/html/marquee',
		'/css/grid', '/js/array-map', '/ts/narrowing', '/css/color', '/js/fetch', '/ts/returntype'
	];
	for (const route of publicRoutes) {
		assert.ok(sitemapXml.includes('<loc>https://dev.rsanjur.com' + route + '</loc>'));
	}
	const manifest = await context.request.get(base + '/manifest.webmanifest');
	assert.equal(manifest.status(), 200);
	assert.equal((await manifest.json()).display, 'standalone');
	const cdp = await context.newCDPSession(page);
	const { installabilityErrors } = await cdp.send('Page.getInstallabilityErrors');
	assert.deepEqual(installabilityErrors, []);

	await desktopIndex.getByText('CSS', { exact: true }).click();
	await desktopIndex.getByText('Layout', { exact: true }).click();
	await desktopIndex.getByRole('link', { name: 'Grid', exact: true }).click();
	await page.getByRole('heading', { name: 'Grid', exact: true }).waitFor();
	assert.equal(await desktopIndex.getByRole('link', { name: 'Grid', exact: true }).getAttribute('aria-current'), 'page');

	await page.waitForFunction(() => !!navigator.serviceWorker.controller, undefined, { timeout: 60000 });
	await context.setOffline(true);
	const js = await page.goto(base + '/js');
	assert.equal(js?.fromServiceWorker(), true);
	await page.getByLabel('Buscar fichas').fill('Array.prototype.map()');
	await page.getByRole('main').getByRole('link', { name: /Array.prototype.map/ }).click();
	await page.getByRole('heading', { name: 'Array.prototype.map()', exact: true }).waitFor();
	const ts = await page.goto(base + '/ts/narrowing');
	assert.equal(ts?.fromServiceWorker(), true);
	await page.getByRole('heading', { name: 'Narrowing', exact: true }).waitFor();
	await page.getByRole('link', { name: '← Referencia TypeScript' }).click();
	await page.getByLabel('Buscar fichas').fill('ReturnType<T>');
	const sourceDocument = await page.evaluate(() => performance.timeOrigin);
	await page.getByRole('main').getByRole('link', { name: /ReturnType<T>/ }).click();
	await page.getByRole('heading', { name: 'ReturnType<T>', exact: true }).waitFor();
	assert.equal(await page.evaluate(() => performance.timeOrigin), sourceDocument);
	await page.goto(base + '/html');
	await page.getByLabel('Estado').selectOption('obsoleto');
	await page.getByRole('main').getByRole('link', { name: /<font>/ }).click();
	await page.getByRole('heading', { name: 'Ejemplo de reemplazo' }).waitFor();
	for (const tag of ['input', 'textarea', 'video', 'thead', 'template']) {
		const offlineNavigation = await page.goto(base + '/html/' + tag);
		assert.equal(offlineNavigation?.fromServiceWorker(), true);
		await page.getByRole('heading', { name: '<' + tag + '>', exact: true }).waitFor();
		await page.getByRole('heading', { name: 'Consejo práctico', exact: true }).waitFor();
		if (tag === 'input') {
			await page.getByRole('heading', { name: 'Eventos útiles', exact: true }).waitFor();
			for (const event of ['input', 'change', 'invalid']) {
				await page.getByRole('term').filter({ hasText: new RegExp('^' + event + '$') }).waitFor();
			}
		}
	}
	for (const [route, title] of [['/css/color', 'color'], ['/js/fetch', 'fetch()'], ['/ts/returntype', 'ReturnType<T>']]) {
		const response = await page.goto(base + route);
		assert.equal(response?.fromServiceWorker(), true);
		await page.getByRole('heading', { name: title, exact: true }).waitFor();
		await page.getByRole('heading', { name: 'Consejo práctico', exact: true }).waitFor();
		assert.equal(await page.getByRole('heading', { name: 'Eventos útiles', exact: true }).count(), 0);
	}
	assert.deepEqual(errors, []);
	assert.deepEqual(pageDataRequests, []);
	const cachedPageData = await page.evaluate(async () => {
		const stores = await Promise.all((await caches.keys()).map((name) => caches.open(name)));
		const requests = (await Promise.all(stores.map((store) => store.keys()))).flat();
		return requests.filter((request) => new URL(request.url).pathname.endsWith('/__data.json')).length;
	});
	assert.equal(cachedPageData, 0);

	const mobileContext = await browser.newContext({ viewport: { width: 375, height: 812 } });
	const mobile = await mobileContext.newPage();
	await mobile.goto(base + '/ts');
	const mobileIndex = mobile.locator('.mobile-topics');
	assert.equal(await mobileIndex.getAttribute('open'), null);
	await mobileIndex.getByText('Temas', { exact: true }).click();
	await mobileIndex.getByText('Tipos', { exact: true }).click();
	await mobileIndex.getByRole('link', { name: 'Narrowing', exact: true }).click();
	await mobile.getByRole('heading', { name: 'Narrowing', exact: true }).waitFor();
	assert.equal(await mobileIndex.getAttribute('open'), null);
	assert.equal(await mobile.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
	console.log('Prerender, búsqueda, filtros, portapapeles, SEO, instalación y navegación offline verificados.');
} finally {
	await browser.close();
}
