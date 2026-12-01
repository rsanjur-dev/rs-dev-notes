import { describe, expect, test } from 'bun:test';
import { htmlNotes, searchHtml } from '../src/lib/html';

describe('referencia HTML', () => {
	test('encuentra etiquetas y términos sin distinguir acentos ni mayúsculas', () => {
		expect(searchHtml(' <BUTTON> ').map(({ slug }) => slug)).toEqual(['button']);
		expect(searchHtml('navegacion').some(({ slug }) => slug === 'nav')).toBe(true);
	});

	test('combina la búsqueda con el estado editorial', () => {
		expect(searchHtml('font', 'obsoleto').map(({ slug }) => slug)).toEqual(['font']);
		expect(searchHtml('font', 'recomendado')).toEqual([]);
		expect(searchHtml('sin coincidencias')).toEqual([]);
	});

	test('las fichas tienen rutas únicas y una referencia primaria', () => {
		expect(new Set(htmlNotes.map(({ slug }) => slug)).size).toBe(htmlNotes.length);
		expect(htmlNotes.every(({ source }) => new URL(source).hostname === 'html.spec.whatwg.org')).toBe(true);
	});
});
