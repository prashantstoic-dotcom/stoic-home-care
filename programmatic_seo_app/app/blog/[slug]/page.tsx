import { getBlogPost, getLinkDictionary } from '@/lib/supabase';
import { AutoLinker } from '@/lib/autolinker';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import {
  Calendar,
  UserCheck,
  ChevronRight,
  Phone,
  MessageCircle,
  ArrowLeft,
} from 'lucide-react';

export const revalidate = 3600;

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const blog = await getBlogPost(params.slug);
  if (!blog) return { title: 'Blog Not Found' };

  const publishedDate = new Date(blog.published_at || Date.now()).toISOString();

  return {
    title: `${blog.title} | Stoic Home Care`,
    description: blog.excerpt || '',
    alternates: { canonical: `/blog/${params.slug}` },
    openGraph: {
      title: `${blog.title} | Stoic Home Care`,
      description: blog.excerpt || '',
      type: 'article',
      publishedTime: publishedDate,
      authors: [blog.author || 'Stoic Experts'],
      images: [
        {
          url: blog.image_url || '/images/carousel-1.avif',
          width: 1200,
          height: 630,
          alt: blog.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${blog.title} | Stoic Home Care`,
      description: blog.excerpt || '',
      images: [blog.image_url || '/images/carousel-1.avif'],
    },
  };
}

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
  const blog = await getBlogPost(params.slug);
  if (!blog) {
    notFound();
  }

  const publishedDate = new Date(blog.published_at || Date.now());
  const customSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: blog.title,
    description: blog.excerpt,
    author: {
      '@type': 'Person',
      name: blog.author || 'Stoic Experts',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Stoic Home Care',
      logo: {
        '@type': 'ImageObject',
        url: 'https://stoiccare.in/images/logo.png',
      },
    },
    datePublished: publishedDate.toISOString(),
  };

  let rawContent = blog.content || '<p>Content is being updated.</p>';
  rawContent = AutoLinker.optimizeImages(rawContent, blog.title);
  const dictionary = await getLinkDictionary();
  const linkedHtml = AutoLinker.linkify(rawContent, dictionary);

  const formattedDate = publishedDate.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  const authorName = blog.author || 'Stoic Experts';
  const authorSlug = authorName.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(customSchema) }} />

      {/* ══ HERO ══ */}
      <header
        className="w-full bg-gradient-to-br from-[#0f2240] via-[#1a3a6b] to-[#1a3a6b] text-white py-12 md:py-20 relative overflow-hidden mt-[76px]"
        aria-label="Blog Post Hero"
      >
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#4ecdc4]/10 blur-[90px] rounded-full pointer-events-none" aria-hidden="true"></div>
        <div className="container mx-auto px-4 relative z-10 text-center max-w-4xl">
          <div className="inline-flex flex-wrap items-center justify-center gap-4 text-sm text-blue-100 bg-white/10 px-4 py-1.5 rounded-full border border-white/15 mb-5">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-[#4ecdc4]" /> {formattedDate}
            </span>
            <span className="opacity-40">|</span>
            <Link
              href={`/author/${authorSlug}`}
              className="inline-flex items-center gap-1.5 hover:text-[#4ecdc4] transition-colors"
            >
              <UserCheck className="w-4 h-4 text-[#4ecdc4]" /> By {authorName}
            </Link>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight text-white">
            {blog.title}
          </h1>
        </div>
      </header>

      {/* ══ ARTICLE BODY ══ */}
      <section className="py-12 lg:py-16 bg-[#f8fbff]">
        <div className="container mx-auto px-4">
          <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-sm text-[#6b82a3] max-w-4xl mx-auto">
            <Link href="/" className="hover:text-[#1a3a6b] font-medium transition-colors">
              Home
            </Link>
            <ChevronRight className="w-4 h-4 text-gray-400 shrink-0" />
            <Link href="/blog" className="hover:text-[#1a3a6b] font-medium transition-colors">
              Blog
            </Link>
            <ChevronRight className="w-4 h-4 text-gray-400 shrink-0" />
            <span className="font-semibold text-[#0f2240]" aria-current="page">
              {blog.title}
            </span>
          </nav>

          <div className="max-w-4xl mx-auto space-y-8">
            <article className="blog-content-block bg-white p-6 sm:p-10 md:p-12 rounded-3xl shadow-md border border-[#e2e8f0]">
              <div dangerouslySetInnerHTML={{ __html: linkedHtml }} />
            </article>

            {/* Consultation Strip */}
            <div className="bg-gradient-to-r from-[#1a3a6b] to-[#2196d3] rounded-3xl p-6 sm:p-8 text-white shadow-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div>
                <h2 className="text-2xl font-extrabold text-white mb-2">
                  Need Trained Home Care Staff for Your Family?
                </h2>
                <p className="text-blue-100 text-sm sm:text-base">
                  Speak with our care coordinators for 12-hour &amp; 24-hour attendants, nurses, and equipment rentals.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <a
                  href={`https://wa.me/917668232867?text=${encodeURIComponent(`Hello Stoic Home Care, I read "${blog.title}" and need home care support.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#25D366] text-white font-bold text-sm shadow-md hover:bg-[#20ba59] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" /> WhatsApp
                </a>
                <a
                  href="tel:+917668232867"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white text-[#1a3a6b] font-bold text-sm shadow-md hover:bg-gray-50 transition-colors"
                >
                  <Phone className="w-4 h-4" /> Call Now
                </a>
              </div>
            </div>

            <div>
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#1a3a6b] hover:text-[#2196d3] transition-colors"
              >
                <ArrowLeft className="w-4 h-4" /> Back to All Articles
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
