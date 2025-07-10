import { env } from '$env/dynamic/private';
import { Supabase } from '$lib/db/supabase';
import type { Handle, ServerInit } from '@sveltejs/kit';

export const init: ServerInit = async () => {
	Supabase.connect(env.SUPABASE_URL ?? '', env.SUPABASE_ANON_KEY ?? '');
};

export const handle: Handle = async ({ event, resolve }) => {
	event.locals.supabase = Supabase.getInstance();

	const response = await resolve(event);

	return response;
};
