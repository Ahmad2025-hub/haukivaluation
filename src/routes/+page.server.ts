import { fail, redirect, type Actions } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import type { Answer, RatingValue } from '$lib/db/datastore';
import { base } from '$app/paths';

export const load: PageServerLoad = async ({ locals }) => {
	if (!locals.user) {
		return {
			questions: [],
			loggedIn: false
		};
	}

	console.log('locals.user:', locals.user);

	const questions = await locals.datastore.get_questions(locals.user.user_name, 50, 10);
	return {
		questions,
		user: locals.user,
		loggedIn: true
	};
};

export const actions: Actions = {
	submit_ratings: async ({ request, locals }) => {
		if (!locals.user) {
			return fail(401);
		}

		const data = await request.formData();
		const formEntry = data.get('ratings');
		if (typeof formEntry === 'string') {
			const ratings = JSON.parse(formEntry) as [Answer['cuid2'], RatingValue][];
			for (const [answer_cuid2, rating] of ratings) {
				await locals.datastore.submit_rating(locals.user.user_name, answer_cuid2, rating);
			}
		} else {
			fail(400);
		}
	},

	verify_user: async ({ request, locals, cookies }) => {
		const data = await request.formData();
		const username = data.get('username')?.toString();

		if (!username) {
			return {
				success: false,
				message: 'Kein Benutzername eingegeben'
			};
		}

		const user = await locals.datastore.get_user_by_name(username);

		if (!user) {
			return {
				success: false,
				message: 'Benutzer nicht gefunden'
			};
		}

		console.log('logged in:', user);
		cookies.set('user', JSON.stringify(user), { path: base });
		locals.user = user;

		redirect(303, base);
	},

	logout: async ({ cookies, locals }) => {
		cookies.delete('user', { path: base });
		locals.user = undefined;
	}
} satisfies Actions;
