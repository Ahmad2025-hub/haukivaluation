<script lang="ts">
	import type { Snippet } from 'svelte';

	type ButtonProps = {
		children: Snippet;
		type: HTMLButtonElement['type'];
		color: 'green' | 'red';
		selected: boolean;
		onclick: HTMLButtonElement['onclick'];
	};

	let { children, color, selected, onclick, type }: ButtonProps = $props();
</script>

<button
	{onclick}
	{type}
	class="px-4 py-2 rounded transition text-white font-medium"
	class:bg-gray-400={!selected}
	class:text-gray-800={!selected}
	class:hover:green-500={!selected && color === 'green'}
	class:hover:red-500={!selected && color === 'red'}
	class:bg-green-600={selected && color === 'green'}
	class:bg-red-600={selected && color === 'red'}
>
	{@render children()}
</button>
