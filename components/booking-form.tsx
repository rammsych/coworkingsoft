import { Customer, Room } from '@prisma/client';
import { Card, PrimaryButton, SecondaryLink } from '@/components/ui';

export function BookingForm({
  action,
  rooms,
  customers
}: {
  action: (formData: FormData) => void;
  rooms: Room[];
  customers: Customer[];
}) {
  return (
    <Card>
      <form action={action} className="grid gap-4 md:grid-cols-2">
        <div>
          <label htmlFor="roomId">Sala</label>
          <select id="roomId" name="roomId" required>
            <option value="">Selecciona una sala</option>
            {rooms.map((room) => (
              <option key={room.id} value={room.id}>
                {room.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="customerId">Cliente</label>
          <select id="customerId" name="customerId" required>
            <option value="">Selecciona un cliente</option>
            {customers.map((customer) => (
              <option key={customer.id} value={customer.id}>
                {customer.firstName} {customer.lastName}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="startAt">Inicio</label>
          <input id="startAt" name="startAt" type="datetime-local" required />
        </div>
        <div>
          <label htmlFor="endAt">Fin</label>
          <input id="endAt" name="endAt" type="datetime-local" required />
        </div>
        <div className="md:col-span-2">
          <label htmlFor="notes">Notas</label>
          <textarea id="notes" name="notes" rows={4} placeholder="Opcional" />
        </div>
        <div className="md:col-span-2 flex gap-3">
          <PrimaryButton type="submit">Crear arriendo</PrimaryButton>
          <SecondaryLink href="/dashboard/bookings">Cancelar</SecondaryLink>
        </div>
      </form>
    </Card>
  );
}
