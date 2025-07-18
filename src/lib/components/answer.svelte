<script lang="ts">
	import Button from '$lib/components/button.svelte';
	import { Rating, RatingLabel, type Answer, type RatingValue } from '$lib/db/datastore';

	type AnswerProps = {
		answer: Answer;
		rating: RatingValue | undefined;
		setRating: (r: RatingValue) => void;
	};

	let { answer, rating, setRating }: AnswerProps = $props();
</script>

<div
	class="flex flex-col items-center justify-center bg-gray-100 p-6 rounded-xl shadow-md mb-8 w-full"
>
	<p class="mb-4 text-center">{answer.content}</p>

	<div class="flex space-x-4">
		<Button
			type="button"
			color="green"
			selected={rating === Rating.Useful}
			onclick={() => setRating(Rating.Useful)}
			>{RatingLabel[Rating.Useful]}
		</Button>

		<Button
			type="button"
			color="red"
			selected={rating === Rating.NotUseful}
			onclick={() => setRating(Rating.NotUseful)}
		>
			{RatingLabel[Rating.NotUseful]}
		</Button>

		<!--
  {#if message}
    <p class="mt-4 text-black-700 font-semibold">{message}</p>
  {/if}
     -->
	</div>
</div>
