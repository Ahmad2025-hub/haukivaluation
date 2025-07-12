<script lang="ts">
    import { onMount } from 'svelte';
    import { ratings } from '$lib/stores/ratings';
    import { browser } from '$app/environment';
    import { data } from '$lib/page';
  
    let currentUserId = '';
  
    if (browser) {
      currentUserId = localStorage.getItem('user_id') || '';
    }
  
    onMount(() => {
      ratings.fetchAll();
  
      // Dummy-Daten NUR für andere Nutzer
      if ($ratings.length === 0) {
        ratings.add({
          questionIndex: 0,
          answerIndex: 0,
          userId: 'user-xyz789',
          userName: 'Ben Mustermann',
          choice: 'Nützlich'
        });
  
        ratings.add({
          questionIndex: 1,
          answerIndex: 1,
          userId: 'user-abc456',
          userName: 'Clara Beispiel',
          choice: 'Unzureichend'
        });
      }
    });
  
    $: myRatings = $ratings.filter(r => r.userId === currentUserId);
    $: otherRatings = $ratings.filter(r => r.userId !== currentUserId);
  
  </script>
  
  <svelte:head>
    <title>Alle Bewertungen</title>
  </svelte:head>
  
  <div class="container mx-auto p-10">
    <h1 class="text-3xl font-bold mb-8">Meine eigenen Bewertungen</h1>
  
    {#if myRatings.length > 0}
      <table class="min-w-full table-auto border-collapse mb-12">
        <thead>
          <tr class="bg-green-200 text-gray-700 text-left">
            <th class="p-2 border">Frage</th>
            <th class="p-2 border">Antwort</th>
            <th class="p-2 border">Bewertung</th>
            <th class="p-2 border">Zeitpunkt</th>
          </tr>
        </thead>
        <tbody>
          {#each myRatings as rating}
            <tr class="hover:bg-green-100">
              <td class="p-2 border max-w-md break-words">
                {data[rating.questionIndex]?.question || `Frage ${rating.questionIndex + 1}`}
              </td>
              <td class="p-2 border max-w-md break-words">
                {data[rating.questionIndex]?.answers[rating.answerIndex] || `Antwort ${rating.answerIndex + 1}`}
              </td>
              <td class="p-2 border">{rating.choice}</td>
              <td class="p-2 border">{new Date(rating.createdAt).toLocaleString()}</td>
            </tr>
          {/each}
        </tbody>
      </table>
    {:else}
      <p>Du hast noch keine Bewertungen abgegeben.</p>
    {/if}
  
    <h1 class="text-3xl font-bold mb-8">Bewertungen anderer Nutzer</h1>
  
    {#if otherRatings.length > 0}
      <table class="min-w-full table-auto border-collapse">
        <thead>
          <tr class="bg-gray-200 text-gray-700 text-left">
            <th class="p-2 border">User Name</th>
            <th class="p-2 border">Frage</th>
            <th class="p-2 border">Antwort</th>
            <th class="p-2 border">Bewertung</th>
            <th class="p-2 border">Zeitpunkt</th>
          </tr>
        </thead>
        <tbody>
          {#each otherRatings as rating}
            <tr class="hover:bg-gray-100">
              <td class="p-2 border">{rating.userName}</td>
              <td class="p-2 border max-w-md break-words">
                {data[rating.questionIndex]?.question || `Frage ${rating.questionIndex + 1}`}
              </td>
              <td class="p-2 border max-w-md break-words">
                {data[rating.questionIndex]?.answers[rating.answerIndex] || `Antwort ${rating.answerIndex + 1}`}
              </td>
              <td class="p-2 border">{rating.choice}</td>
              <td class="p-2 border">{new Date(rating.createdAt).toLocaleString()}</td>
            </tr>
          {/each}
        </tbody>
      </table>
    {:else}
      <p>Es liegen noch keine Bewertungen anderer Nutzer vor.</p>
    {/if}
  </div>
  