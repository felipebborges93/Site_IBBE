import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/ui/PageShell";
import { formatNewsDate, news } from "@/content/news";

export const metadata: Metadata = {
  title: "Notícias",
  description: "Novidades, avisos e histórias da Igreja Batista Bethel em Resende (RJ).",
  alternates: { canonical: "/noticias" },
};

export default function NoticiasPage() {
  const posts = [...news].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <PageShell
      eyebrow="Notícias"
      title="O que está"
      accent="acontecendo."
      intro="Avisos, novidades e histórias da vida da igreja em Vila Isabel."
    >
      <ul className="space-y-6">
        {posts.map((post) => (
          <li key={post.slug} className="p-6 sm:p-8 rounded-2xl bg-white border border-marinho/10 shadow-xs">
            <p className="text-xs font-bold text-cobalto uppercase tracking-widest">{formatNewsDate(post.date)}</p>
            <h2 className="text-xl sm:text-2xl font-extrabold text-marinho mt-1 mb-2">
              <Link href={`/noticias/${post.slug}`} className="hover:text-cobalto">
                {post.title}
              </Link>
            </h2>
            <p className="text-sm sm:text-base text-marinho/80 leading-relaxed">{post.excerpt}</p>
            <Link
              href={`/noticias/${post.slug}`}
              className="mt-4 inline-flex items-center min-h-[44px] font-bold text-sm text-cobalto underline underline-offset-4 hover:text-marinho"
            >
              Ler notícia completa
            </Link>
          </li>
        ))}
      </ul>
    </PageShell>
  );
}
