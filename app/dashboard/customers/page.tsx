import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import { Badge, Card, PageHeader } from '@/components/ui';
import { ToggleCustomerButton } from '@/components/toggle-customer-button';

export default async function CustomersPage() {
  const customers = await prisma.customer.findMany({ orderBy: { createdAt: 'desc' } });

  return (
    <div className="space-y-6">
      <PageHeader
        title="Clientes"
        description="Registro simple de clientes para arrendar salas."
        action={
          <Link href="/dashboard/customers/new" className="rounded-xl bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-700">
            Nuevo cliente
          </Link>
        }
      />

      <Card className="overflow-hidden p-0">
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="bg-slate-50 text-left text-slate-500">
              <tr>
                <th className="px-4 py-3 font-medium">Cliente</th>
                <th className="px-4 py-3 font-medium">Contacto</th>
                <th className="px-4 py-3 font-medium">Empresa</th>
                <th className="px-4 py-3 font-medium">Estado</th>
                <th className="px-4 py-3 font-medium">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {customers.map((customer) => (
                <tr key={customer.id} className="border-t border-slate-200">
                  <td className="px-4 py-4">
                    <p className="font-semibold">
                      {customer.firstName} {customer.lastName}
                    </p>
                    <p className="text-slate-500">{customer.documentId ?? 'Sin documento'}</p>
                  </td>
                  <td className="px-4 py-4">
                    <p>{customer.email}</p>
                    <p className="text-slate-500">{customer.phone ?? 'Sin teléfono'}</p>
                  </td>
                  <td className="px-4 py-4">{customer.company ?? '—'}</td>
                  <td className="px-4 py-4">
                    <Badge tone={customer.isActive ? 'green' : 'red'}>{customer.isActive ? 'Activo' : 'Inactivo'}</Badge>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex flex-wrap gap-2">
                      <Link href={`/dashboard/customers/${customer.id}/edit`} className="rounded-lg border border-slate-300 px-3 py-1.5 hover:bg-slate-50">
                        Editar
                      </Link>
                      <ToggleCustomerButton customerId={customer.id} enabled={!customer.isActive} label={customer.isActive ? 'Desactivar' : 'Activar'} />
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
