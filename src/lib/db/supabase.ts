import { createClient } from '@supabase/supabase-js';
import supabase from '@supabase/supabase-js';


export class Supabase {
	private static instance: supabase.SupabaseClient;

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
