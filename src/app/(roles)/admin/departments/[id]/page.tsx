import DepartmentDetailClient from './DepartmentDetailClient';

export default async function DepartmentDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  
  return (
    <div className="container mx-auto px-4 py-8">
      <DepartmentDetailClient id={Number(id)} />
    </div>
  );
}
