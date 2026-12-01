<script lang="ts">
	import '../app.css';
	import { page } from '$app/state';
	let { children } = $props();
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
		<nav aria-label="Principal">
			<a href="/html" aria-current={page.url.pathname.startsWith('/html') ? 'location' : undefined}>HTML</a>
			<a href="https://github.com/rsanjur-dev/rs-dev-notes">GitHub <span aria-hidden="true">↗</span></a>
		</nav>
	</div>
</header>

<main id="contenido" class="wrap">
	{@render children()}
</main>

<footer class="site-footer wrap">
	<span>RS Dev Notes</span>
	<a href="https://rsanjur.com">RSanjur <span aria-hidden="true">↗</span></a>
</footer>
