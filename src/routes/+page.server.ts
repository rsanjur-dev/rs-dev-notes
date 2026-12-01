import { getIndex } from '#lib/catalog.js';

export function load() {
	return { notes: getIndex() };
}
