'use client';

import { useTransition } from 'react';
import { cancelBooking } from '@/app/dashboard/actions';

export function CancelBookingButton({ bookingId }: { bookingId: string }) {
  const [isPending, startTransition] = useTransition();

  return (
    <button
      onClick={() => startTransition(async () => cancelBooking(bookingId))}
      disabled={isPending}
      className="rounded-xl border border-rose-300 px-3 py-2 text-sm font-medium text-rose-700 hover:bg-rose-50 disabled:opacity-60"
    >
      {isPending ? 'Cancelando...' : 'Cancelar reserva'}
    </button>
  );
}
