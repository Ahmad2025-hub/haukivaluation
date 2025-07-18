import type { Actions } from '@sveltejs/kit';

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

		return {
			status: 200,
			data: {
				message: `Willkommen, ${user.user_name}`
			}
		};
	}
};
