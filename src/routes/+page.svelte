<script lang="ts">
  import QuestionBox from '$lib/components/questionBox.svelte';
  import Question from '$lib/components/question.svelte';
  import Answer from '$lib/components/answer.svelte';
  import type { PageProps } from './$types';

  import { onMount } from 'svelte';

  let {data}: PageProps = $props();
  
  let ratings: Record<string, 'nützlich' | 'unzureichend'> = {};

  onMount(() => {
    const allAnswers = document.querySelectorAll('.answer');
    allAnswers.forEach((el) => {
      const id = el.getAttribute('data-id');
      const btns = el.querySelectorAll('button');
      
      btns.forEach((btn) => {
        btn.addEventListener('click', () => {
          const rating = btn.classList.contains('nützlich') ? 'nützlich' : 'unzureichend';
          ratings[id] = rating;

          btns.forEach(b => b.classList.remove('selected'));
          btn.classList.add('selected');
        });
      });
    });

    const submitBtn = document.querySelector('.submit-button');
    submitBtn?.addEventListener('click', () => {
      console.log('Abgesendete Bewertungen:', ratings);
      alert('Danke für das Feedback!');
    });
  });


</script>

<main class="container">
  {#each data.questions as question}
    <div class="box">
      <h3 class="question">
        Frage {question.id}: {question.question}
      </h3>
      <div>
        {#each question.answers as answer, index}
          <div class="answer" data-id={`${question.id}-${index}`}>
            <p class="text">{answer}</p>
            <div class="btn-group">
              <button class="btn nützlich">nützlich</button>
              <button class="btn unzureichend">unzureichend</button>
            </div>
          </div>
        {/each}
      </div>
    </div>
  {/each}

  <button class="submit-button">
    Absenden
  </button>
</main>


<style>
  .container {
    max-width: min(90%, 900px);
    margin: 2rem auto;
    padding: 0 1rem;
  }

  
  .btn-group {
    display: inline-flex;
    gap: 0.5rem;
  }

  .btn {
    padding: 0.5rem 1rem;
    border: none;
    border-radius: 4px;
    cursor: pointer;
  }

  .btn.nützlich { background-color: #10b981; color: white; }
  .btn.unzureichend { background-color: #ef4444; color: white; }

  .btn.selected {
    outline: 3px solid #3b82f6;
  }

  .submit-button {
    display: block;
    margin: 2rem auto;
    padding: 0.75rem 2rem;
    background-color: #3b82f6;
    color: white;
    border: none;
    border-radius: 6px;
    font-size: 1rem;
  }

</style>
