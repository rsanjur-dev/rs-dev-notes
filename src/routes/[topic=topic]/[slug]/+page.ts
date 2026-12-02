import { error } from '@sveltejs/kit';
import { findNote, notePaths } from '#lib/catalog.js';
import { getPractical } from '#lib/practical.js';
import type { EntryGenerator, PageLoad } from './$types';

export const entries: EntryGenerator = () => notePaths;

export const load: PageLoad = ({ params: { topic, slug } }) => {
	const note = findNote(topic, slug);
	if (!note) error(404, 'Ficha no encontrada');
	return { note, topic, practical: getPractical(topic, slug) };
};
