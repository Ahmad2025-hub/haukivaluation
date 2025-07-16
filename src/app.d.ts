// See https://svelte.dev/docs/kit/types#app.d.ts

import type { Supabase } from '$lib/db/supabase';

// for information about these interfaces
declare global {
	namespace App {
		// interface Error {}
		interface Locals {
			supabase: Supabase;
		}
		// interface PageData {}
		// interface PageState {}
		// interface Platform {}
	}
}

export {};
