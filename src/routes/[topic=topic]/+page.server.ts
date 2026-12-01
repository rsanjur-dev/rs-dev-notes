import { getIndex } from '#lib/catalog.js';
import { topicIds } from '#lib/topics.js';
import type { EntryGenerator, PageServerLoad } from './$types';

export const entries: EntryGenerator = () => topicIds.map((topic) => ({ topic }));

export const load: PageServerLoad = ({ params: { topic } }) => ({
	topic,
	notes: getIndex(topic)
});
