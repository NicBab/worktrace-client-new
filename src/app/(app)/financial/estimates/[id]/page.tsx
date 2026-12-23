import { EstimatesWorkspace } from "@/features/estimates/components/EstimatesWorkspace";

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <EstimatesWorkspace estimateId={id} />;
}
