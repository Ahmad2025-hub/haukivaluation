import { fail, type Actions } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import type { Answer, RatingValue } from '$lib/db/datastore';

export const load: PageServerLoad = async ({ locals }) => {
	const questions = await locals.datastore.get_questions('alice', 50, 10);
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
				locals.datastore.submit_rating('alice', answer_cuid2, rating);
			}
		} else {
			fail(400);
		}
	}
} satisfies Actions;
