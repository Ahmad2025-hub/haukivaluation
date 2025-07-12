<script lang="ts">
    import { ratings } from '$lib/stores/ratings';
  </script>
  
  <svelte:head>
    <title>Alle Bewertungen</title>
  </svelte:head>
  
  <div class="container mx-auto p-10">
    <h1 class="text-3xl font-bold mb-8">Alle Bewertungen</h1>
  
    {#if $ratings.length > 0}
      <table class="min-w-full table-auto border-collapse">
       
          
        <thead>
          <tr class="bg-gray-200 text-gray-700 text-left">
            <th class="p-2 border">User Name</th>
            <th class="p-2 border">User ID</th>
            <th class="p-2 border">Frage Nr.</th>
            <th class="p-2 border">Antwort Nr.</th>
            <th class="p-2 border">Bewertung</th>
            <th class="p-2 border">Zeitpunkt</th>
          </tr>
        </thead>
        <tbody>
          {#each $ratings as rating}
            <tr class="hover:bg-gray-100">
              <td class="p-2 border">{rating.userName}</td>
              <td class="p-2 border">{rating.userId}</td>
              <td class="p-2 border">{rating.questionIndex + 1}</td>
              <td class="p-2 border">{rating.answerIndex + 1}</td>
              <td class="p-2 border">{rating.choice}</td>
              <td class="p-2 border">{new Date(rating.createdAt).toLocaleString()}</td>
            </tr>
          {/each}
        </tbody>
      </table>
    {:else}
      <p>Aktuell liegen noch keine Bewertungen vor.</p>
    {/if}
  </div>
  