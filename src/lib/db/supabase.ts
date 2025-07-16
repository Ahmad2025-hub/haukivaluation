import { createClient } from '@supabase/supabase-js';
import supabase from '@supabase/supabase-js';
import { error } from '@sveltejs/kit';

export class Supabase {
	private static instance: supabase.SupabaseClient;

	public static connect(url: string, key: string) {
		if (this.instance) return;

		this.instance = createClient(url, key);
	}

	public static getInstance() {
		if (!this.instance) {
			error(500, 'Error: Supabase not connected!');
		}
		return this.instance!;
	}
}
