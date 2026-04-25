import Link from 'next/link';

const footerLinks = {
  Work: ['/work', '/work', '/work'],
  Labels: ['Case Studies', 'Process', 'Results'],
  Services: ['/services', '/services', '/services'],
  ServiceLabels: ['Web Design', 'Development', 'Branding'],
  Company: ['/about', '/contact', '/contact'],
  CompanyLabels: ['About', 'Contact', 'Start a Project'],
};

export default function Footer() {
  return (
    <footer className="bg-nova-dark border-t border-nova-border">
      <div className="max-w-7xl mx-auto px-5 lg:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <div className="font-display font-bold text-2xl mb-4">
              Nova<span className="text-gradient">.</span>
            </div>
            <p className="text-nova-muted text-sm leading-relaxed max-w-xs">
              Цифровая студия, создающая высокоэффективные продукты для амбициозных брендов. Дизайн, код и стратегия.
            </p>
            <div className="flex gap-4 mt-6">
              {['Dribbble', 'GitHub', 'LinkedIn', 'Twitter'].map((s) => (
                <span
                  key={s}
                  className="text-xs text-nova-muted hover:text-white cursor-pointer transition-colors"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold text-nova-muted uppercase tracking-widest mb-4">Услуги</h4>
            <ul className="space-y-2">
              {['Веб-дизайн', 'Разработка', 'Брендинг', 'SEO и реклама'].map((item) => (
                <li key={item}>
                  <Link href="/services" className="text-sm text-nova-muted hover:text-white transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold text-nova-muted uppercase tracking-widest mb-4">Компания</h4>
            <ul className="space-y-2">
              {[['Работы', '/work'], ['О нас', '/about'], ['Контакты', '/contact'], ['Начать проект', '/contact']].map(([label, href]) => (
                <li key={label}>
                  <Link href={href} className="text-sm text-nova-muted hover:text-white transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-nova-border flex flex-wrap justify-between items-center gap-4">
          <p className="text-xs text-nova-muted">© 2025 Nova Agency. Все права защищены.</p>
          <p className="text-xs text-nova-muted">hello@nova.studio</p>
        </div>
      </div>
    </footer>
  );
}
