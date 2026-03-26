import { notFound } from 'next/navigation';
import { updateCustomer } from '@/app/dashboard/actions';
import { CustomerForm } from '@/components/customer-form';
import { PageHeader } from '@/components/ui';
import { prisma } from '@/lib/prisma';

export default async function EditCustomerPage({ params }: { params: { id: string } }) {
  const customer = await prisma.customer.findUnique({ where: { id: params.id } });

  if (!customer) {
    notFound();
  }

  const action = updateCustomer.bind(null, customer.id);

  return (
    <div className="space-y-6">
      <PageHeader title="Editar cliente" description="Actualiza los datos del cliente." />
      <CustomerForm action={action} customer={customer} />
    </div>
  );
}
