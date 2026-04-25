import Link from 'next/link';
import HomepageProjects from '../components/HomepageProjects';
import RevealOnScroll from '../components/RevealOnScroll';

const services = [
  { num: '01', title: 'Веб-дизайн', desc: 'Интерфейсы, которые конвертируют посетителей в покупателей.' },
  { num: '02', title: 'Разработка', desc: 'Next.js, React, headless CMS. Быстро, доступно, надёжно в поддержке.' },
  { num: '03', title: 'Брендинг', desc: 'Логотип, айдентика, моушн — бренд-система, которая масштабируется.' },
  { num: '04', title: 'SEO и реклама', desc: 'Органический рост и платные каналы, работающие в долгую.' },
  { num: '05', title: 'Мобильные приложения', desc: 'React Native для iOS и Android с нативным ощущением.' },
  { num: '06', title: 'AI-интеграция', desc: 'Встраиваем интеллектуальную автоматизацию в ваш продукт или процесс.' },
];

const stats = [
  { num: '120+', label: 'Сданных проектов' },
  { num: '98%', label: 'Довольных клиентов' },
  { num: '4.2×', label: 'Средний рост выручки' },
  { num: '5 лет', label: 'На рынке' },
];

const process = [
  { num: '01', title: 'Погружение', desc: 'Анализируем рынок, конкурентов и задачи на 90-минутном кик-оффе.' },
  { num: '02', title: 'Стратегия', desc: 'Определяем роадмап, объём и метрики успеха — до первого макета.' },
  { num: '03', title: 'Дизайн', desc: 'Хай-фай макеты в Figma. Два раунда правок включены в стоимость.' },
  { num: '04', title: 'Разработка', desc: 'Пиксельно точный код. Ежедневные апдейты. Прогресс виден каждые 48 часов.' },
  { num: '05', title: 'Запуск', desc: 'QA, стейджинг, чистая передача проекта. Поддержка после запуска включена.' },
];

const testimonials = [
  {
    quote: 'Nova удвоила наш коэффициент конверсии за 6 недель. Прозрачный процесс, высокая скорость и качество мирового уровня.',
    name: 'Сара Чен',
    role: 'CEO, Lumière Skincare',
    initials: 'СЧ',
  },
  {
    quote: 'Работали с крупными агентствами раньше. Nova превзошла всех — за меньший бюджет и вдвое быстрее.',
    name: 'Дмитрий Воронов',
    role: 'CTO, TaskFlow AI',
    initials: 'ДВ',
  },
  {
    quote: 'Внимание к деталям на другом уровне. Каждое микровзаимодействие, каждое состояние загрузки — они думали обо всём.',
    name: 'Маркус Ли',
    role: 'Основатель, UrbanPrime',
    initials: 'МЛ',
  },
];

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center text-center overflow-hidden pt-20">
        <div className="absolute inset-0 bg-nova-glow pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,rgba(0,207,255,0.08)_0%,transparent_50%)] pointer-events-none" />

        <div className="relative z-10 max-w-5xl mx-auto px-5">
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-display font-extrabold leading-tight mb-6">
            Создаём цифровые
            <br />
            <span className="text-gradient animate-gradient bg-gradient-to-r from-nova-violet via-nova-cyan to-nova-violet">
              продукты, которые растут.
            </span>
          </h1>

          <p className="text-nova-muted text-base md:text-lg max-w-xl mx-auto mb-10">
            Nova — бутиковая цифровая студия. Проектируем, разрабатываем и масштабируем высококачественные веб-продукты для амбициозных брендов.
          </p>

          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-nova-violet hover:bg-nova-violet-dark text-white font-semibold px-8 py-4 rounded-xl transition-all duration-200 hover:-translate-y-1 glow-violet text-lg"
            >
              Начать проект →
            </Link>
            <Link
              href="/work"
              className="inline-flex items-center gap-2 border border-nova-border text-white font-semibold px-8 py-4 rounded-xl hover:border-nova-violet transition-all duration-200 text-lg"
            >
              Смотреть работы
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20 max-w-2xl mx-auto">
            {stats.map((s) => (
              <div key={s.num} className="text-center">
                <div className="font-display text-3xl font-extrabold text-gradient">{s.num}</div>
                <div className="text-xs text-nova-muted mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="nova-section">
        <div className="max-w-7xl mx-auto px-5 lg:px-10">
          <RevealOnScroll className="text-center mb-16">
            <p className="text-xs font-bold text-nova-violet uppercase tracking-widest mb-3">Что мы делаем</p>
            <h2 className="text-4xl md:text-5xl font-display font-extrabold">Полный стек цифровых услуг</h2>
          </RevealOnScroll>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((s, i) => (
              <RevealOnScroll
                key={s.title}
                delay={i * 100}
                className="group bg-glass border-glass rounded-2xl p-7 hover:border-nova-violet/50 hover:-translate-y-1 transition-all duration-200"
              >
                <div className="text-xs font-bold text-nova-violet mb-4 tracking-widest">{s.num}</div>
                <h3 className="font-display font-bold text-lg mb-2 group-hover:text-gradient transition-all">{s.title}</h3>
                <p className="text-nova-muted text-sm leading-relaxed">{s.desc}</p>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* WORK */}
      <section className="nova-section bg-nova-dark">
        <div className="max-w-7xl mx-auto px-5 lg:px-10">
          <RevealOnScroll className="flex items-end justify-between mb-12 flex-wrap gap-4">
            <div>
              <p className="text-xs font-bold text-nova-violet uppercase tracking-widest mb-3">Избранные работы</p>
              <h2 className="text-4xl md:text-5xl font-display font-extrabold">Что мы создали</h2>
            </div>
            <Link href="/work" className="text-nova-muted hover:text-white text-sm font-semibold transition-colors">
              Все работы →
            </Link>
          </RevealOnScroll>
          <HomepageProjects />
        </div>
      </section>

      {/* PROCESS */}
      <section className="nova-section">
        <div className="max-w-5xl mx-auto px-5 lg:px-10">
          <RevealOnScroll className="text-center mb-16">
            <p className="text-xs font-bold text-nova-violet uppercase tracking-widest mb-3">Как мы работаем</p>
            <h2 className="text-4xl md:text-5xl font-display font-extrabold">Наш процесс</h2>
          </RevealOnScroll>
          <div className="flex flex-col gap-0">
            {process.map((step, i) => (
              <RevealOnScroll
                key={step.num}
                delay={i * 90}
                className="flex gap-6 md:gap-10 items-start border-l-2 border-nova-border pl-6 pb-10 relative"
              >
                <div className="absolute -left-3 top-0 w-6 h-6 rounded-full bg-nova-violet border-4 border-nova-black flex-shrink-0" />
                <div>
                  <span className="text-xs font-bold text-nova-violet">{step.num}</span>
                  <h3 className="font-display font-bold text-xl mt-1 mb-2">{step.title}</h3>
                  <p className="text-nova-muted text-sm max-w-lg">{step.desc}</p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="nova-section bg-nova-dark">
        <div className="max-w-7xl mx-auto px-5 lg:px-10">
          <RevealOnScroll className="text-center mb-16">
            <p className="text-xs font-bold text-nova-violet uppercase tracking-widest mb-3">Отзывы</p>
            <h2 className="text-4xl md:text-5xl font-display font-extrabold">Клиенты любят работать с нами</h2>
          </RevealOnScroll>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <RevealOnScroll key={t.name} delay={i * 100} className="bg-glass border-glass rounded-2xl p-7">
                <div className="text-4xl text-nova-violet opacity-40 font-serif mb-4">&ldquo;</div>
                <p className="text-white/80 text-sm leading-relaxed italic mb-6">{t.quote}</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-nova-violet flex items-center justify-center font-bold text-sm flex-shrink-0">
                    {t.initials}
                  </div>
                  <div>
                    <div className="font-semibold text-sm">{t.name}</div>
                    <div className="text-nova-muted text-xs">{t.role}</div>
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BAND */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-nova-glow pointer-events-none" />
        <RevealOnScroll className="relative max-w-3xl mx-auto px-5 text-center">
          <h2 className="text-4xl md:text-6xl font-display font-extrabold mb-6">
            Готовы создать<br />
            <span className="text-gradient">что-то значимое?</span>
          </h2>
          <p className="text-nova-muted text-lg mb-10">
            Берём 3–4 новых проекта в квартал. Места заканчиваются быстро.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-nova-violet hover:bg-nova-violet-dark text-white font-bold px-10 py-5 rounded-xl transition-all duration-200 hover:-translate-y-1 glow-violet text-xl"
          >
            Начать проект →
          </Link>
        </RevealOnScroll>
      </section>
    </>
  );
}
