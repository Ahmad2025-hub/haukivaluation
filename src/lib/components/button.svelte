<script lang="ts">
  let { label, variant = 'primary', onClick } = $props<{
    label: string;
    variant?: 'primary' | 'secondary' | 'disabled';
    onClick?: () => void;
  }>();
</script>

<button
  class="btn {variant}"
  disabled={variant === 'disabled'}
  on:click={onClick}
>
  {label}
</button>

<style>
  .btn {
    padding: 0.4rem 0.8rem;
    border: none;
    border-radius: 4px;
    font-size: 0.9rem;
    cursor: pointer;
  }

  .btn.primary {
    background-color: #10b981;
    color: white;
  }

  .btn.secondary {
    background-color: #ef4444;
    color: white;
  }

  .btn.disabled {
    background-color: #e5e7eb;
    color: #9ca3af;
    cursor: default;
    opacity: 0.6;
  }
</style>