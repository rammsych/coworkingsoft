import { createCustomer } from '@/app/dashboard/actions';
import { CustomerForm } from '@/components/customer-form';
import { PageHeader } from '@/components/ui';

export default function NewCustomerPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Nuevo cliente" description="Crea un cliente con la información esencial." />
      <CustomerForm action={createCustomer} />
    </div>
  );
}
