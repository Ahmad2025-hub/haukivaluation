<script lang="ts">
	let username = '';
	let saved = false;
	let savedName = '';

	function saveUsername() {
		if (username.trim() !== '') {
			localStorage.setItem('username', username);
			savedName = username;
			saved = true;

			setTimeout(() => {
				saved = false;
			}, 10000);
		}
	}
</script>

<!-- ✅ Fixiert oben rechts -->
<div class="fixed top-6 right-6 z-50 bg-white border rounded-xl p-6 shadow-xl w-80">
	<h2 class="text-2xl font-semibold mb-4 text-gray-800">Benutzername</h2>

	<input
		type="text"
		bind:value={username}
		placeholder="Name eingeben"
		class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 text-lg"
	/>

	<button
		on:click={saveUsername}
		class="w-full bg-blue-600 text-white py-3 rounded-lg text-lg hover:bg-blue-700 transition mt-2"
	>
		Anmelden
	</button>

	{#if saved}
		<p class="text-green-600 mt-3 text-sm text-center">
			Eingeloggt als: <strong>{savedName}</strong>
		</p>
	{/if}
</div>
