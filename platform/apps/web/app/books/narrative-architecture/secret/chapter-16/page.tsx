import type { Metadata } from 'next';
import { client } from '@/lib/sanity'; // We will create this file later
import { notFound } from 'next/navigation';
import { PortableText } from '@portabletext/react';

// We assume a GROQ query to fetch the chapter 16 content
const CHAPTER_16_QUERY = `*[_type == "chapter16" && defined(slug.current)][0]`;

interface Chapter16 {
  title: string;
  subtitle?: string;
  content: any[];
}

export const metadata: Metadata = {
  title: 'فصل ۱۶: هنر شکستن قوانین',
  description: 'فصل مخفی و انحصاری کتاب معماری روایت.',
  // Prevent search engines from indexing this page
  robots: {
    index: false,
    follow: false,
  },
};

// This function will be uncommented when Sanity client is configured
async function getChapter16Content() {
  // const data = await client.fetch<Chapter16 | null>(CHAPTER_16_QUERY);
  // return data;

  // --- Placeholder Data ---
  return {
    title: 'فصل شانزدهم: هنر شکستن قوانین',
    subtitle: 'وقتی اصول را آموختید، زمان آن است که بدانید چگونه آنها را بشکنید.',
    content: [
      { _type: 'block', style: 'h2', children: [{ _type: 'span', text: 'مقدمه‌ای بر ساختارشکنی' }] },
      { _type: 'block', style: 'normal', children: [{ _type: 'span', text: 'در پانزده فصل گذشته، ما با هم چارچوب‌ها، قوانین و اصول ساخت یک روایت قدرتمند را آموختیم. اما هنر واقعی در دانستن این است که چه زمانی و چگونه این قوانین را بشکنیم.' }] },
      { _type: 'block', style: 'blockquote', children: [{ _type: 'span', text: 'یک استادکار واقعی، نه تنها ابزارهای خود را می‌شناسد، بلکه می‌داند چه زمانی باید آنها را کنار بگذارد.' }] },
    ],
  };
  // --- End of Placeholder Data ---
}

export default async function SecretChapterPage() {
  const chapter = await getChapter16Content();

  if (!chapter) {
    notFound();
  }

  return (
    <article className="mx-auto max-w-3xl px-6 py-24 sm:py-32 lg:px-8">
      <header className="text-center mb-16">
        <p className="text-base font-semibold leading-7 text-brand-primary">فصل مخفی</p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight text-white sm:text-5xl">
          {chapter.title}
        </h1>
        {chapter.subtitle && (
          <p className="mt-6 text-xl leading-8 text-slate-400">{chapter.subtitle}</p>
        )}
      </header>

      <div className="prose prose-invert prose-lg max-w-none">
        <PortableText value={chapter.content} />
      </div>

      <footer className="mt-20 border-t border-white/10 pt-8 text-center">
        <p className="text-sm text-slate-500">
          این محتوا بخشی از اکوسیستم دیجیتال کتاب "معماری روایت" است.
        </p>
      </footer>
    </article>
  );
}

// Revalidate this page every hour to ensure content updates are reflected
export const revalidate = 3600;