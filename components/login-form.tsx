'use client';

import { useState, useTransition } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { PrimaryButton } from '@/components/ui';

export function LoginForm() {
  const router = useRouter();
  const [error, setError] = useState('');
  const [isPending, startTransition] = useTransition();

  async function onSubmit(formData: FormData) {
    setError('');

    const email = String(formData.get('email') || '');
    const password = String(formData.get('password') || '');

    startTransition(async () => {
      const result = await signIn('credentials', {
        email,
        password,
        redirect: false
      });

      if (result?.error) {
        setError('Correo o contraseña incorrectos');
        return;
      }

      router.push('/dashboard');
      router.refresh();
    });
  }

  return (
    <form action={onSubmit} className="space-y-4">
      <div>
        <label htmlFor="email">Correo</label>
        <input id="email" name="email" type="email" placeholder="admin@coworking.local" required />
      </div>
      <div>
        <label htmlFor="password">Contraseña</label>
        <input id="password" name="password" type="password" placeholder="••••••••" required />
      </div>
      {error ? <p className="text-sm text-rose-600">{error}</p> : null}
      <PrimaryButton type="submit" className="w-full" disabled={isPending}>
        {isPending ? 'Ingresando...' : 'Ingresar'}
      </PrimaryButton>
    </form>
  );
}
