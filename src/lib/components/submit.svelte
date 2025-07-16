<script lang="ts">
	type SubmitProps = {
		onclick?: HTMLButtonElement['onclick'];
		type?: HTMLButtonElement['type'];
	};
	let { onclick, type }: SubmitProps = $props();
</script>

<div class="mt-12 flex justify-center">
	<button
		class="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-700 transition"
		{onclick}
		{type}
	>
		Bewertung einreichen
	</button>
</div>
