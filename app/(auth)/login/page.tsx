import { redirect } from 'next/navigation';
import { auth } from '@/lib/auth';
import { LoginForm } from '@/components/login-form';

export default async function LoginPage() {
  const session = await auth();

  if (session) {
    redirect('/dashboard');
  }

  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-xl shadow-slate-200">
        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-600">Coworking</p>
          <h1 className="mt-2 text-3xl font-bold">Acceso administrador</h1>
          <p className="mt-2 text-sm text-slate-500">Ingresa para administrar salas, clientes y arriendos.</p>
        </div>
        <LoginForm />
      </div>
    </div>
  );
}
