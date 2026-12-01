<script lang="ts">
	import { groupNotes, searchNotes, statuses, type NotePreview, type Status } from '#lib/notes.js';
	import { topics, type Topic } from '#lib/topics.js';

	let { notes, topic }: { notes: NotePreview[]; topic?: Topic } = $props();
	let query = $state('');
	let status = $state<Status | ''>('');
	let results = $derived(searchNotes(notes, query, status || undefined));
	let grouped = $derived(groupNotes(results.map((note) => ({
		...note,
		group: topic ? note.group : topics[note.topic].name + ' · ' + note.group
	}))));
</script>

<section class="index" aria-label={topic ? 'Fichas de ' + topics[topic].name : 'Fichas de programación'}>
	<div class="search-tools">
		<div class="field">
			<label for="search-notes">{topic === 'html' ? 'Buscar etiquetas' : 'Buscar fichas'}</label>
			<input id="search-notes" type="search" bind:value={query} placeholder={topic === 'html' ? 'Ej. button, formulario, navegación' : 'Ej. grid, map(), genéricos'} autocomplete="off" />
		</div>
		<div class="field">
			<label for="filter-notes">Estado</label>
			<select id="filter-notes" bind:value={status}>
				<option value="">Todos</option>
				{#each Object.entries(statuses) as [value, label] (value)}
					<option {value}>{label}</option>
				{/each}
			</select>
		</div>
	</div>

	<p class="count" role="status">{results.length} {results.length === 1 ? 'ficha' : 'fichas'}</p>

	{#if !results.length}
		<p class="empty">No hay fichas que coincidan. Prueba con otro término o cambia el estado.</p>
	{/if}

	{#each grouped as { name, notes: group } (name)}
		<section class="note-group">
			<h2>{name}</h2>
			<ul class="notes">
				{#each group as note (note.topic + '/' + note.slug)}
					<li>
						<a href="/{note.topic}/{note.slug}" class="note-link">
							<code>{note.title}</code>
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
