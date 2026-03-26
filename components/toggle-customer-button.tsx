'use client';

import { useTransition } from 'react';
import { toggleCustomerActive } from '@/app/dashboard/actions';

export function ToggleCustomerButton({ customerId, enabled, label }: { customerId: string; enabled: boolean; label: string }) {
  const [isPending, startTransition] = useTransition();

  return (
    <button
      onClick={() => startTransition(async () => toggleCustomerActive(customerId, enabled))}
      disabled={isPending}
      className="rounded-lg border border-slate-300 px-3 py-1.5 hover:bg-slate-50 disabled:opacity-60"
    >
      {isPending ? 'Guardando...' : label}
    </button>
  );
}
