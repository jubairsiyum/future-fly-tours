import { notFound } from "next/navigation";
import { CustomerProfile } from "@/components/admin/customer-profile";
import { customers } from "@/lib/data";

export function generateStaticParams() {
  return customers.map((c) => ({ id: c.id }));
}

export default async function CustomerDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const exists = customers.some((c) => c.id === id);
  if (!exists) notFound();

  return <CustomerProfile customerId={id} />;
}
