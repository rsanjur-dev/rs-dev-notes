import { cssTips } from './css/practical.js';
import { htmlEvents, htmlTips } from './html/practical.js';
import { jsTips } from './js/practical.js';
import { tsTips } from './ts/practical.js';
import type { Topic } from './topics.js';

export const practicalTips: Record<Topic, Readonly<Partial<Record<string, string>>>> = {
	html: htmlTips,
	css: cssTips,
	js: jsTips,
	ts: tsTips
};

export function getPractical(topic: Topic, slug: string) {
	return {
		tip: practicalTips[topic][slug] ?? '',
		events: topic === 'html' ? htmlEvents[slug] ?? [] : []
	};
}
