
import type { Actions } from '@sveltejs/kit';
import { SupabaseDatastore } from '$lib/db/supabase_datastore';

export const actions: Actions = {
    verify_user: async ({ request, locals }) => {
        const data = await request.formData();
        const username = data.get('username')?.toString();

        if (!username) {
            return { success: false, message: 'Kein Benutzername eingegeben' };
        }

        const user = await locals.datastore.get_user_by_name(username);

        if (!user) {
            return { success: false, message: 'Benutzer nicht gefunden' };
        }

        return {
            success: true,
            message: `Willkommen, ${user.user_name}`
        };
    }
};


