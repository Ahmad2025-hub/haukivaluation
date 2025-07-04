<script lang="ts">
  import Answer from './answer.svelte';

  let {
    question,
    answers,
    ratings,
    onRate
  } = $props<{
    question: { id: number; question: string };
    answers: string[];
    ratings: Record<string, 'nützlich' | 'unzureichend'>;
    onRate: (aIndex: number, rating: 'nützlich' | 'unzureichend') => void;
  }>();
</script>

<div class="box">
  <h3 class="question">
    Frage {question.id}: {question.question}
  </h3>

  {#each answers as answerText, aIndex}
    <Answer
      text={answerText}
      currentRating={ratings[`${question.id}-${aIndex}`]}
      onRate={(rating) => onRate(aIndex, rating)}
    />
  {/each}
</div>

<style>
  .box {
    border: 1px solid #d1d5db;
    padding: 1.5rem;
    border-radius: 8px;
    margin-bottom: 2rem;
    background-color: #f9fafb;
    text-align: center;
  }

  .question {
    margin-bottom: 1rem;
    font-size: 1.25rem;
  }
</style>