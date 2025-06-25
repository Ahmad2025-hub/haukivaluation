<script lang="ts">
  export let id: number;
</script>

<h3 class="question">
  Frage {id}: <slot />
</h3>

<style>
  .question {
    margin: 0 0 1rem;
    font-size: 1.25rem;
    text-align: center;
  }
</style>
