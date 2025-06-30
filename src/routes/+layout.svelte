<script lang="ts">
  import '../app.css';
</script>

<header class="header">
  <h1>HauKIvaluation</h1>
</header>

<main>
  <slot />
</main>

<style>
  :global(html, body) {
    font-family: sans-serif;
    margin: 0;
    padding: 0;
  }

  .header {
    padding: 2rem 1rem;
    text-align: center;
  }

  .header h1 {
    margin: 0;
    font-size: 2.5rem;
    font-weight: 700;
  }
  
  main {
    padding: 2rem 1rem;
  }
</style>

