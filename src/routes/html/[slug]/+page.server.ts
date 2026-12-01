import { error } from '@sveltejs/kit';
import { htmlNotes } from '#lib/html.js';
import type { EntryGenerator, PageServerLoad } from './$types';

export const entries: EntryGenerator = () => htmlNotes.map(({ slug }) => ({ slug }));

export const load: PageServerLoad = ({ params }) => {
	const note = htmlNotes.find(({ slug }) => slug === params.slug);
	if (!note) error(404, 'Ficha no encontrada');
	return { note };
};
