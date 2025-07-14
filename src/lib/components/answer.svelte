<script lang="ts">
	import Button from '$lib/components/button.svelte';

	let {
		index,
		answer,
		rating
	}: { index: number; answer: { content: string }; rating: (string | null)[] } = $props();

	function select(choice: string) {
		rating[index] = choice;
	}
</script>

<div
	class="flex flex-col items-center justify-center bg-gray-100 p-6 rounded-xl shadow-md mb-8 w-full"
>
	<p class="mb-4 text-center">{answer.content}</p>

	<div class="flex space-x-4">
		<Button
			label="Nützlich"
			color="green"
			selected={rating[index] === 'Nützlich'}
			onClick={() => select('Nützlich')}
		/>

		<Button
			label="Unzureichend"
			color="red"
			selected={rating[index] === 'Unzureichend'}
			onClick={() => select('Unzureichend')}
		/>
	</div>
</div>
