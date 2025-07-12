<script>
  import Answer from '$lib/components/answer.svelte';
  import Submit from '$lib/components/submit.svelte';
  import Question from '$lib/components/question.svelte';
  import { goto } from '$app/navigation';
  import { data as data } from '$lib/page';

  const ratings = $state(
    data.map(item => Array(item.answers.length).fill(null))
  );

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
          rating={ratings[questionIndex]}
          name={name}
        />
        </div>
      {/each}
    </div>
  {/each}

  <Submit onClick={sendData} />
</div>