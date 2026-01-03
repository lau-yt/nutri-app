import type { AuthError } from '@supabase/supabase-js';

export function mapAuthError(error: AuthError | null): string {
  if (!error) return 'Ocurrió un error inesperado';

  switch (error.message) {
    case 'Invalid login credentials':
      return 'Email o contraseña incorrectos';
    case 'Email not confirmed':
      return 'Debes confirmar tu email antes de iniciar sesión';
    case 'User not found':
      return 'El usuario no existe';
    default:
      return 'No se pudo iniciar sesión. Intente nuevamente.';
  }
}
