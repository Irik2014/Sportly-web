import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-zinc-950 text-zinc-50 font-sans selection:bg-violet-500/30">
      <div className="fixed inset-0 z-0 opacity-40">
        <div className="absolute top-0 -left-1/4 w-1/2 h-1/2 bg-violet-600 rounded-full mix-blend-multiply filter blur-[128px]"></div>
        <div className="absolute bottom-0 -right-1/4 w-1/2 h-1/2 bg-pink-600 rounded-full mix-blend-multiply filter blur-[128px]"></div>
      </div>
      
      <Navbar />
      
      <main className="flex-grow z-10 pt-16">
        <Outlet />
      </main>

      <div className="z-10">
        <Footer />
      </div>
    </div>
  );
}
