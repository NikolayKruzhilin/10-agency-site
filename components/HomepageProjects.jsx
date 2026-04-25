'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

const projects = [
  {
    tag: 'E-Commerce', title: 'Lumière Skincare',
    sub: 'Редизайн D2C бренда — рост выручки +184%',
    bg: 'from-violet-900/40 to-purple-900/40',
    year: '2024',
    metrics: ['+184% выручка', '−28% отказы', '×2.4 конверсия'],
    challenge: 'Устаревший дизайн сайта с высоким показателем отказов и низкой конверсией в корзину.',
    solution: 'Полный редизайн с новой системой навигации, переработанными карточками товаров и оптимизированным чекаутом.',
    stack: ['Figma', 'Next.js', 'Shopify', 'Klaviyo'],
  },
  {
    tag: 'SaaS', title: 'TaskFlow AI',
    sub: 'Лендинг + онбординг, с нуля до $40k MRR',
    bg: 'from-violet-900/40 to-purple-900/40',
    year: '2024',
    metrics: ['0 → $40k MRR', '1 200 в листе ожидания', '3.8% CTR email'],
    challenge: 'Нужно было запустить продукт с нуля и собрать аудиторию до открытия платного доступа.',
    solution: 'Конвертирующий лендинг с видеодемо, онбординг-флоу и email-автоматизацией воронки.',
    stack: ['Next.js', 'Framer Motion', 'Sanity', 'Resend'],
  },
  {
    tag: 'Недвижимость', title: 'UrbanPrime',
    sub: 'Платформа недвижимости, 3 млн посетителей в месяц',
    bg: 'from-violet-900/40 to-purple-900/40',
    year: '2023',
    metrics: ['3M+ посетителей/мес', '−40% обращений', '+62% качество лидов'],
    challenge: 'Платформа с миллионами объявлений не справлялась с нагрузкой и имела плохое UX поиска.',
    solution: 'Переработали архитектуру поиска, добавили AI-фильтрацию и персонализированные рекомендации.',
    stack: ['Next.js', 'PostgreSQL', 'Elasticsearch', 'OpenAI'],
  },
];

export default function HomepageProjects() {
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
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {projects.map((p) => (
          <button
            key={p.title}
            onClick={() => setSelected(p)}
            className={`group text-left bg-gradient-to-br ${p.bg} border-glass rounded-2xl overflow-hidden hover:-translate-y-1 transition-all duration-200 w-full`}
          >
            <div className="h-24 flex items-end p-6 overflow-hidden">
              <span className="text-4xl font-display font-extrabold text-white/8 select-none truncate block max-w-full">{p.tag}</span>
            </div>
            <div className="p-6 pt-0">
              <span className="text-xs font-bold text-nova-cyan uppercase tracking-wider">{p.tag}</span>
              <h3 className="font-display font-bold text-xl mt-1 mb-2">{p.title}</h3>
              <p className="text-nova-muted text-sm">{p.sub}</p>
            </div>
          </button>
        ))}
      </div>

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

            <div className="mb-6">
              <p className="text-xs font-bold text-nova-muted uppercase tracking-wider mb-3">Стек</p>
              <div className="flex flex-wrap gap-2">
                {selected.stack.map((t) => (
                  <span key={t} className="text-xs font-semibold border border-nova-border text-nova-muted px-3 py-1 rounded-lg">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <Link
              href="/work"
              onClick={() => setSelected(null)}
              className="inline-flex items-center gap-1 text-nova-violet text-sm font-semibold hover:text-white transition-colors"
            >
              Все работы →
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
