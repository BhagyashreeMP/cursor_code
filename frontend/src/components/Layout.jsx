import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';

export default function Layout() {
  return (
    <>
      <Header />
      <main className="main-content">
        <Outlet />
      </main>
      <Footer />
      <style>{`
        .main-content { min-height: calc(100vh - 180px); }
      `}</style>
    </>
  );
}
