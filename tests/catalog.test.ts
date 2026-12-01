import { describe, expect, test } from 'bun:test';
import { htmlNotes } from '../src/lib/html';
import { catalog, findNote, getIndex } from '../src/lib/catalog';
import { searchNotes } from '../src/lib/notes';
import { topicIds } from '../src/lib/topics';

const searchHtml = (query: string, status?: Parameters<typeof searchNotes>[2]) =>
	searchNotes(getIndex('html'), query, status);

describe('referencia HTML', () => {
	test('encuentra etiquetas y términos sin distinguir acentos ni mayúsculas', () => {
		expect(searchHtml(' <BUTTON> ').map(({ slug }) => slug)).toEqual(['button']);
		expect(searchHtml('navegacion').some(({ slug }) => slug === 'nav')).toBe(true);
	});

	test('combina la búsqueda con el estado editorial', () => {
		expect(searchHtml('<font>', 'obsoleto').map(({ slug }) => slug)).toEqual(['font']);
		expect(searchHtml('<font>', 'recomendado')).toEqual([]);
		expect(searchHtml('sin coincidencias')).toEqual([]);
	});

	test('cubre los elementos del índice de WHATWG sin marcarlos como obsoletos', () => {
		// HTML Standard, índice de elementos conformes, 2026-12-01. Excluye raíces extranjeras y elementos definidos por autores.
		const nativeElements = [
			'a abbr address area article aside audio b base bdi bdo blockquote body br button canvas caption',
			'cite code col colgroup data datalist dd del details dfn dialog div dl dt em embed fieldset',
			'figcaption figure footer form h1 h2 h3 h4 h5 h6 head header hgroup hr html i iframe',
			'img input ins kbd label legend li link main map mark menu meta meter nav noscript object',
			'ol optgroup option output p picture pre progress q rp rt ruby s samp script search section',
			'select selectedcontent slot small source span strong style sub summary sup table tbody td template textarea tfoot',
			'th thead time title tr track u ul var video wbr'
		].join(' ').split(' ');
		const extras = ['doctype', 'math', 'svg', 'custom-elements'];
		const currentElements = htmlNotes.filter(({ status }) => status !== 'obsoleto').map(({ slug }) => slug);
		const obsoleteElements = htmlNotes.filter(({ status }) => status === 'obsoleto').map(({ slug }) => slug);
		const historical = [
			'acronym applet basefont bgsound big blink center dir font frame frameset isindex keygen',
			'listing marquee menuitem multicol nextid nobr noembed noframes param plaintext rb rtc spacer strike tt xmp'
		].join(' ').split(' ');

		expect(currentElements.sort()).toEqual([...nativeElements, ...extras].sort());
		expect(obsoleteElements.sort()).toEqual(historical.sort());
	});

	test('las fichas tienen rutas únicas y una referencia primaria', () => {
		expect(new Set(htmlNotes.map(({ slug }) => slug)).size).toBe(htmlNotes.length);
		expect(htmlNotes.every(({ source }) => new URL(source).hostname === 'html.spec.whatwg.org')).toBe(true);
	});
});


test('cada sección tiene fichas y rutas únicas', () => {
	expect(topicIds).toEqual(['html', 'css', 'js', 'ts']);
	for (const topic of topicIds) {
		expect(catalog[topic].length).toBeGreaterThan(0);
		expect(new Set(catalog[topic].map(({ slug }) => slug)).size).toBe(catalog[topic].length);
	}
	expect(findNote('css', 'grid')?.title).toBe('Grid');
	expect(findNote('js', 'grid')).toBeUndefined();
});

test('el buscador encuentra sintaxis y combina tema y estado', () => {
	expect(searchNotes(getIndex('js'), 'Array.prototype.map()').map(({ slug }) => slug)).toEqual(['array-map']);
	expect(searchNotes(getIndex('ts'), 'moduleresolution', 'obsoleto').map(({ slug }) => slug)).toEqual(['module-resolution-classic', 'module-resolution-node10']);
	expect(searchNotes(getIndex(), '<button>').map(({ slug }) => slug)).toEqual(['button']);
});
