import { fail, redirect, type Actions } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import type { Answer, RatingValue } from '$lib/db/datastore';
import { base } from '$app/paths';

export const load: PageServerLoad = async ({ locals }) => {
	// TODO: use username provided by user, use 'test_user' for now
	const questions = await locals.datastore.get_questions('test_user1', 50, 10);
	return {
		questions
	};
};

export const actions = {
	submit_ratings: async ({ request, locals }) => {
		const data = await request.formData();
		const formEntry = data.get('ratings');
		if (typeof formEntry === 'string') {
			const ratings = JSON.parse(formEntry) as [Answer['cuid2'], RatingValue][];
			for (const [answer_cuid2, rating] of ratings) {
				// TODO: use username provided by user, use 'test_user' for now
				await locals.datastore.submit_rating('test_user1', answer_cuid2, rating);
			}
			redirect(303, base);
		} else {
			fail(400);
		}
	}
} satisfies Actions;



