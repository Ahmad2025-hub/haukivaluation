<script lang="ts">
  let { label, variant = 'primary', onClick } = $props<{
      label: string;
      variant?: 'primary' | 'secondary' | 'disabled';
      onClick?: () => void;
    }>();
</script>

<button class="btn {variant}" onclick={onClick}>
  {label}
</button>
