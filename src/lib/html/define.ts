import { makeNote, type Status } from '../notes.js';

const standard = 'https://html.spec.whatwg.org/multipage/';

export function htmlNote(
	slug: string, group: string, summary: string, advice: string, example: string,
	reference: string, status: Status = 'recomendado', title = '<' + slug + '>'
) {
	return makeNote(slug, title, group, summary, advice, example, standard + reference, status);
}
