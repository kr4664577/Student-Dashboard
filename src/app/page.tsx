import { getCourses } from '@/lib/supabase';
import { DashboardContainer } from '@/components/DashboardContainer';

// Force dynamic rendering to query fresh database content
export const revalidate = 0;

export default async function Home() {
  const { data: courses, error, isFallback } = await getCourses();

  return (
    <DashboardContainer
      initialCourses={courses}
      supabaseError={error}
      isFallback={isFallback}
    />
  );
}
