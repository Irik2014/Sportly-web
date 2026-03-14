import { Link } from 'react-router-dom';
import { Shield } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="fixed w-full z-50 transition-all duration-300 bg-white/10 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="p-2 bg-gradient-to-br from-violet-500 to-pink-500 rounded-xl group-hover:scale-110 transition-transform">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <span className="font-bold text-xl tracking-tight text-white">Sportly</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link to="/events" className="text-white/80 hover:text-white transition-colors font-medium">Events</Link>
            <Link to="/about" className="text-white/80 hover:text-white transition-colors font-medium">About</Link>
            <div className="flex items-center gap-4 ml-4">
              <Link to="/signin" className="text-white/80 hover:text-white font-medium transition-colors">Sign In</Link>
              <Link to="/signup" className="px-5 py-2 rounded-full bg-white text-violet-900 font-semibold hover:scale-105 transition-transform">
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
