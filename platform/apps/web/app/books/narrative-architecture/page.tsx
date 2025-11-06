import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'کتاب معماری روایت | محتوای تکمیلی',
  description: 'دسترسی به محتوای انحصاری، تمرین‌های خلاقانه، و فصل مخفی کتاب معماری روایت.',
};

const features = [
  {
    name: 'فصل ۱۶: هنر شکستن قوانین',
    description: 'فصل مخفی و ساختارشکنانه کتاب که فقط از طریق QR کد قابل دسترسی است.',
    href: '/books/narrative-architecture/secret/chapter-16',
    icon: '🔐',
  },
  {
    name: 'تمرین‌های خلاقانه',
    description: 'مجموعه‌ای از تمرین‌های تکمیلی در سطوح مختلف برای تعمیق یادگیری هر فصل.',
    href: '/books/narrative-architecture/workshops',
    icon: '🎨',
  },
  {
    name: 'تفسیر عمیق مثال‌ها',
    description: 'تحلیل و بررسی دقیق‌تر مثال‌های کلیدی استفاده شده در هر فصل از کتاب.',
    href: '/books/narrative-architecture/supplements?type=analysis',
    icon: '🔬',
  },
  {
    name: 'کتابخانه دیاگرام‌ها',
    description: 'نسخه‌های دیجیتال و باکیفیت تمام دیاگرام‌های کتاب، به همراه نسخه‌های خلاقانه‌تر.',
    href: '/books/narrative-architecture/diagrams',
    icon: '📊',
  },
];

export default function NarrativeArchitecturePage() {
  return (
    <div className="bg-white">
      <main>
        {/* Hero Section */}
        <div className="relative isolate overflow-hidden bg-gradient-to-b from-brand-light pt-14">
          <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-lg font-semibold leading-8 text-brand-primary">
                همراه دیجیتال کتاب
              </p>
              <h1 className="mt-2 text-4xl font-bold tracking-tight text-text-primary sm:text-6xl font-serif">
                معماری روایت
              </h1>
              <p className="mt-6 text-lg leading-8 text-text-secondary">
                به فضای دیجیتال کتاب خوش آمدید. در اینجا به محتوای تکمیلی، تمرین‌های انحصاری و فصل پنهان کتاب دسترسی خواهید داشت.
              </p>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="mx-auto mt-16 max-w-7xl px-6 sm:mt-20 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
              کاوش در محتوای تکمیلی
            </h2>
            <p className="mt-6 text-lg leading-8 text-text-secondary">
              هر بخش برای تعمیق درک شما از مفاهیم کتاب طراحی شده است.
            </p>
          </div>
          <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-6 sm:grid-cols-2 lg:mx-0 lg:max-w-none lg:grid-cols-2 lg:gap-8">
            {features.map((feature) => (
              <div
                key={feature.name}
                className="flex gap-x-6 rounded-xl bg-slate-50 p-8 ring-1 ring-inset ring-slate-200 hover:ring-brand-primary transition-all duration-300"
              >
                <div className="text-4xl leading-7 text-gray-400">{feature.icon}</div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold leading-7 text-text-primary">
                    <Link href={feature.href}>
                      <span className="absolute inset-0" aria-hidden="true" />
                      {feature.name}
                    </Link>
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-text-secondary">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}