import { navigation } from '#lib/catalog.js';

export const prerender = true;
export const trailingSlash = 'never';

export function load() {
	return { navigation };
}
