import { Room, RoomStatus } from '@prisma/client';
import { PrimaryButton, SecondaryLink, Card } from '@/components/ui';

export function RoomForm({
  action,
  room
}: {
  action: (formData: FormData) => void;
  room?: Room;
}) {
  return (
    <Card>
      <form action={action} className="grid gap-4 md:grid-cols-2">
        <div>
          <label htmlFor="name">Nombre</label>
          <input id="name" name="name" defaultValue={room?.name} required />
        </div>
        <div>
          <label htmlFor="location">Ubicación</label>
          <input id="location" name="location" defaultValue={room?.location ?? ''} placeholder="Piso 1" />
        </div>
        <div>
          <label htmlFor="capacity">Capacidad</label>
          <input id="capacity" name="capacity" type="number" min="1" defaultValue={room?.capacity ?? 4} required />
        </div>
        <div>
          <label htmlFor="hourlyRate">Tarifa por hora (CLP)</label>
          <input id="hourlyRate" name="hourlyRate" type="number" min="1" defaultValue={room ? Number(room.hourlyRate) : 15000} required />
        </div>
        <div className="md:col-span-2">
          <label htmlFor="amenities">Amenities</label>
          <input
            id="amenities"
            name="amenities"
            defaultValue={room?.amenities.join(', ')}
            placeholder="WiFi, TV, Pizarra"
          />
        </div>
        <div>
          <label htmlFor="imageUrl">Imagen (URL)</label>
          <input id="imageUrl" name="imageUrl" defaultValue={room?.imageUrl ?? ''} placeholder="https://..." />
        </div>
        <div>
          <label htmlFor="status">Estado</label>
          <select id="status" name="status" defaultValue={room?.status ?? RoomStatus.AVAILABLE}>
            <option value={RoomStatus.AVAILABLE}>Disponible</option>
            <option value={RoomStatus.MAINTENANCE}>Mantenimiento</option>
            <option value={RoomStatus.DISABLED}>Inhabilitada</option>
          </select>
        </div>
        <div className="md:col-span-2">
          <label htmlFor="description">Descripción</label>
          <textarea id="description" name="description" rows={4} defaultValue={room?.description ?? ''} />
        </div>
        <div className="md:col-span-2 flex gap-3">
          <PrimaryButton type="submit">Guardar sala</PrimaryButton>
          <SecondaryLink href="/dashboard/rooms">Cancelar</SecondaryLink>
        </div>
      </form>
    </Card>
  );
}
