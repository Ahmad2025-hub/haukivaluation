import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
    const questions = await locals.datastore.get_questions("Alice", 2, 2);
	return {
		questions
	};
};
