'use client';

import { useTransition } from 'react';
import { toggleRoomActive } from '@/app/dashboard/actions';

export function ToggleRoomButton({ roomId, enabled, label }: { roomId: string; enabled: boolean; label: string }) {
  const [isPending, startTransition] = useTransition();

  return (
    <button
      onClick={() => startTransition(async () => toggleRoomActive(roomId, enabled))}
      disabled={isPending}
      className="rounded-lg border border-slate-300 px-3 py-1.5 hover:bg-slate-50 disabled:opacity-60"
    >
      {isPending ? 'Guardando...' : label}
    </button>
  );
}
