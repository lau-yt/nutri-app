import { createClient } from '@supabase/supabase-js';
import { env } from '../config/env';
export const supabase = createClient(env.urldb, env.keydb);
