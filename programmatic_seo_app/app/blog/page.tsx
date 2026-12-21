import { getBlogPosts } from '@/lib/supabase';
import Link from 'next/link';
import { BookOpen, Calendar, ChevronRight, ArrowRight, PenTool } from 'lucide-react';

export const revalidate = 3600;

export const metadata = {
  title: 'Knowledge Base & Health Tips | Stoic Home Care',
  description:
    'Read expert articles on home healthcare, medical equipment guides, and caregiving tips from Stoic Home Care professionals.',
  alternates: { canonical: '/blog' },
};

export default async function BlogHubPage() {
  const blogs = await getBlogPosts();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Knowledge Base & Health Tips | Stoic Home Care',
    description:
      'Read expert articles on home healthcare, medical equipment guides, and caregiving tips from Stoic Home Care professionals.',
    url: 'https://stoiccare.in/blog',
    hasPart: (blogs || []).map((blog: any) => ({
      '@type': 'BlogPosting',
      headline: blog.title,
      url: `https://stoiccare.in/blog/${blog.slug}`,
      datePublished: blog.published_at || new Date().toISOString(),
      description: blog.excerpt,
      author: {
        '@type': 'Person',
        name: blog.author || 'Stoic Experts',
      },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* ══ BLOG HERO ══ */}
      <header
        className="w-full bg-gradient-to-br from-[#0f2240] via-[#1a3a6b] to-[#1a3a6b] text-white py-12 md:py-20 relative overflow-hidden mt-[76px]"
        aria-label="Blog Hero"
      >
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#4ecdc4]/10 blur-[90px] rounded-full pointer-events-none" aria-hidden="true"></div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <div className="inline-flex items-center text-sm font-bold text-[#4ecdc4] uppercase tracking-wider mb-4 bg-white/10 px-4 py-1.5 rounded-full border border-white/20">
            <BookOpen className="w-4 h-4 mr-2" /> Caregiver Guides &amp; Health Tips
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-6xl font-extrabold mb-4 leading-tight text-white">
            Knowledge Base &amp; <span className="text-[#4ecdc4]">Insights</span>
          </h1>
          <p className="text-lg md:text-xl text-blue-100 max-w-2xl mx-auto">
            Expert advice, health tips, and practical guides for better home care.
          </p>
        </div>
      </header>

      {/* ══ ARTICLES GRID ══ */}
      <section className="py-16 bg-[#f8fbff]">
        <div className="container mx-auto px-4">
          <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-sm text-[#6b82a3]">
            <Link href="/" className="hover:text-[#1a3a6b] font-medium transition-colors">
              Home
            </Link>
            <ChevronRight className="w-4 h-4 text-gray-400 shrink-0" />
            <span className="font-semibold text-[#0f2240]" aria-current="page">
              Blog
            </span>
          </nav>

          {!blogs || blogs.length === 0 ? (
            <div className="bg-white rounded-3xl p-10 text-center shadow-sm border border-[#e2e8f0] max-w-2xl mx-auto">
              <PenTool className="w-10 h-10 text-[#0CB8C9] mx-auto mb-3" />
              <h2 className="text-2xl font-bold text-[#0f2240] mb-2">
                Our knowledge base is currently being updated.
              </h2>
              <p className="text-[#6b82a3]">
                Check back soon for expert articles and home care tips.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {blogs.map((blog: any) => {
                const date = new Date(blog.published_at || Date.now());
                const formattedDate = date.toLocaleDateString('en-US', {
                  month: 'short',
                  day: '2-digit',
                  year: 'numeric',
                });

                return (
                  <article
                    key={blog.slug}
                    className="bg-white rounded-2xl p-6 shadow-md border border-[#e2e8f0] hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
                  >
                    <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6b82a3] mb-3">
                      <Calendar className="w-3.5 h-3.5 text-[#0CB8C9]" /> {formattedDate}
                    </div>
                    <h2 className="text-xl font-bold text-[#0f2240] mb-3 leading-snug">
                      <Link href={`/blog/${blog.slug}`} className="hover:text-[#2196d3] transition-colors">
                        {blog.title}
                      </Link>
                    </h2>
                    <p className="text-sm text-[#6b82a3] leading-relaxed mb-6 flex-grow line-clamp-3">
                      {blog.excerpt}
                    </p>
                    <div className="pt-4 border-t border-gray-100 flex items-center justify-between gap-3 mt-auto">
                      <span className="text-xs font-bold text-[#0CB8C9]">
                        By {blog.author || 'Stoic Experts'}
                      </span>
                      <Link
                        href={`/blog/${blog.slug}`}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#2196d3] text-[#1a3a6b] font-bold text-xs hover:bg-[#1a3a6b] hover:text-white hover:border-[#1a3a6b] transition-colors"
                      >
                        Read More <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
