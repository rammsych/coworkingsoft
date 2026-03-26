import Link from 'next/link';
import { LayoutDashboard, DoorOpen, CalendarDays, Users } from 'lucide-react';
import { SignOutButton } from '@/components/sign-out-button';
import { auth } from '@/lib/auth';

const navigation = [
  { href: '/dashboard', label: 'Resumen', icon: LayoutDashboard },
  { href: '/dashboard/rooms', label: 'Salas', icon: DoorOpen },
  { href: '/dashboard/customers', label: 'Clientes', icon: Users },
  { href: '/dashboard/bookings', label: 'Arriendos', icon: CalendarDays }
];

export async function DashboardShell({ children }: { children: React.ReactNode }) {
  const session = await auth();

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto grid min-h-screen max-w-7xl lg:grid-cols-[260px_1fr]">
        <aside className="border-r border-slate-200 bg-white p-5">
          <div className="mb-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-600">Coworking</p>
            <h2 className="mt-2 text-xl font-bold">Admin V1</h2>
            <p className="mt-2 text-sm text-slate-500">{session?.user?.email}</p>
          </div>

          <nav className="space-y-2">
            {navigation.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center gap-3 rounded-xl px-3 py-2 text-sm text-slate-700 hover:bg-slate-100"
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-8">
            <SignOutButton />
          </div>
        </aside>

        <main className="p-4 sm:p-6">{children}</main>
      </div>
    </div>
  );
}
