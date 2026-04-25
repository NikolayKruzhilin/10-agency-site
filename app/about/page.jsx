import Link from 'next/link';

const team = [
  { name: 'Alex Novak', role: 'Основатель, Design Lead', exp: '10 лет', initials: 'AN', bio: 'Ex-Figma, ex-Airbnb. Одержим системным мышлением и микровзаимодействиями.' },
  { name: 'Maria Chen', role: 'Lead Engineer', exp: '8 лет', initials: 'MC', bio: 'Контрибьютор Next.js. Создавала продукты для 5M+ пользователей. Шипит каждый день.' },
  { name: 'Sam Okafor', role: 'Брендинг и моушн', exp: '7 лет', initials: 'SO', bio: 'Делал логотипы для трёх единорогов. Считает, что каждый пиксель должен зарабатывать своё место.' },
];

const values = [
  { num: '01', title: 'Действие важнее анализа', desc: 'Шипим быстро, учимся на реальных пользователях и итерируем. Паралич анализа — наш враг.' },
  { num: '02', title: 'Результат важнее процесса', desc: 'Нам платят не за код и пиксели — нам платят за рост ваших метрик.' },
  { num: '03', title: 'Радикальная прозрачность', desc: 'Еженедельные видеоапдейты, общие воркспейсы в Notion, никаких сюрпризов в счетах.' },
  { num: '04', title: 'Долгосрочное мышление', desc: 'Отказываем в проектах, которые не можем сделать хорошо. 70% выручки — от возвращающихся клиентов.' },
];

const studioStats = [
  { num: '2019', label: 'Основана' },
  { num: '8', label: 'Специалистов' },
  { num: '120+', label: 'Проектов' },
  { num: '70%', label: 'Повторных клиентов' },
];

export const metadata = {
  title: 'О студии — Nova Agency',
  description: 'Команда Nova Agency.',
};

export default function About() {
  return (
    <section className="pt-32 nova-section">
      <div className="max-w-7xl mx-auto px-5 lg:px-10">
        {/* STORY */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <div>
            <p className="text-xs font-bold text-nova-violet uppercase tracking-widest mb-4">О студии</p>
            <h1 className="text-4xl md:text-5xl font-display font-extrabold mb-6">Сделано мастерами<br />для амбициозных.</h1>
            <p className="text-nova-muted leading-relaxed mb-4">
              Nova началась в 2019 году как фриланс одного человека. Сегодня это команда из 8 специалистов в области дизайна, разработки и роста — полностью удалённо, все — сеньоры.
            </p>
            <p className="text-nova-muted leading-relaxed mb-8">
              Мы никогда не брали инвестиции, не нанимали джунов ради маржи и не шли на компромисс с качеством. Именно поэтому 70% выручки приходит от клиентов, которые возвращаются.
            </p>
            <Link href="/contact" className="inline-flex items-center gap-2 bg-nova-violet text-white font-semibold px-6 py-3 rounded-xl transition-all hover:-translate-y-px glow-violet">
              Работать с нами →
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-px bg-nova-border rounded-3xl overflow-hidden">
            {studioStats.map((s) => (
              <div key={s.num} className="bg-nova-surface flex flex-col items-center justify-center p-8 min-h-[160px]">
                <div className="font-display text-4xl font-extrabold text-gradient mb-2">{s.num}</div>
                <div className="text-nova-muted text-xs font-bold uppercase tracking-widest text-center">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* VALUES */}
        <div className="mb-24">
          <div className="text-center mb-12">
            <p className="text-xs font-bold text-nova-violet uppercase tracking-widest mb-3">Наши ценности</p>
            <h2 className="text-4xl font-display font-extrabold">Что нами движет</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {values.map((v) => (
              <div key={v.title} className="bg-glass border-glass rounded-2xl p-8 hover:border-nova-violet/50 hover:-translate-y-1 transition-all duration-200">
                <div className="text-xs font-bold text-nova-violet tracking-widest mb-4">{v.num}</div>
                <h3 className="font-display font-bold text-xl mb-3">{v.title}</h3>
                <p className="text-nova-muted text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* TEAM */}
        <div>
          <div className="text-center mb-12">
            <p className="text-xs font-bold text-nova-violet uppercase tracking-widest mb-3">Команда</p>
            <h2 className="text-4xl font-display font-extrabold">Люди за работами</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {team.map((t) => (
              <div key={t.name} className="bg-glass border-glass rounded-2xl p-8 text-center hover:border-nova-violet/50 hover:-translate-y-1 transition-all duration-200">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-nova-violet to-nova-cyan flex items-center justify-center font-display font-bold text-lg mx-auto mb-5">
                  {t.initials}
                </div>
                <h3 className="font-display font-bold text-lg mb-1">{t.name}</h3>
                <p className="text-nova-violet text-sm font-semibold mb-1">{t.role}</p>
                <p className="text-nova-muted text-xs mb-4">{t.exp} опыта</p>
                <p className="text-nova-muted text-sm leading-relaxed">{t.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
