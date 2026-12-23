import './globals.css';
import Nav from '../components/Nav';
import Landscape from '../components/Landscape';
import PageMotion from '../components/PageMotion';

export const metadata = {
  title: 'LostJourney',
  description: '배우고, 만들고, 기록하는 개인 홈페이지',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body>
        <div className="shell">
          <Nav />
          <main className="main">
            <Landscape />
            <PageMotion>{children}</PageMotion>
          </main>
        </div>
      </body>
    </html>
  );
}
