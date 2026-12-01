<script lang="ts">
	import { page } from '$app/state';
	import { topics } from '#lib/topics.js';
	import type { navigation } from '#lib/catalog.js';

	let { items }: { items: typeof navigation } = $props();
</script>

<nav aria-label="Índice de documentación" class="topic-navigation">
	{#each items as { topic, groups } (topic)}
		<details open={page.params.topic === topic}>
			<summary>{topics[topic].name}</summary>
			<a class="topic-index-link" href="/{topic}" aria-current={page.url.pathname === '/' + topic ? 'page' : undefined}>
				Ver todas las fichas
			</a>
			{#each groups as { name, notes } (name)}
				<details class="topic-group" open={page.params.topic === topic && notes.some(({ slug }) => slug === page.params.slug)}>
					<summary>{name}</summary>
					<ul>
						{#each notes as { slug, title } (slug)}
							<li><a href="/{topic}/{slug}" aria-current={page.url.pathname === '/' + topic + '/' + slug ? 'page' : undefined}>{title}</a></li>
						{/each}
					</ul>
				</details>
			{/each}
		</details>
	{/each}
</nav>
