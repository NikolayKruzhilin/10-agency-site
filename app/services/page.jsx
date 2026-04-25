import Link from 'next/link';

const services = [
  {
    num: '01',
    title: 'Веб-дизайн',
    price: 'от $2 500',
    desc: 'UI/UX-дизайн в Figma с фокусом на конверсию. Исследования, компонентные системы, интерактивные прототипы.',
    includes: ['Исследование и пользовательские сценарии', 'Хай-фай макеты в Figma', '2 раунда правок', 'Дизайн-система', 'Мобайл + десктоп'],
  },
  {
    num: '02',
    title: 'Веб-разработка',
    price: 'от $3 500',
    desc: 'Next.js + Tailwind CSS. Быстро, доступно, SEO-готово. 100 баллов Lighthouse — наша точка старта, не цель.',
    includes: ['Next.js 14 App Router', 'Интеграция CMS (Sanity/Contentful)', 'Деплой на Vercel', 'CI/CD пайплайн', 'Гарантия на баги 90 дней'],
  },
  {
    num: '03',
    title: 'Брендинг',
    price: 'от $1 800',
    desc: 'Логотип, цветовая палитра, типографика и гайдлайны. Бренд-системы, которые масштабируются.',
    includes: ['Логотип (3 концепции)', 'Бренд-гайдлайн PDF', 'Цвет и типографика', 'Kit для соцсетей', 'Набор иконок'],
  },
  {
    num: '04',
    title: 'SEO и реклама',
    price: 'от $900/мес',
    desc: 'Семантика, технические аудиты, контент-брифы и ежемесячные отчёты. Органический рост, который накапливается.',
    includes: ['Технический SEO-аудит', 'Исследование ключевых слов', 'Оптимизация на странице', 'Ежемесячные отчёты', 'Core Web Vitals'],
  },
  {
    num: '05',
    title: 'Мобильные приложения',
    price: 'от $8 000',
    desc: 'React Native для iOS и Android. Одна кодовая база, нативная производительность, публикация в App Store включена.',
    includes: ['React Native', 'iOS и Android', 'Push-уведомления', 'Публикация в App Store', 'Поддержка 60 дней после запуска'],
  },
  {
    num: '06',
    title: 'AI-интеграция',
    price: 'от $2 000',
    desc: 'Встраиваем GPT-4, Claude или open-source LLM в ваш продукт. RAG-пайплайны, чат-боты, обработка документов.',
    includes: ['Интеграция LLM', 'RAG-пайплайны', 'Кастомные промпты', 'Абстрактный API-слой', 'Мониторинг использования'],
  },
];

export const metadata = {
  title: 'Услуги — Nova Agency',
  description: 'Веб-дизайн, разработка, брендинг и AI-интеграция от Nova Agency.',
};

export default function Services() {
  return (
    <section className="pt-32 nova-section">
      <div className="max-w-7xl mx-auto px-5 lg:px-10">
        <div className="text-center mb-16">
          <p className="text-xs font-bold text-nova-violet uppercase tracking-widest mb-3">Услуги</p>
          <h1 className="text-4xl md:text-5xl font-display font-extrabold mb-4">Что мы предлагаем</h1>
          <p className="text-nova-muted text-lg max-w-xl mx-auto">
            Полный стек цифровых услуг, выполняемых командой сеньор-специалистов.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
          {services.map((s) => (
            <div key={s.title} className="bg-glass border-glass rounded-2xl p-8 flex flex-col gap-5 hover:border-nova-violet/50 transition-all duration-200">
              <div className="flex items-start justify-between">
                <span className="text-xs font-bold text-nova-violet tracking-widest">{s.num}</span>
                <span className="text-xs font-bold text-nova-muted">{s.price}</span>
              </div>
              <div>
                <h2 className="font-display font-bold text-xl mb-2">{s.title}</h2>
                <p className="text-nova-muted text-sm leading-relaxed">{s.desc}</p>
              </div>
              <ul className="flex flex-col gap-2 mt-auto pt-2 border-t border-nova-border">
                {s.includes.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-white/70">
                    <span className="text-nova-violet font-bold text-xs flex-shrink-0">✓</span> {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="bg-gradient-to-br from-nova-violet/20 to-nova-cyan/10 border-glass rounded-3xl p-10 md:p-16 text-center">
          <h2 className="font-display font-extrabold text-4xl mb-4">Не знаете, с чего начать?</h2>
          <p className="text-nova-muted text-lg mb-8 max-w-lg mx-auto">
            Запишитесь на бесплатный 30-минутный стратегический звонок. Разберём, что нужно именно вам.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-nova-violet hover:bg-nova-violet-dark text-white font-bold px-10 py-4 rounded-xl transition-all duration-200 hover:-translate-y-1 glow-violet text-lg"
          >
            Бесплатная стратегическая сессия →
          </Link>
        </div>
      </div>
    </section>
  );
}
