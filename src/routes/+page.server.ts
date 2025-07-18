import { fail, redirect, type Actions } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import type { Answer, RatingValue } from '$lib/db/datastore';
import { base } from '$app/paths';

export const load: PageServerLoad = async ({ locals }) => {
	// TODO: Username dynamisch aus Session holen (z. B. locals.user.name)
	const questions = await locals.datastore.get_questions('test_user1', 50, 10);
	return {
		questions
	};
};

export const actions: Actions = {
	verify_user: async ({ request, locals }) => {
		const data = await request.formData();
		const username = data.get('username')?.toString();

		if (!username) {
			return {
				status: 400,
				data: {
					message: 'Kein Benutzername eingegeben'
				}
			};
		}

		const user = await locals.datastore.get_user_by_name(username);

		if (!user) {
			return {
				status: 404,
				data: {
					message: 'Benutzer nicht gefunden'
				}
			};
		}

		// Optional: In locals speichern oder Session setzen
		// locals.user = user;

		return {
			status: 200,
			data: {
				message: `Willkommen, ${user.user_name}`
			}
		};
	},

	submit_ratings: async ({ request, locals }) => {
		const data = await request.formData();
		const formEntry = data.get('ratings');

		if (typeof formEntry === 'string') {
			const ratings = JSON.parse(formEntry) as [Answer['cuid2'], RatingValue][];

			for (const [answer_cuid2, rating] of ratings) {
				await locals.datastore.submit_rating('test_user1', answer_cuid2, rating);
			}

			throw redirect(303, base);
		} else {
			return fail(400);
		}
	}
};
