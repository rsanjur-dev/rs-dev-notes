<script lang="ts">
	import { site } from '#lib/site.js';
	let { title, description, path }: { title: string; description: string; path: string } = $props();
	let url = $derived(new URL(path, site.origin).href);
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={url} />
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content={site.name} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={url} />
</svelte:head>
