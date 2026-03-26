import { PageHeader } from '@/components/ui';
import { RoomForm } from '@/components/room-form';
import { createRoom } from '@/app/dashboard/actions';

export default function NewRoomPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Nueva sala" description="Registra una sala para la operación del coworking." />
      <RoomForm action={createRoom} />
    </div>
  );
}
