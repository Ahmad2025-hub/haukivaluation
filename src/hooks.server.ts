import { env } from '$env/dynamic/private';
import { SupabaseDatastore } from '$lib/db/supabase_datastore';
import type { Handle, ServerInit } from '@sveltejs/kit';

export const init: ServerInit = async () => {
	SupabaseDatastore.connect(env.SUPABASE_URL ?? '', env.SUPABASE_ANON_KEY ?? '');
};

export const handle: Handle = async ({ event, resolve }) => {
	event.locals.datastore = new SupabaseDatastore();

	const response = await resolve(event);

	return response;
};
