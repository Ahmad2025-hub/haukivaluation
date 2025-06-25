<script lang="ts">
  import { createEventDispatcher } from 'svelte';

  export let label: string;
  export let variant: 'primary' | 'secondary' = 'primary';

  const dispatch = createEventDispatcher();
</script>

<button
  class="btn {variant}"
  on:click={() => dispatch('click')}>
  {label}
</button>

<style>
  .btn {
    padding: 0.4rem 0.8rem;
    margin-right: 0.5rem;
    border: none;
    border-radius: 4px;
    font-size: 0.9rem;
    cursor: pointer;
  }
  .primary {
    background-color: #10b981;
    color: white;
  }
  .secondary {
    background-color: #ef4444;
    color: white;
  }
</style>
