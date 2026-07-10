import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://ulbvtyxdmqiujicnmizo.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_mBEkGl1wH64zJe39YjURrQ_sZib6xQp';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
}
