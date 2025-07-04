import { createClient } from '@supabase/supabase-js';

export const supabase = createClient('http://haukibase.de', 'haukibase-anon-key');
