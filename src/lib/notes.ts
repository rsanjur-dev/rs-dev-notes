import type { Topic } from './topics.js';

export const statuses = {
	recomendado: 'Recomendado',
	contextual: 'Según el caso',
	obsoleto: 'Obsoleto o deprecado'
} as const;

export type Status = keyof typeof statuses;

export interface Note {
	slug: string;
	title: string;
	group: string;
	summary: string;
	advice: string;
	example: string;
	status: Status;
	source: string;
}

export type NotePreview = Omit<Note, 'example' | 'source'> & { topic: Topic };

export function groupNotes<T extends { group: string }>(notes: readonly T[]) {
	const groups = new Map<string, T[]>();
	for (const note of notes) {
		const group = groups.get(note.group) ?? [];
		group.push(note);
		groups.set(note.group, group);
	}
	return [...groups].map(([name, notes]) => ({ name, notes }));
}

function normalize(value: string) {
	return value.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '');
}

export function searchNotes<T extends NotePreview>(notes: readonly T[], query: string, status?: Status) {
	const normalized = normalize(query.trim());
	const tag = normalized.match(/^<\/?([a-z][a-z\d-]*)\s*>?$/)?.[1];
	const words = normalized.replace(/\(\)$/, '').split(/\s+/);

	return notes.filter((entry) => {
		if (status && entry.status !== status) return false;
		if (tag) return entry.topic === 'html' && entry.slug === tag;

		const text = normalize([entry.slug, entry.title, entry.group, entry.summary, entry.advice].join(' '));
		return words.every((word) => text.includes(word));
	});
}

export function makeNote(
	slug: string, title: string, group: string, summary: string, advice: string,
	example: string, source: string, status: Status = 'recomendado'
): Note {
	return { slug, title, group, summary, advice, example, source, status };
}
