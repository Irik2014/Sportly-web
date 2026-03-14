import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, MapPin, Trophy } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col gap-32 pb-32">
      {/* Hero Section */}
      <section className="relative pt-20 lg:pt-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center gap-16 w-full">
        <div className="flex-1 flex flex-col items-center lg:items-start text-center lg:text-left z-10">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-pink-500">
              Register. Play. Grow.
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-zinc-400 mb-10 max-w-2xl leading-relaxed">
            The easy way for parents to discover, register, and manage participation in exciting indoor sports events.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <Link to="/signup" className="px-8 py-4 rounded-full bg-gradient-to-r from-violet-600 to-pink-600 text-white font-bold text-lg hover:shadow-lg hover:shadow-violet-500/25 hover:-translate-y-1 transition-all text-center">
              Get Started Now
            </Link>
            <a href="#events" className="px-8 py-4 rounded-full bg-zinc-800/50 hover:bg-zinc-800 text-white font-bold text-lg border border-white/10 hover:border-white/20 transition-all text-center flex items-center justify-center gap-2">
              Browse Events <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </div>

        <div className="flex-1 w-full max-w-lg lg:max-w-none relative z-10">
          <div className="relative rounded-[2rem] p-2 bg-gradient-to-br from-violet-500/30 to-pink-500/30 backdrop-blur-3xl border border-white/10 shadow-2xl transform rotate-2 hover:rotate-0 transition-transform duration-500">
            <img 
              src="/hero.png" 
              alt="Kids playing sports" 
              className="w-full rounded-[1.5rem] object-cover shadow-inner"
            />
          </div>
        </div>
      </section>

      {/* Events Section Preview */}
      <section id="events" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
          <div>
            <h2 className="text-4xl font-bold mb-4">Upcoming Events</h2>
            <p className="text-xl text-zinc-400">Exciting sports activities for all age groups.</p>
          </div>
          <Link to="/events" className="text-violet-400 hover:text-violet-300 font-semibold flex items-center gap-2 transition-colors">
            View All Events <ArrowRight className="w-5 h-5" />
          </Link>
        </div>

        {/* Dummy Grid for now - will be replaced by actual data fetching later */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3].map((i) => (
             <div key={i} className="bg-zinc-900/50 border border-white/5 rounded-3xl p-6 backdrop-blur-xl hover:bg-zinc-900 transition-colors group">
              <div className="inline-block px-4 py-1.5 rounded-full bg-violet-500/20 text-violet-300 text-sm font-semibold mb-6">
                Featured Sport
              </div>
              <h3 className="text-2xl font-bold mb-3 group-hover:text-violet-300 transition-colors">Example Event {i}</h3>
              <p className="text-zinc-400 mb-6 line-clamp-2">This is a placeholder for an event description until we connect to the Supabase database.</p>
              
              <div className="space-y-3 mb-8">
                <div className="flex items-center gap-3 text-zinc-300">
                  <Calendar className="w-5 h-5 text-violet-400" />
                  <span>Coming Soon</span>
                </div>
                <div className="flex items-center gap-3 text-zinc-300">
                  <MapPin className="w-5 h-5 text-pink-400" />
                  <span>Various Locations</span>
                </div>
                <div className="flex items-center gap-3 text-zinc-300">
                  <Trophy className="w-5 h-5 text-amber-400" />
                  <span>All Ages</span>
                </div>
              </div>
              
              <div className="flex items-center justify-between pt-6 border-t border-white/10">
                <span className="text-2xl font-bold">$0</span>
                <button className="px-6 py-2.5 rounded-full bg-white text-zinc-900 font-semibold hover:bg-zinc-200 transition-colors">
                  Details
                </button>
              </div>
             </div>
          ))}
        </div>
      </section>
    </div>
  );
}
