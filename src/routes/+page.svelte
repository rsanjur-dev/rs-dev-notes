<script lang="ts">
	import NoteIndex from '#lib/NoteIndex.svelte';
	import Seo from '#lib/Seo.svelte';
	import { site } from '#lib/site.js';
	import type { PageProps } from './$types';
	let { data }: PageProps = $props();
</script>

<Seo title={site.name + ' · Referencia rápida de programación'} description={site.description} path="/" />

<div class="hero">
	<div class="hero-copy">
		<h1>Documentación<br />de bolsillo<span>.</span></h1>
		<p>Consulta HTML, CSS, JavaScript y TypeScript con recomendaciones y ejemplos listos para copiar.</p>
	</div>
	<div class="hero-code" aria-hidden="true">
		<pre><span>&lt;main&gt;</span>{'\n  '}<span>&lt;h1&gt;</span>Hola, web<span>&lt;/h1&gt;</span>{'\n  '}<span>&lt;p&gt;</span>Todo empieza aquí.<span>&lt;/p&gt;</span>{'\n'}<span>&lt;/main&gt;</span></pre>
	</div>
</div>

<NoteIndex notes={data.notes} />
