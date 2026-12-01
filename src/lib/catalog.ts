import { cssNotes } from './css.js';
import { htmlNotes } from './html.js';
import { jsNotes } from './js.js';
import { tsNotes } from './ts.js';
import { groupNotes, type Note, type NotePreview } from './notes.js';
import { topicIds, type Topic } from './topics.js';

export const catalog: Record<Topic, readonly Note[]> = {
	html: htmlNotes,
	css: cssNotes,
	js: jsNotes,
	ts: tsNotes
};

export function findNote(topic: Topic, slug: string) {
	return catalog[topic].find((note) => note.slug === slug);
}

export function getIndex(topic?: Topic): NotePreview[] {
	return (topic ? [topic] : topicIds).flatMap((id) =>
		catalog[id].map(({ slug, title, group, summary, advice, status }) => ({
			topic: id, slug, title, group, summary, advice, status
		}))
	);
}

export const navigation = topicIds.map((topic) => ({
	topic,
	groups: groupNotes(catalog[topic].map(({ group, slug, title }) => ({ group, slug, title })))
}));

export const notePaths = topicIds.flatMap((topic) => catalog[topic].map(({ slug }) => ({ topic, slug })));
