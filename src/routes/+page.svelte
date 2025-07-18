<script lang="ts">
	import Answer from '$lib/components/answer.svelte';
	import Submit from '$lib/components/submit.svelte';
	import Question from '$lib/components/question.svelte';

	import { toast } from 'svelte-sonner';
	import type { PageProps } from './$types';
	import { SvelteMap } from 'svelte/reactivity';
	import type { RatingValue } from '$lib/db/datastore';
	import type { Answer as AnswerT } from '$lib/db/datastore';
	import { applyAction, enhance } from '$app/forms';
	import { invalidateAll } from '$app/navigation';

	let { data, form }: PageProps = $props();

	let ratings = new SvelteMap<AnswerT['cuid2'], RatingValue | undefined>();
	let user_name = $state('');
</script>

<h1 class="text-3xl font-bold mt-10 text-center">HauKIvaluation</h1>
<div class="flex flex-col items-center justify-center min-h-screen bg-white p-10">
	{#if data.loggedIn}
		<form
			method="POST"
			use:enhance={() => {
				return async ({ result }) => {
					if (result.type === 'error') {
						toast('Fehler beim Senden der Bewertung', {
							type: 'error'
						});
					}

					if (result.type === 'success') {
						toast('Bewertung gesendet', {
							description: 'Danke für dein Feedback!',
							type: 'success'
						});
					}

					ratings.clear();
					await invalidateAll();
					await applyAction(result);
				};
			}}
			action="?/submit_ratings"
		>
			{#each data.questions as question (question.cuid2)}
				<div
					data-testid="haukivaluation-question-card"
					class="box mb-8 w-full max-w-4xl p-6 border rounded-xl shadow-md bg-gray-50"
				>
					<Question content={question.content} />

					{#each question.answers as answer (answer.cuid2)}
						<div class="flex justify-center">
							<Answer
								{answer}
								rating={ratings.get(answer.cuid2)}
								setRating={(rating) => ratings.set(answer.cuid2, rating)}
							/>
						</div>
					{/each}
				</div>
			{/each}

			<input
				data-testid="ratings_json"
				type="hidden"
				value={JSON.stringify([...ratings.entries()])}
				name="ratings"
			/>

			<Submit type="submit" />
		</form>
	{/if}
</div>

<div class="absolute top-4 left-4 z-50">
	{#if data.loggedIn}
		<form
			method="POST"
			action="?/logout"
			use:enhance={() => {
				return async ({ result }) => {
					user_name = '';

					if (result.type === 'error') {
						toast('Fehler beim Abmelden', {
							type: 'error'
						});
					}

					if (result.type === 'success') {
						toast('Abmeldung erfolgreich', {
							type: 'success'
						});
					}

					await invalidateAll();

					await applyAction(result);
				};
			}}
			class="bg-white border rounded-md p-4 shadow-md w-64"
		>
			<h2 class="my-2">
				Willkommen, {data.user.user_name}
			</h2>
			<button type="submit" class="bg-blue-500 text-white px-4 py-2 rounded w-full">
				Abmelden
			</button>
		</form>
	{:else}
		<form
			method="POST"
			action="?/verify_user"
			use:enhance
			class="bg-white border rounded-md p-4 shadow-md w-64"
		>
			<h2 class="text-lg font-bold mb-2">Benutzername</h2>

			<input
				type="text"
				name="username"
				data-testid="username-input"
				bind:value={user_name}
				placeholder="Name eingeben"
				class="w-full mb-2 p-2 border rounded"
				required
			/>

			<button type="submit" class="bg-blue-500 text-white px-4 py-2 rounded w-full">
				Anmelden
			</button>

			{#if form?.message}
				<p
					class={[
						'mt-2 text-sm',
						form.success && 'text-green-600',
						!form.success && 'text-red-500'
					]}
				>
					{form.message}
				</p>
			{/if}
		</form>
	{/if}
</div>
