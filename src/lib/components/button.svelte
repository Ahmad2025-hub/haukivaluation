<script lang="ts">
	let { label, color, selected, onClick } = $props();
</script>

<button
	onclick={onClick}
	class="px-4 py-2 rounded transition text-white font-medium"
	class:bg-gray-400={selected !== label}
	class:text-gray-800={selected !== label}
	class:hover:green-500={selected !== label && color === 'green'}
	class:hover:red-500={selected !== label && color === 'red'}
	class:bg-green-600={selected === label && color === 'green'}
	class:bg-red-600={selected === label && color === 'red'}
>
	{label}
</button>
