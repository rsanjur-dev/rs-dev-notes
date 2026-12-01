import { getIndex } from '#lib/catalog.js';
import { topicIds } from '#lib/topics.js';
import type { EntryGenerator, PageLoad } from './$types';

export const entries: EntryGenerator = () => topicIds.map((topic) => ({ topic }));

export const load: PageLoad = ({ params: { topic } }) => ({
	topic,
	notes: getIndex(topic)
});
