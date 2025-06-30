<script lang="ts">
  import { createEventDispatcher } from 'svelte';
  
  export let label: string;
  export let variant: 'primary' | 'secondary' | 'disabled' = 'primary';

  const dispatch = createEventDispatcher();
</script>

<button class="btn {variant}" on:click={() => dispatch('click')}>
  {label}
</button>
