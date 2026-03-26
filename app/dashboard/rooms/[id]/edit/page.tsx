import { notFound } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import { PageHeader } from '@/components/ui';
import { RoomForm } from '@/components/room-form';
import { updateRoom } from '@/app/dashboard/actions';

export default async function EditRoomPage({ params }: { params: { id: string } }) {
  const room = await prisma.room.findUnique({ where: { id: params.id } });

  if (!room) {
    notFound();
  }

  const action = updateRoom.bind(null, room.id);

  return (
    <div className="space-y-6">
      <PageHeader title="Editar sala" description="Actualiza la información de la sala." />
      <RoomForm action={action} room={room} />
    </div>
  );
}
