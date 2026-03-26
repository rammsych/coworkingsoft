import Link from 'next/link';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { prisma } from '@/lib/prisma';
import { Badge, Card, PageHeader } from '@/components/ui';
import { currency } from '@/lib/utils';
import { CancelBookingButton } from '@/components/cancel-booking-button';

export default async function BookingsPage() {
  const bookings = await prisma.booking.findMany({
    include: { room: true, customer: true },
    orderBy: { startAt: 'desc' }
  });

  return (
    <div className="space-y-6">
      <PageHeader
        title="Arriendos"
        description="Crea reservas y controla disponibilidad."
        action={
          <Link href="/dashboard/bookings/new" className="rounded-xl bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-700">
            Nuevo arriendo
          </Link>
        }
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {bookings.map((booking) => (
          <Card key={booking.id}>
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-semibold">{booking.room.name}</h3>
                <p className="text-sm text-slate-500">
                  {booking.customer.firstName} {booking.customer.lastName}
                </p>
              </div>
              <Badge tone={booking.status === 'CONFIRMED' ? 'green' : booking.status === 'CANCELLED' ? 'red' : 'default'}>
                {booking.status}
              </Badge>
            </div>
            <div className="mt-4 space-y-1 text-sm text-slate-600">
              <p><strong>Inicio:</strong> {format(booking.startAt, 'dd MMM yyyy HH:mm', { locale: es })}</p>
              <p><strong>Fin:</strong> {format(booking.endAt, 'dd MMM yyyy HH:mm', { locale: es })}</p>
              <p><strong>Total:</strong> {currency(booking.totalAmount.toNumber())}</p>
            </div>
            {booking.status === 'CONFIRMED' ? (
              <div className="mt-4">
                <CancelBookingButton bookingId={booking.id} />
              </div>
            ) : null}
          </Card>
        ))}
      </div>
    </div>
  );
}
