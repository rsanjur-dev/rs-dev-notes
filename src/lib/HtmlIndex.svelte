<script lang="ts">
	import { htmlNotes, searchHtml, statuses, type Status } from '#lib/html.js';
	let query = $state('');
	let status = $state<Status | ''>('');
	let results = $derived(searchHtml(query, status || undefined));
	const groups = [...new Set(htmlNotes.map((note) => note.group))];
	let grouped = $derived(groups.map((group) => ({
		group,
		notes: results.filter((note) => note.group === group)
	})).filter(({ notes }) => notes.length));
</script>

<section class="index" aria-label="Fichas de HTML">
	<div class="search-tools">
		<div class="field">
			<label for="search-html">Buscar etiquetas</label>
			<input id="search-html" type="search" bind:value={query} placeholder="Ej. button, formulario, navegación" autocomplete="off" />
		</div>
		<div class="field">
			<label for="filter-html">Estado</label>
			<select id="filter-html" bind:value={status}>
				<option value="">Todos</option>
				{#each Object.entries(statuses) as [value, label] (value)}
					<option {value}>{label}</option>
				{/each}
			</select>
		</div>
	</div>

	<p class="count" role="status">{results.length} {results.length === 1 ? 'ficha' : 'fichas'}</p>

	{#if !results.length}
		<p class="empty">No hay etiquetas que coincidan. Prueba con otro término o cambia el estado.</p>
	{/if}

	{#each grouped as { group, notes } (group)}
		<section class="note-group">
			<h2>{group}</h2>
			<ul class="notes">
				{#each notes as note (note.slug)}
					<li>
						<a href="/html/{note.slug}" class="note-link">
							<code>&lt;{note.slug}&gt;</code>
							<span class="note-summary">{note.summary}</span>
							<span class="badge {note.status}">{statuses[note.status]}</span>
							<span class="arrow" aria-hidden="true">↗</span>
						</a>
					</li>
				{/each}
			</ul>
		</section>
	{/each}
</section>
