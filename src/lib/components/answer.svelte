<script lang="ts">
  import Button from './button.svelte';

  let { 
    text,
    currentRating,
    onRate
  } = $props<{
    text: string;
    currentRating?: 'nützlich' | 'unzureichend';
    onRate: (r: 'nützlich' | 'unzureichend') => void;
  }>();
</script>

<div class="answer">
  <p class="text">{text}</p>
  <div class="btn-group">
    <Button
      label="nützlich"
      variant={currentRating === 'nützlich' ? 'primary' : 'disabled'}
      onClick={() => onRate('nützlich')}
    />
    <Button
      label="unzureichend"
      variant={currentRating === 'unzureichend' ? 'secondary' : 'disabled'}
      onClick={() => onRate('unzureichend')}
    />
  </div>
</div>

<style>
  .answer {
    border: 1px solid #e5e7eb;
    padding: 1rem;
    border-radius: 6px;
    margin-bottom: 1.5rem;
    background: #fff;
    text-align: center;
  }

  .text {
    margin-bottom: 1rem;
    line-height: 1.5;
  }

  .btn-group {
    display: inline-flex;
    gap: 0.5rem;
  }
</style>