<script lang="ts">
	import '../app.css';
	import { afterNavigate } from '$app/navigation';
	import TopicNavigation from '#lib/TopicNavigation.svelte';
	import type { LayoutProps } from './$types';

	let { data, children }: LayoutProps = $props();
	let mobileTopics: HTMLDetailsElement;

	afterNavigate(() => {
		if (mobileTopics) mobileTopics.open = false;
	});
</script>

<svelte:head>
	<link rel="icon" href="/favicon.svg" type="image/svg+xml" />
	<link rel="apple-touch-icon" href="/icon-192.png" />
	<link rel="manifest" href="/manifest.webmanifest" />
	<meta name="theme-color" content="#071329" />
</svelte:head>

<a class="skip" href="#contenido">Saltar al contenido</a>
<header class="site-header">
	<div class="header-inner wrap">
		<a href="/" class="wordmark"><img src="/favicon.svg" width="32" height="32" alt="" /> RS Dev Notes</a>
		<a class="github-link" href="https://github.com/rsanjur-dev/rs-dev-notes">GitHub <span aria-hidden="true">↗</span></a>
	</div>
</header>

<div class="docs-shell wrap">
	<aside class="docs-sidebar" aria-label="Temas">
		<TopicNavigation items={data.navigation} />
	</aside>
	<details class="mobile-topics" bind:this={mobileTopics}>
		<summary>Temas</summary>
		<TopicNavigation items={data.navigation} />
	</details>
	<main id="contenido">
		{@render children()}
	</main>
</div>

<footer class="site-footer wrap">
	<span>RS Dev Notes</span>
	<a href="https://rsanjur.com">RSanjur <span aria-hidden="true">↗</span></a>
</footer>
