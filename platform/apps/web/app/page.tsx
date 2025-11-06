export default function HomePage() {
  return (
    <div className="container-custom py-16 sm:py-24">
      <section className="text-center">
        <h1 className="text-4xl font-bold tracking-tight text-text-primary sm:text-6xl font-serif">
          اکوسیستم ادبیات
        </h1>
        <p className="mt-6 text-lg leading-8 text-text-secondary">
          بستری مدرن برای خلق، اکتشاف و تعامل با دنیای روایت.
        </p>
        <div className="mt-10 flex items-center justify-center gap-x-6">
          <a
            href="/books/narrative-architecture"
            className="rounded-md bg-brand-primary px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-brand-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
          >
            ورود به بخش کتاب
          </a>
          <a href="/articles" className="text-sm font-semibold leading-6 text-text-primary">
            مشاهده مقالات <span aria-hidden="true">→</span>
          </a>
        </div>
      </section>

      <section className="mt-20">
        <h2 className="text-2xl font-bold text-center text-text-primary mb-10">ویژگی‌های پلتفرم</h2>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {/* Feature Card 1 */}
          <div className="rounded-lg border bg-white p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-brand-primary">محتوای تکمیلی</h3>
            <p className="mt-2 text-sm text-text-secondary">
              به تفسیر مثال‌ها، تمرین‌های خلاقانه و محتوای انحصاری کتاب "معماری روایت" دسترسی پیدا کنید.
            </p>
          </div>

          {/* Feature Card 2 */}
          <div className="rounded-lg border bg-white p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-brand-primary">مقالات و پادکست‌ها</h3>
            <p className="mt-2 text-sm text-text-secondary">
              مجموعه‌ای از مقالات عمیق و پادکست‌های جذاب در حوزه ادبیات و روایت‌شناسی را کاوش کنید.
            </p>
          </div>

          {/* Feature Card 3 */}
          <div className="rounded-lg border bg-white p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-brand-primary">انجمن و گفتگو</h3>
            <p className="mt-2 text-sm text-text-secondary">
              با دیگر علاقه‌مندان به ادبیات ارتباط برقرار کرده، تمرین‌های خود را به اشتراک بگذارید و گفتگو کنید.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}