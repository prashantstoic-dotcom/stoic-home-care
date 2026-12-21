import { getSeoPage } from '@/lib/supabase';
import { notFound, permanentRedirect } from 'next/navigation';

export default async function ProgrammaticCategoryRedirectPage({
  params,
}: {
  params: { category: string; slug: string };
}) {
  const pageData = await getSeoPage(params.slug);

  if (!pageData) {
    notFound();
  }

  permanentRedirect(`/service/${params.slug}`);
}
