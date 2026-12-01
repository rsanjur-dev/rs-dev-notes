import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const base = process.argv[2] ?? 'http://127.0.0.1:4175';
const browser = await chromium.launch();
try {
	const context = await browser.newContext({ permissions: ['clipboard-read', 'clipboard-write'] });
	const page = await context.newPage();
	const errors = [];
	page.on('pageerror', (error) => errors.push(error.message));

	const home = await page.goto(base);
	assert.equal(home?.status(), 200);
	assert.match(await home.text(), /href="\/html\/button"/);
	assert.equal(await page.locator('html').getAttribute('lang'), 'es');
	assert.equal(await page.getByRole('link', { name: 'RS Dev Notes', exact: true }).locator('img').getAttribute('src', { timeout: 3000 }), '/favicon.svg');
	assert.equal(await page.locator('meta[name=theme-color]').getAttribute('content'), '#071329');
	await page.getByLabel('Buscar etiquetas').fill('<BUTTON>');
	await page.getByRole('status').getByText('1 ficha', { exact: true }).waitFor();
	const button = page.getByRole('link', { name: /<button>/ });
	await button.click();
	await page.getByRole('heading', { name: '<button>', exact: true }).waitFor();
	assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'), 'https://dev.rsanjur.com/html/button');
	assert.match(await page.title(), /<button> en HTML/);
	await page.getByRole('button', { name: 'Copiar código' }).click();
	await page.getByRole('status').getByText('Ejemplo copiado.').waitFor();
	assert.match(await page.evaluate(() => navigator.clipboard.readText()), /<button type="button">/);

	const sitemap = await context.request.get(base + '/sitemap.xml');
	assert.equal(sitemap.status(), 200);
	assert.match(await sitemap.text(), /<loc>https:\/\/dev\.rsanjur\.com\/html\/button<\/loc>/);
	const manifest = await context.request.get(base + '/manifest.webmanifest');
	assert.equal(manifest.status(), 200);
	assert.equal((await manifest.json()).display, 'standalone');
	const cdp = await context.newCDPSession(page);
	const { installabilityErrors } = await cdp.send('Page.getInstallabilityErrors');
	assert.deepEqual(installabilityErrors, []);

	await page.waitForFunction(() => !!navigator.serviceWorker.controller, { timeout: 10000 });
	await context.setOffline(true);
	await page.getByRole('link', { name: '← Referencia HTML' }).click();
	await page.getByLabel('Estado').selectOption('obsoleto');
	await page.getByRole('link', { name: /<font>/ }).click();
	await page.getByRole('heading', { name: 'Ejemplo de reemplazo' }).waitFor();
	const offlineNavigation = await page.goto(base + '/html/input');
	assert.equal(offlineNavigation?.fromServiceWorker(), true);
	await page.getByRole('heading', { name: '<input>', exact: true }).waitFor();
	assert.deepEqual(errors, []);
	console.log('Prerender, búsqueda, filtros, portapapeles, SEO, instalación y navegación offline verificados.');
} finally {
	await browser.close();
}
