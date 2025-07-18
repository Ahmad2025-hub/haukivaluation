<script lang="ts">
	import { enhance } from '$app/forms';
	export let form: any;

	let username = '';
</script>

<form
	method="POST"
	use:enhance
	class="bg-white border rounded-md p-4 shadow-md w-64"
>
	<h2 class="text-lg font-bold mb-2">Benutzername</h2>

	<input
		type="text"
		name="username"
		bind:value={username}
		placeholder="Name eingeben"
		class="w-full mb-2 p-2 border rounded"
		required
	/>

	<button
		type="submit"
		class="bg-blue-500 text-white px-4 py-2 rounded w-full"
	>
		Anmelden
	</button>

	{#if form?.message}
		<p class={['mt-2 text-sm', form.success && 'text-green-600', !form.success && 'text-red-500']}>
			{form.message}
		</p>
	{/if}
</form>
