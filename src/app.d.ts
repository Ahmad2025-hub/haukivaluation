// See https://svelte.dev/docs/kit/types#app.d.ts

import type { Datastore } from '$lib/db/datastore';

// for information about these interfaces
declare global {
	namespace App {
		// interface Error {}
		interface Locals {
			datastore: Datastore;
		}
		// interface PageData {}
		// interface PageState {}
		// interface Platform {}
	}
}

export {};
