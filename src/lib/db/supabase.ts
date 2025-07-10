import { createClient, SupabaseClient } from '@supabase/supabase-js';

export class Supabase {
	private static instance: SupabaseClient;

	public static connect(url: string, key: string) {
		if (this.instance) return;

		this.instance = createClient(url, key);
	}

	public static getInstance() {
		if (!this.instance) {
			throw new Error('Error: Supabase not connected!');
		}
		return this.instance!;
	}
}
