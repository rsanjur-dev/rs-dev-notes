<script lang="ts">
	import Seo from '#lib/Seo.svelte';
	import { statuses } from '#lib/html.js';
	import type { PageProps } from './$types';
	let { data }: PageProps = $props();
	let note = $derived(data.note);
	let copyStatus = $state('');

	async function copyExample() {
		try {
			await navigator.clipboard.writeText(note.example);
			copyStatus = 'Ejemplo copiado.';
		} catch {
			copyStatus = 'Selecciona el código para copiarlo.';
		}
	}
</script>

<Seo title={'<' + note.slug + '> en HTML · RS Dev Notes'} description={note.summary} path={'/html/' + note.slug} />

<article class="detail">
	<nav class="breadcrumb" aria-label="Ruta de navegación">
		<a href="/html">← Referencia HTML</a>
	</nav>
	<div class="detail-meta"><span>{note.group}</span><span class="badge {note.status}">{statuses[note.status]}</span></div>
	<h1><code>&lt;{note.slug}&gt;</code></h1>
	<p class="lead">{note.summary}</p>

	<h2>Cuándo usarlo</h2>
	<p>{note.advice}</p>

	<div class="example-heading">
		<h2>{note.status === 'obsoleto' ? 'Ejemplo de reemplazo' : 'Ejemplo'}</h2>
		<button type="button" onclick={copyExample}>Copiar código</button>
	</div>
	<pre class="example"><code>{note.example}</code></pre>
	<p class="copy-status" role="status">{copyStatus}</p>
	<a class="reference" href={note.source}>Ver en el estándar HTML <span aria-hidden="true">↗</span></a>
</article>
