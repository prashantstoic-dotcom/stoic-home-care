import { getAuthorBySlug } from '@/lib/supabase';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Stethoscope, ChevronRight, ArrowRight, ShieldCheck } from 'lucide-react';

export const revalidate = 3600;

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const author = await getAuthorBySlug(params.slug);
  if (!author) return { title: 'Author Not Found' };

  return {
    title: `${author.name} | Expert Profiles | Stoic Home Care`,
    description:
      author.bio || `Learn more about ${author.name}, a certified medical expert at Stoic Home Care.`,
    alternates: { canonical: `/author/${params.slug}` },
  };
}

export default async function AuthorProfilePage({ params }: { params: { slug: string } }) {
  const author = await getAuthorBySlug(params.slug);
  if (!author) {
    notFound();
  }

  const jobTitle = author.qualifications || author.role || 'Certified Medical Expert';

  const customSchema = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    mainEntity: {
      '@type': 'Person',
      name: author.name,
      jobTitle,
      worksFor: {
        '@type': 'Organization',
        name: 'Stoic Home Care',
      },
      description: author.bio || '',
    },
  };

  const initial = author.name ? author.name.charAt(0).toUpperCase() : 'S';

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(customSchema) }} />

      {/* ══ AUTHOR HERO ══ */}
      <header
        className="w-full bg-gradient-to-br from-[#0f2240] via-[#1a3a6b] to-[#1a3a6b] text-white py-12 md:py-20 relative overflow-hidden mt-[76px]"
        aria-label="Author Profile Hero"
      >
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#4ecdc4]/10 blur-[90px] rounded-full pointer-events-none" aria-hidden="true"></div>
        <div className="container mx-auto px-4 relative z-10 text-center max-w-3xl">
          <div className="w-24 h-24 rounded-full bg-white text-[#0CB8C9] flex items-center justify-center font-extrabold text-4xl mx-auto mb-5 shadow-xl">
            {initial}
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-3 text-white">
            {author.name}
          </h1>
          <div className="inline-flex items-center gap-2 text-sm font-bold text-[#4ecdc4] bg-white/10 px-4 py-1.5 rounded-full border border-white/20">
            <Stethoscope className="w-4 h-4" /> {jobTitle}
          </div>
        </div>
      </header>

      {/* ══ AUTHOR BIO ══ */}
      <section className="py-16 bg-[#f8fbff]">
        <div className="container mx-auto px-4">
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex flex-wrap items-center justify-center gap-2 text-sm text-[#6b82a3]"
          >
            <Link href="/" className="hover:text-[#1a3a6b] font-medium transition-colors">
              Home
            </Link>
            <ChevronRight className="w-4 h-4 text-gray-400 shrink-0" />
            <Link href="/blog" className="hover:text-[#1a3a6b] font-medium transition-colors">
              Blog
            </Link>
            <ChevronRight className="w-4 h-4 text-gray-400 shrink-0" />
            <span className="font-semibold text-[#0f2240]" aria-current="page">
              {author.name}
            </span>
          </nav>

          <div className="max-w-3xl mx-auto bg-white rounded-3xl p-8 sm:p-10 shadow-md border border-[#e2e8f0] text-center">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full mb-4">
              <ShieldCheck className="w-4 h-4" /> Verified Stoic Contributor
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0f2240] mb-4">
              About {author.name}
            </h2>
            <p className="text-lg text-[#354a6b] leading-relaxed mb-8">
              {author.bio || 'This author has not provided a bio yet.'}
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold text-white bg-gradient-to-r from-[#1a3a6b] to-[#2196d3] shadow-md hover:opacity-95 transition-opacity"
              >
                Read Articles <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold text-[#1a3a6b] border border-[#e2e8f0] bg-[#f8fbff] hover:border-[#2196d3] transition-colors"
              >
                Explore Home Care Services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
