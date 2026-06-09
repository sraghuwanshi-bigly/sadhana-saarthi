import { PagePlaceholder } from "@/components/shared/PagePlaceholder";

type TeacherProfilePageProps = {
  params: Promise<{ id: string }>;
};

export default async function TeacherProfilePage({ params }: TeacherProfilePageProps) {
  const { id } = await params;

  return (
    <PagePlaceholder
      title="Teacher Profile"
      description={`Profile for teacher ${id}. Coming in Day 8.`}
    />
  );
}
