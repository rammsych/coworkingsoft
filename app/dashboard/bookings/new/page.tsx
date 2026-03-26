import { createBooking } from '@/app/dashboard/actions';
import { BookingForm } from '@/components/booking-form';
import { PageHeader } from '@/components/ui';
import { prisma } from '@/lib/prisma';

export default async function NewBookingPage() {
  const [rooms, customers] = await Promise.all([
    prisma.room.findMany({ where: { isActive: true }, orderBy: { name: 'asc' } }),
    prisma.customer.findMany({ where: { isActive: true }, orderBy: { firstName: 'asc' } })
  ]);

  return (
    <div className="space-y-6">
      <PageHeader title="Nuevo arriendo" description="Registra el arriendo de una sala para un cliente." />
      <BookingForm action={createBooking} rooms={rooms} customers={customers} />
    </div>
  );
}
