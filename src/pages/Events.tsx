import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, MapPin, Trophy, Plus, Loader2 } from 'lucide-react';
import { useEventStore } from '../store/eventStore';
import { useAuthStore } from '../store/authStore';

export default function Events() {
  const { events, isLoading, fetchEvents } = useEventStore();
  const { user } = useAuthStore();

  useEffect(() => {
    fetchEvents();
  }, [fetchEvents]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
        <div>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">
            Upcoming Events
          </h1>
          <p className="text-xl text-zinc-400">Discover and register for exciting sports activities.</p>
        </div>
        
        {user && (
          <Link to="/create-event" className="flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-zinc-900 font-bold hover:scale-105 transition-transform shadow-lg shadow-white/10">
            <Plus className="w-5 h-5" /> Create Event
          </Link>
        )}
      </div>

      {isLoading ? (
        <div className="flex justify-center items-center py-32">
          <Loader2 className="w-12 h-12 text-violet-500 animate-spin" />
        </div>
      ) : events.length === 0 ? (
        <div className="text-center py-32 bg-zinc-900/30 rounded-3xl border border-white/5 backdrop-blur-sm">
          <Trophy className="w-16 h-16 text-zinc-600 mx-auto mb-6" />
          <h3 className="text-2xl font-bold text-white mb-2">No events found</h3>
          <p className="text-zinc-400 mb-8 max-w-sm mx-auto">There are currently no upcoming events. Check back later or create one if you are an organizer!</p>
          {user && (
             <Link to="/create-event" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-violet-600 text-white font-bold hover:bg-violet-500 transition-colors">
               <Plus className="w-5 h-5" /> Be the first to create one
             </Link>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {events.map((event) => (
            <div key={event.id} className="bg-zinc-900/50 border border-white/5 rounded-3xl p-6 backdrop-blur-xl hover:bg-zinc-800 transition-colors group flex flex-col">
              <div className="inline-block px-4 py-1.5 rounded-full bg-violet-500/20 text-violet-300 text-sm font-semibold mb-6 self-start">
                {event.category}
              </div>
              <h3 className="text-2xl font-bold mb-3 group-hover:text-violet-300 transition-colors">{event.title}</h3>
              <p className="text-zinc-400 mb-6 flex-grow">{event.description}</p>
              
              <div className="space-y-3 mb-8">
                <div className="flex items-center gap-3 text-zinc-300">
                  <Calendar className="w-5 h-5 text-violet-400 shrink-0" />
                  <span>{event.date}</span>
                </div>
                <div className="flex items-center gap-3 text-zinc-300">
                  <MapPin className="w-5 h-5 text-pink-400 shrink-0" />
                  <span>{event.venue}</span>
                </div>
                <div className="flex items-center gap-3 text-zinc-300">
                  <Trophy className="w-5 h-5 text-amber-400 shrink-0" />
                  <span>Ages {event.age}</span>
                </div>
              </div>
              
              <div className="flex items-center justify-between pt-6 border-t border-white/10 mt-auto">
                <span className="text-2xl font-bold">${event.price}</span>
                <Link to={`/register/${event.id}`} className="px-6 py-2.5 rounded-full bg-white text-zinc-900 font-semibold hover:bg-zinc-200 transition-colors">
                  {user ? 'Register Now' : 'View Details'}
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
