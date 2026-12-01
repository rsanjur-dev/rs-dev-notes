<script lang="ts">
	import NoteIndex from '#lib/NoteIndex.svelte';
	import Seo from '#lib/Seo.svelte';
	import { topics } from '#lib/topics.js';
	import type { PageProps } from './$types';
	let { data }: PageProps = $props();
	let topic = $derived(topics[data.topic]);
</script>

<Seo title={'Referencia ' + topic.name + ' · RS Dev Notes'} description={topic.description} path={'/' + data.topic} />

<div class="section-intro">
	<h1>Referencia {topic.name}<span>.</span></h1>
	<p>{topic.description}</p>
</div>

{#key data.topic}
	<NoteIndex notes={data.notes} topic={data.topic} />
{/key}
