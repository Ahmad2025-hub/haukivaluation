<script lang="ts">
  import Button from './button.svelte';
  
  export let onRate: (rating: 'nützlich' | 'unzureichend') => void;
  export let currentRating: 'nützlich' | 'unzureichend' | undefined;
</script>

<div class="answer">
  <p class="text"><slot /></p>
  <div class="btn-group">
    <Button label="nützlich" variant={currentRating === 'nützlich' ? 'primary' : 'disabled'} on:click={() => onRate('nützlich')} />
    <Button label="unzureichend" variant={currentRating === 'unzureichend' ? 'secondary' : 'disabled'} on:click={() => onRate('unzureichend')} />
  </div>
</div>

<style>
  .answer {
    border: 1px solid #e5e7eb;
    padding: 1rem;
    border-radius: 6px;
    margin-bottom: 1.5rem;
    text-align: center;
    background: #fff;
  }
  .text {
    margin: 0 0 1rem;
    line-height: 1.5;
  }
  .btn-group {
    display: inline-flex;
    gap: 0.5rem;
  }
</style>
