// See https://svelte.dev/docs/kit/types#app.d.ts

import type { Datastore, User } from '$lib/db/datastore';

// for information about these interfaces
declare global {
	namespace App {
		// interface Error {}
		interface Locals {
			datastore: Datastore;
			user?: User;
		}
		// interface PageData {}
		// interface PageState {}
		// interface Platform {}
	}
}

export {};
