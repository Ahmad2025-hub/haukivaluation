<script lang="ts">
	import { onMount } from 'svelte';
	import { writable } from 'svelte/store';

	// Benutzername speichern
	export let username = writable('');

	let tempName = '';

	onMount(() => {
		const saved = localStorage.getItem('username');
		if (saved) username.set(saved);
	});

	function submitName() {
		username.set(tempName);
		localStorage.setItem('username', tempName);
	}
</script>

<div class="bg-white border rounded-md p-4 shadow-md w-64">
	<h2 class="text-lg font-bold mb-2">Benutzername</h2>
	<form on:submit|preventDefault={submitName}>
		<input
			type="text"
			placeholder="Name eingeben"
			bind:value={tempName}
			class="w-full mb-2 p-2 border rounded"
			required
		/>
		<button type="submit" class="bg-blue-500 text-white px-4 py-2 rounded w-full">
			Speichern
		</button>
	</form>
</div>
