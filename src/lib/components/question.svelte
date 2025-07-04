<script lang="ts">
  let { id, content } = $props<{
    id: number;
    content: string;
  }>();
</script>

<h3 class="question">Frage {id}: {content}</h3>

<style>
  .question {
    margin: 0 0 1rem;
    font-size: 1.25rem;
    text-align: center;
  }
</style>