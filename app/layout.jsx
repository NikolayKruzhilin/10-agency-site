import './globals.css';
import Header from '../components/Header';
import Footer from '../components/Footer';
import BackToTop from '../components/BackToTop';

export const metadata = {
  title: 'Nova Agency — Цифровая студия для амбициозных брендов',
  description:
    'Создаём быстрые и красивые цифровые продукты. Веб-дизайн, разработка, брендинг и performance-маркетинг.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ru" className="scroll-smooth">
      <body className="bg-nova-black text-white antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}
