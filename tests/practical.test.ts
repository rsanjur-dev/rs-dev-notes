import { expect, test } from 'bun:test';
import { catalog } from '../src/lib/catalog';
import { htmlEvents } from '../src/lib/html/practical';
import { getPractical, practicalTips } from '../src/lib/practical';
import { topicIds } from '../src/lib/topics';

test('cada ficha tiene un consejo propio y el inventario no contiene rutas ajenas', () => {
	for (const topic of topicIds) {
		expect(Object.keys(practicalTips[topic]).sort()).toEqual(catalog[topic].map(({ slug }) => slug).sort());
		for (const note of catalog[topic]) {
			const { tip } = getPractical(topic, note.slug);
			expect(tip.trim().length).toBeGreaterThan(25);
			expect(tip).not.toBe(note.advice);
		}
	}
});

test('los eventos son específicos de la ficha y distinguen las interacciones de input', () => {
	const htmlSlugs = new Set(catalog.html.map(({ slug }) => slug));
	expect(Object.keys(htmlEvents).filter((slug) => !htmlSlugs.has(slug))).toEqual([]);
	const events = getPractical('html', 'input').events;
	expect(events.map(([name]) => name)).toEqual(expect.arrayContaining(['input', 'change', 'invalid']));
	expect(events.find(([name]) => name === 'invalid')?.[1]).toMatch(/burbuje/i);
	expect(getPractical('html', 'h1').events).toEqual([]);
	expect(getPractical('css', 'color').events).toEqual([]);
	for (const topic of topicIds) {
		for (const { slug } of catalog[topic]) {
			const names = getPractical(topic, slug).events.map(([name]) => name);
			expect(new Set(names).size).toBe(names.length);
		}
	}
});
