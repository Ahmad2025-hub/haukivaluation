import { env } from '$env/dynamic/private';
import { SupabaseDatastore } from '$lib/db/supabase_datastore';
import type { Handle, ServerInit } from '@sveltejs/kit';

export const init: ServerInit = async () => {
	const url = env.SUPABASE_URL ?? 'http://kong:8000';
	const key =
		env.SUPABASE_ANON_KEY ??
		'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyAgCiAgICAicm9sZSI6ICJhbm9uIiwKICAgICJpc3MiOiAic3VwYWJhc2UtZGVtbyIsCiAgICAiaWF0IjogMTY0MTc2OTIwMCwKICAgICJleHAiOiAxNzk5NTM1NjAwCn0.dc_X5iR_VP_qT0zsiyj_I_OZ2T9FtRU2BBNWN8Bu4GE';
	console.log(`Connect to Supabase on ${url} with ${key}...`);
	SupabaseDatastore.connect(url, key);
};

export const handle: Handle = async ({ event, resolve }) => {
	event.locals.datastore = new SupabaseDatastore();
	const userCookie = event.cookies.get('user');
	console.log('userCookie:', userCookie, event.url);
	if (userCookie) {
		const user = JSON.parse(userCookie);
		console.log('user from cookie:', user);
		event.locals.user = user;
	}

	const response = await resolve(event);

	return response;
};
