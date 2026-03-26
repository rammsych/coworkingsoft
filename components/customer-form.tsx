import { Customer } from '@prisma/client';
import { Card, PrimaryButton, SecondaryLink } from '@/components/ui';

export function CustomerForm({
  action,
  customer
}: {
  action: (formData: FormData) => void;
  customer?: Customer;
}) {
  return (
    <Card>
      <form action={action} className="grid gap-4 md:grid-cols-2">
        <div>
          <label htmlFor="firstName">Nombre</label>
          <input id="firstName" name="firstName" defaultValue={customer?.firstName} required />
        </div>
        <div>
          <label htmlFor="lastName">Apellido</label>
          <input id="lastName" name="lastName" defaultValue={customer?.lastName} required />
        </div>
        <div>
          <label htmlFor="email">Correo</label>
          <input id="email" name="email" type="email" defaultValue={customer?.email} required />
        </div>
        <div>
          <label htmlFor="phone">Teléfono</label>
          <input id="phone" name="phone" defaultValue={customer?.phone ?? ''} />
        </div>
        <div>
          <label htmlFor="company">Empresa</label>
          <input id="company" name="company" defaultValue={customer?.company ?? ''} />
        </div>
        <div>
          <label htmlFor="documentId">Documento</label>
          <input id="documentId" name="documentId" defaultValue={customer?.documentId ?? ''} />
        </div>
        <div className="md:col-span-2">
          <label htmlFor="notes">Notas</label>
          <textarea id="notes" name="notes" rows={4} defaultValue={customer?.notes ?? ''} />
        </div>
        <div className="md:col-span-2 flex gap-3">
          <PrimaryButton type="submit">Guardar cliente</PrimaryButton>
          <SecondaryLink href="/dashboard/customers">Cancelar</SecondaryLink>
        </div>
      </form>
    </Card>
  );
}
