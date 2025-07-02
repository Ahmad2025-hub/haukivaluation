<script lang="ts">
let { question, answers } = $props();
</script>

<div class="box">
  {@render question()}
  {@render answers()}
</div>
