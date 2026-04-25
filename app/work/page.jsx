'use client';

import { useState, useEffect } from 'react';

const allWork = [
  {
    tag: 'E-Commerce', title: 'Lumière Skincare',
    sub: 'Редизайн D2C бренда — рост выручки +184% за 60 дней',
    bg: 'from-violet-900/30 to-purple-900/30',
    metrics: ['+184% выручка', '−28% отказы', '×2.4 конверсия'],
    year: '2024',
    challenge: 'Устаревший дизайн сайта с высоким показателем отказов и низкой конверсией в корзину.',
    solution: 'Полный редизайн с новой системой навигации, переработанными карточками товаров и оптимизированным чекаутом.',
    stack: ['Figma', 'Next.js', 'Shopify', 'Klaviyo'],
  },
  {
    tag: 'SaaS', title: 'TaskFlow AI',
    sub: 'Лендинг + онбординг для AI-инструмента продуктивности',
    bg: 'from-violet-900/30 to-purple-900/30',
    metrics: ['0 → $40k MRR', '1 200 в листе ожидания', '3.8% CTR email'],
    year: '2024',
    challenge: 'Нужно было запустить продукт с нуля и собрать аудиторию до открытия платного доступа.',
    solution: 'Конвертирующий лендинг с видеодемо, онбординг-флоу и email-автоматизацией воронки.',
    stack: ['Next.js', 'Framer Motion', 'Sanity', 'Resend'],
  },
  {
    tag: 'Недвижимость', title: 'UrbanPrime',
    sub: 'Маркетплейс недвижимости с AI-рекомендациями',
    bg: 'from-violet-900/30 to-purple-900/30',
    metrics: ['3M+ посетителей/мес', '−40% обращений', '+62% качество лидов'],
    year: '2023',
    challenge: 'Платформа с миллионами объявлений не справлялась с нагрузкой и имела плохое UX поиска.',
    solution: 'Переработали архитектуру поиска, добавили AI-фильтрацию и персонализированные рекомендации.',
    stack: ['Next.js', 'PostgreSQL', 'Elasticsearch', 'OpenAI'],
  },
  {
    tag: 'Финтех', title: 'Kapital Dashboard',
    sub: 'B2B аналитика расходов SaaS, стартап Series A',
    bg: 'from-violet-900/30 to-purple-900/30',
    metrics: ['Корпоративные клиенты', '99.98% аптайм', 'SOC2 сертификат'],
    year: '2023',
    challenge: 'Стартап нуждался в продукте уровня enterprise за 3 месяца до следующего раунда.',
    solution: 'Дашборд с real-time аналитикой, ролевым доступом и гибким экспортом отчётов.',
    stack: ['React', 'TypeScript', 'Recharts', 'Supabase'],
  },
  {
    tag: 'Здоровье', title: 'MindSet App',
    sub: 'React Native приложение для ментального здоровья, iOS + Android',
    bg: 'from-violet-900/30 to-purple-900/30',
    metrics: ['4.8★ App Store', '82k загрузок', 'Публикации в прессе'],
    year: '2023',
    challenge: 'Высококонкурентный рынок. Нужно было выделиться и добиться виральности в App Store.',
    solution: 'Адаптивный UX с ежедневными практиками, стриком и социальными функциями.',
    stack: ['React Native', 'Expo', 'Firebase', 'RevenueCat'],
  },
  {
    tag: 'Агентство', title: 'Recraft Studio',
    sub: 'Брендинг + сайт для 3D-дизайн студии',
    bg: 'from-violet-900/30 to-purple-900/30',
    metrics: ['Awwwards HM', '+3 корп. клиента', 'CSSDA Featured'],
    year: '2024',
    challenge: 'Студия хотела выйти на enterprise-рынок, но портфолио выглядело как типичный фриланс-сайт.',
    solution: 'Брендинг и интерактивный сайт с 3D-сценами на Three.js, вошедший в каталог Awwwards.',
    stack: ['Three.js', 'GSAP', 'Next.js', 'Figma'],
  },
];

export default function Work() {
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') setSelected(null); };
    if (selected) {
      document.addEventListener('keydown', onKey);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [selected]);

  return (
    <>
      <section className="pt-32 nova-section">
        <div className="max-w-7xl mx-auto px-5 lg:px-10">
          <div className="mb-16">
            <p className="text-xs font-bold text-nova-violet uppercase tracking-widest mb-3">Портфолио</p>
            <h1 className="text-4xl md:text-5xl font-display font-extrabold mb-4">Избранные работы</h1>
            <p className="text-nova-muted text-lg max-w-xl">
              120+ сданных проектов с 2019 года. Нажмите на карточку, чтобы узнать подробнее.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {allWork.map((p) => (
              <button
                key={p.title}
                onClick={() => setSelected(p)}
                className={`group text-left bg-gradient-to-br ${p.bg} border border-white/10 rounded-2xl overflow-hidden hover:-translate-y-1 transition-all duration-200 w-full`}
              >
                <div className="h-24 flex items-end px-6 pb-2 overflow-hidden">
                  <span className="text-4xl font-display font-extrabold text-white/8 select-none truncate block max-w-full">{p.tag}</span>
                </div>
                <div className="p-6 pt-2">
                  <span className="text-xs font-bold text-nova-cyan uppercase tracking-wider">{p.tag}</span>
                  <h2 className="font-display font-bold text-xl mt-1 mb-2">{p.title}</h2>
                  <p className="text-nova-muted text-sm mb-4">{p.sub}</p>
                  <div className="flex flex-wrap gap-2">
                    {p.metrics.map((m) => (
                      <span key={m} className="text-xs font-semibold bg-white/10 text-white/70 px-2 py-1 rounded-md">
                        {m}
                      </span>
                    ))}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {selected && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="bg-nova-surface border border-nova-border rounded-3xl p-8 max-w-lg w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between mb-6">
              <div>
                <span className="text-xs font-bold text-nova-cyan uppercase tracking-wider">{selected.tag}</span>
                <h2 className="font-display font-bold text-2xl mt-1">{selected.title}</h2>
                <span className="text-nova-muted text-sm">{selected.year}</span>
              </div>
              <button
                onClick={() => setSelected(null)}
                className="text-nova-muted hover:text-white text-3xl leading-none ml-6 flex-shrink-0 transition-colors"
              >
                ×
              </button>
            </div>

            <div className="flex flex-wrap gap-2 mb-6">
              {selected.metrics.map((m) => (
                <span key={m} className="text-xs font-semibold bg-white/10 text-white/80 px-3 py-1.5 rounded-lg">
                  {m}
                </span>
              ))}
            </div>

            <div className="flex flex-col gap-5 mb-6">
              <div>
                <p className="text-xs font-bold text-nova-violet uppercase tracking-wider mb-2">Задача</p>
                <p className="text-nova-muted text-sm leading-relaxed">{selected.challenge}</p>
              </div>
              <div>
                <p className="text-xs font-bold text-nova-violet uppercase tracking-wider mb-2">Решение</p>
                <p className="text-nova-muted text-sm leading-relaxed">{selected.solution}</p>
              </div>
            </div>

            <div>
              <p className="text-xs font-bold text-nova-muted uppercase tracking-wider mb-3">Стек</p>
              <div className="flex flex-wrap gap-2">
                {selected.stack.map((t) => (
                  <span key={t} className="text-xs font-semibold border border-nova-border text-nova-muted px-3 py-1 rounded-lg">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
