import { supabase } from '@/supabase/supabaseClient';

export const registerUser = async (data) => {
  const { email, password, ...profile } = data;

  const { data: result, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: profile,
    },
  });

  if (error) throw error;
  return result;
};
