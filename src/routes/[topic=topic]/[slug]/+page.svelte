<script lang="ts">
	import Seo from '#lib/Seo.svelte';
	import { statuses } from '#lib/notes.js';
	import { topics } from '#lib/topics.js';
	import type { PageProps } from './$types';
	let { data }: PageProps = $props();
	let note = $derived(data.note);
	let practical = $derived(data.practical);
	let topic = $derived(topics[data.topic]);
	let notePath = $derived('/' + data.topic + '/' + note.slug);
	let copyFeedback = $state<{ path: string; message: string }>();

	async function copyExample() {
		const currentPath = notePath;
		try {
			await navigator.clipboard.writeText(note.example);
			copyFeedback = { path: currentPath, message: 'Ejemplo copiado.' };
		} catch {
			copyFeedback = { path: currentPath, message: 'Selecciona el código para copiarlo.' };
		}
	}
</script>

<Seo title={note.title + ' en ' + topic.name + ' · RS Dev Notes'} description={note.summary} path={notePath} />

<article class="detail">
	<nav class="breadcrumb" aria-label="Ruta de navegación">
		<a href="/{data.topic}">← Referencia {topic.name}</a>
	</nav>
	<div class="detail-meta"><span>{note.group}</span><span class="badge {note.status}">{statuses[note.status]}</span></div>
	<h1><code>{note.title}</code></h1>
	<p class="lead">{note.summary}</p>

	<h2>{note.status === 'obsoleto' ? 'Qué usar en su lugar' : 'Cuándo usarlo'}</h2>
	<p>{note.advice}</p>

	<div class="example-heading">
		<h2>{note.status === 'obsoleto' ? 'Ejemplo de reemplazo' : 'Ejemplo'}</h2>
		<button type="button" onclick={copyExample}>Copiar código</button>
	</div>
	<pre class="example"><code>{note.example}</code></pre>
	<p class="copy-status" role="status">{copyFeedback?.path === notePath ? copyFeedback.message : ''}</p>
	{#if practical.events.length}
		<h2>Eventos útiles</h2>
		<dl class="note-events">
			{#each practical.events as [name, description] (name)}
				<div>
					<dt><code>{name}</code></dt>
					<dd>{description}</dd>
				</div>
			{/each}
		</dl>
	{/if}

	{#if practical.tip}
		<h2>Consejo práctico</h2>
		<p class="note-tip">{practical.tip}</p>
	{/if}

	<a class="reference" href={note.source}>{topic.sourceLabel} <span aria-hidden="true">↗</span></a>
</article>
