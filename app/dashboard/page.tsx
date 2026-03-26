import { prisma } from '@/lib/prisma';
import { PageHeader, Card, Badge } from '@/components/ui';
import { currency } from '@/lib/utils';

export default async function DashboardPage() {
  const [rooms, activeRooms, customers, bookings] = await Promise.all([
    prisma.room.count(),
    prisma.room.count({ where: { isActive: true } }),
    prisma.customer.count({ where: { isActive: true } }),
    prisma.booking.findMany({
      take: 5,
      orderBy: { startAt: 'asc' },
      where: { status: 'CONFIRMED' },
      include: { room: true, customer: true }
    })
  ]);

  return (
    <div className="space-y-6">
      <PageHeader title="Panel administrador" description="Resumen rápido del coworking." />

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <p className="text-sm text-slate-500">Salas registradas</p>
          <p className="mt-2 text-3xl font-bold">{rooms}</p>
          <p className="mt-2 text-sm text-slate-500">{activeRooms} activas</p>
        </Card>
        <Card>
          <p className="text-sm text-slate-500">Clientes</p>
          <p className="mt-2 text-3xl font-bold">{customers}</p>
          <p className="mt-2 text-sm text-slate-500">Base actual de clientes</p>
        </Card>
        <Card>
          <p className="text-sm text-slate-500">Próximos arriendos</p>
          <p className="mt-2 text-3xl font-bold">{bookings.length}</p>
          <p className="mt-2 text-sm text-slate-500">Confirmados</p>
        </Card>
      </div>

      <Card>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold">Próximas reservas</h2>
        </div>
        <div className="space-y-3">
          {bookings.length === 0 ? (
            <p className="text-sm text-slate-500">No hay reservas próximas.</p>
          ) : (
            bookings.map((booking) => (
              <div key={booking.id} className="rounded-2xl border border-slate-200 p-4">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="font-semibold">{booking.room.name}</p>
                    <p className="text-sm text-slate-500">
                      {booking.customer.firstName} {booking.customer.lastName}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge tone="green">Confirmada</Badge>
                    <span className="text-sm text-slate-600">{currency(booking.totalAmount.toNumber())}</span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </Card>
    </div>
  );
}
