import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import { PageHeader, Card, Badge } from '@/components/ui';
import { currency } from '@/lib/utils';
import { ToggleRoomButton } from '@/components/toggle-room-button';

export default async function RoomsPage() {
  const rooms = await prisma.room.findMany({ orderBy: { createdAt: 'desc' } });

  return (
    <div className="space-y-6">
      <PageHeader
        title="Salas"
        description="Administra salas, tarifas y disponibilidad."
        action={
          <Link href="/dashboard/rooms/new" className="rounded-xl bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-700">
            Nueva sala
          </Link>
        }
      />

      <Card className="overflow-hidden p-0">
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="bg-slate-50 text-left text-slate-500">
              <tr>
                <th className="px-4 py-3 font-medium">Sala</th>
                <th className="px-4 py-3 font-medium">Capacidad</th>
                <th className="px-4 py-3 font-medium">Tarifa</th>
                <th className="px-4 py-3 font-medium">Estado</th>
                <th className="px-4 py-3 font-medium">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {rooms.map((room) => (
                <tr key={room.id} className="border-t border-slate-200">
                  <td className="px-4 py-4">
                    <p className="font-semibold">{room.name}</p>
                    <p className="text-slate-500">{room.location ?? 'Sin ubicación'}</p>
                  </td>
                  <td className="px-4 py-4">{room.capacity}</td>
                  <td className="px-4 py-4">{currency(room.hourlyRate.toNumber())}</td>
                  <td className="px-4 py-4">
                    {room.isActive ? (
                      <Badge tone={room.status === 'MAINTENANCE' ? 'yellow' : 'green'}>{room.status}</Badge>
                    ) : (
                      <Badge tone="red">DISABLED</Badge>
                    )}
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex flex-wrap gap-2">
                      <Link href={`/dashboard/rooms/${room.id}/edit`} className="rounded-lg border border-slate-300 px-3 py-1.5 hover:bg-slate-50">
                        Editar
                      </Link>
                      <ToggleRoomButton roomId={room.id} enabled={!room.isActive} label={room.isActive ? 'Inhabilitar' : 'Habilitar'} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
