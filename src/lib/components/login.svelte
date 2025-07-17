<script lang="ts">
	let username = '';
	let saved = false;
	let savedName = '';

	function saveUsername() {
		if (username.trim() !== '') {
			localStorage.setItem('username', username);
			savedName = username;
			saved = true;

			// Nach 10 Sekunden verschwindet die Meldung wieder
			setTimeout(() => {
				saved = false;
			}, 10000);
		}
	}
</script>

<div class="bg-white border rounded-md p-4 shadow-md w-64">
	<h2 class="text-lg font-bold mb-2">Benutzername</h2>

	<input
		type="text"
		bind:value={username}
		placeholder="Name eingeben"
		class="w-full mb-2 p-2 border rounded"
	/>

	<button
		on:click={saveUsername}
		class="bg-blue-500 text-white px-4 py-2 rounded w-full"
	>
		Anmelden 
	</button>

	{#if saved}
		<p class="text-green-600 mt-2 text-sm">Eingeloggt als: {savedName}</p>
	{/if}
</div>
