<script lang="ts">
  import QuestionBox from '$lib/components/questionBox.svelte';
  import Question from '$lib/components/question.svelte';
  import Answer from '$lib/components/answer.svelte';
  import type { PageData } from './$types';

  export let data: PageData;

  let ratings: Record<string, 'nützlich' | 'unzureichend'> = {};

  function sendData(rating: 'nützlich' | 'unzureichend', answerId: string) {
    ratings[answerId] = rating;
    console.log(`Antwort-ID: ${answerId} → Bewertung: ${rating}`);
  }
</script>

<main class="container">
  {#each data.questions as question}
    <QuestionBox>
      <Question slot="question" id={question.id}>
        {question.question}
      </Question>
      <div slot="answers">
        {#each question.answers as answer, index}
          <Answer onRate={(rating) => sendData(rating, `${question.id}-${index}`)} currentRating={ratings[`${question.id}-${index}`]}>
            {answer}
          </Answer>
        {/each}
      </div>
    </QuestionBox>
  {/each}
</main>

<style>
  .container {
    max-width: min(90%, 900px);
    margin: 2rem auto;
    padding: 0 1rem;
  }
</style>
