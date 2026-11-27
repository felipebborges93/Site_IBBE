import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatNewsDate, getNewsBySlug, news } from "@/content/news";

interface NewsPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return news.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: NewsPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getNewsBySlug(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/noticias/${post.slug}` },
  };
}

export default async function NewsPostPage({ params }: NewsPageProps) {
  const { slug } = await params;
  const post = getNewsBySlug(slug);
  if (!post) notFound();

  return (
    <div className="bg-gelo-light pt-10 pb-20 min-h-screen">
      <article className="max-w-3xl mx-auto px-6 lg:px-12">
        <Link
          href="/noticias"
          className="inline-flex items-center min-h-[44px] py-2 text-xs sm:text-sm font-bold text-cobalto hover:text-marinho uppercase tracking-wider"
        >
          &larr; Todas as notícias
        </Link>
        <header className="mt-6 mb-8 border-b border-marinho/15 pb-8">
          <p className="text-xs font-bold text-cobalto uppercase tracking-widest">{formatNewsDate(post.date)}</p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-marinho tracking-tight leading-tight mt-2">
            {post.title}
          </h1>
        </header>
        <div className="space-y-5 text-base sm:text-lg text-marinho/85 leading-relaxed">
          {post.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </article>
    </div>
  );
}
