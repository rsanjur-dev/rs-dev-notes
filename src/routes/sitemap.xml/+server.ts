import { notePaths } from '#lib/catalog.js';
import { topicIds } from '#lib/topics.js';
import { site } from '#lib/site.js';

export const prerender = true;

export function GET() {
	const paths = ['/', ...topicIds.map((topic) => '/' + topic), ...notePaths.map(({ topic, slug }) => '/' + topic + '/' + slug)];
	const urls = paths.map((path) => '  <url><loc>' + new URL(path, site.origin).href + '</loc></url>');
	const xml = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">', ...urls, '</urlset>'].join('\n');
	return new Response(xml, { headers: { 'content-type': 'application/xml; charset=utf-8' } });
}
