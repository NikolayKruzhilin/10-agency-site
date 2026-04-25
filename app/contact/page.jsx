'use client';

import { useState } from 'react';

const budgets = ['до $2 000', '$2 000–5 000', '$5 000–15 000', '$15 000+'];
const services = ['Веб-дизайн', 'Разработка', 'Брендинг', 'SEO и реклама', 'Мобильное приложение', 'AI-интеграция'];

export default function Contact() {
  const [selectedBudget, setSelectedBudget] = useState('');
  const [selectedServices, setSelectedServices] = useState([]);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const toggleService = (s) => {
    setSelectedServices((prev) =>
      prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setSubmitted(true); }, 1600);
  };

  if (submitted) {
    return (
      <section className="pt-32 nova-section min-h-screen flex items-center">
        <div className="max-w-xl mx-auto px-5 text-center">
          <div className="w-16 h-16 rounded-full bg-nova-violet/20 flex items-center justify-center mx-auto mb-6">
            <span className="text-nova-violet font-bold text-2xl">✓</span>
          </div>
          <h1 className="font-display font-extrabold text-4xl mb-4">Сообщение получено!</h1>
          <p className="text-nova-muted text-lg">
            Ответим в течение 24 часов. Пока можете посмотреть{' '}
            <a href="/work" className="text-nova-violet hover:underline">наши работы</a>.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="pt-32 nova-section">
      <div className="max-w-3xl mx-auto px-5">
        <div className="text-center mb-12">
          <p className="text-xs font-bold text-nova-violet uppercase tracking-widest mb-3">Свяжитесь с нами</p>
          <h1 className="text-4xl md:text-5xl font-display font-extrabold mb-4">Начать проект</h1>
          <p className="text-nova-muted text-lg">
            Расскажите о проекте. Ответим в течение 24 часов с индивидуальным предложением.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-glass border-glass rounded-3xl p-8 md:p-12 flex flex-col gap-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold text-nova-muted uppercase tracking-wider">Имя</label>
              <input type="text" required placeholder="Алексей" className="h-12 px-4 rounded-xl border border-nova-border bg-white/5 text-white placeholder:text-nova-muted/50 outline-none focus:border-nova-violet transition-colors text-sm" />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold text-nova-muted uppercase tracking-wider">Фамилия</label>
              <input type="text" required placeholder="Новак" className="h-12 px-4 rounded-xl border border-nova-border bg-white/5 text-white placeholder:text-nova-muted/50 outline-none focus:border-nova-violet transition-colors text-sm" />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-xs font-bold text-nova-muted uppercase tracking-wider">Рабочий email</label>
            <input type="email" required placeholder="alex@company.com" className="h-12 px-4 rounded-xl border border-nova-border bg-white/5 text-white placeholder:text-nova-muted/50 outline-none focus:border-nova-violet transition-colors text-sm" />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-xs font-bold text-nova-muted uppercase tracking-wider">Компания / Проект</label>
            <input type="text" placeholder="Acme Corp" className="h-12 px-4 rounded-xl border border-nova-border bg-white/5 text-white placeholder:text-nova-muted/50 outline-none focus:border-nova-violet transition-colors text-sm" />
          </div>

          <div className="flex flex-col gap-3">
            <label className="text-xs font-bold text-nova-muted uppercase tracking-wider">Нужные услуги</label>
            <div className="flex flex-wrap gap-2">
              {services.map((s) => (
                <button
                  type="button"
                  key={s}
                  onClick={() => toggleService(s)}
                  className={`px-4 py-2 rounded-lg text-sm font-semibold border transition-all duration-150 ${
                    selectedServices.includes(s)
                      ? 'bg-nova-violet border-nova-violet text-white'
                      : 'border-nova-border text-nova-muted hover:border-nova-violet/50 hover:text-white'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <label className="text-xs font-bold text-nova-muted uppercase tracking-wider">Бюджет</label>
            <div className="flex flex-wrap gap-2">
              {budgets.map((b) => (
                <button
                  type="button"
                  key={b}
                  onClick={() => setSelectedBudget(b)}
                  className={`px-4 py-2 rounded-lg text-sm font-semibold border transition-all duration-150 ${
                    selectedBudget === b
                      ? 'bg-nova-violet border-nova-violet text-white'
                      : 'border-nova-border text-nova-muted hover:border-nova-violet/50 hover:text-white'
                  }`}
                >
                  {b}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-xs font-bold text-nova-muted uppercase tracking-wider">О проекте</label>
            <textarea
              required
              rows={4}
              placeholder="Что строите? Какова цель? Есть дедлайн?"
              className="px-4 py-3 rounded-xl border border-nova-border bg-white/5 text-white placeholder:text-nova-muted/50 outline-none focus:border-nova-violet transition-colors text-sm resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full h-14 bg-nova-violet hover:bg-nova-violet-dark text-white font-bold rounded-xl transition-all duration-200 hover:-translate-y-px glow-violet text-lg disabled:opacity-60 disabled:cursor-wait"
          >
            {loading ? 'Отправляем…' : 'Отправить бриф →'}
          </button>
          <p className="text-center text-xs text-nova-muted">
            Без спама. Отвечаем в течение 24 часов. Первая консультация бесплатна.
          </p>
        </form>
      </div>
    </section>
  );
}
