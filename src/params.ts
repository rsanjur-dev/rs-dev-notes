import { defineParams } from '@sveltejs/kit/params';
import { isTopic } from './lib/topics.ts';

export const params = defineParams({
	topic: (value) => isTopic(value) ? value : undefined
});
