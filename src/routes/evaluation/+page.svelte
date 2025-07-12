<script lang="ts">
  import { browser } from '$app/environment';
  import { data } from '$lib/page';
  import Question from '$lib/components/question.svelte';
  import Answer from '$lib/components/answer.svelte';
  import Submit from '$lib/components/submit.svelte';
  import { goto } from '$app/navigation';

  let name = '';

  if (browser) {
    name = localStorage.getItem('user_name') || '';
  }

  function sendData() {
    alert('Danke für die Bewertung!');
    goto('/ratings');
  }
</script>

<div class="flex flex-col items-center justify-center min-h-screen bg-white p-10">
  <h1 class="text-3xl font-bold mb-10 text-center">HauKIvaluation</h1>

  {#each data as item, questionIndex}
    <div class="box mb-8 w-full max-w-4xl p-6 border rounded-xl shadow-md bg-gray-50">
      <Question id={item.id} content={item.question} />

      {#each item.answers as answerText, answerIndex}
        <div class="flex justify-center">
          <Answer
            index={answerIndex}
            answer={answerText}
            name={name}
            questionIndex={questionIndex}
          />
        </div>
      {/each}
    </div>
  {/each}

  <Submit onClick={sendData} />
</div>
