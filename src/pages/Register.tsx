import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Calendar, MapPin, DollarSign, Trophy, ArrowRight, CheckCircle2, Loader2, Shield } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useAuthStore } from '../store/authStore';
import type { Event } from '../store/eventStore';

export default function Register() {
  const { id } = useParams();
  const { user } = useAuthStore();
  
  const [event, setEvent] = useState<Event | null>(null);
  const [loading, setLoading] = useState(true);
  const [registering, setRegistering] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchEventDetails() {
      if (!id) return;
      
      try {
        const { data, error: fetchError } = await supabase
          .from('events')
          .select('*')
          .eq('id', id)
          .single();
          
        if (fetchError) throw fetchError;
        setEvent(data as Event);
      } catch (err: any) {
        console.error('Error fetching event details:', err);
        setError('Failed to load event details.');
      } finally {
        setLoading(false);
      }
    }

    fetchEventDetails();
  }, [id]);

  const handleRegistration = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!user || !event) return;

    setRegistering(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    const childName = formData.get('childName') as string;
    const childAge = formData.get('childAge') as string;

    console.log(`Registering ${childName} (Age: ${childAge}) for event ${event.id}`);

    try {
      // Simulate network request for payment/registration
      await new Promise(resolve => setTimeout(resolve, 1500)); 
      
      setSuccess(true);
      
    } catch (err: any) {
      setError(err.message || 'Registration failed. Please try again.');
    } finally {
      setRegistering(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <Loader2 className="w-12 h-12 text-violet-500 animate-spin" />
      </div>
    );
  }

  if (error || !event) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold text-red-400 mb-4">{error || 'Event not found'}</h2>
        <Link to="/events" className="text-violet-400 hover:underline">Return to Events</Link>
      </div>
    );
  }

  if (success) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-500/20 text-green-400 mb-8">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        <h1 className="text-4xl font-extrabold mb-4">Registration Successful!</h1>
        <p className="text-xl text-zinc-400 mb-8">
          You have successfully registered for <span className="text-white font-semibold">{event.title}</span>. A confirmation email has been sent.
        </p>
        <Link to="/events" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-zinc-800 text-white font-bold hover:bg-zinc-700 transition-colors">
          Browse More Events
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Event Details Summary */}
        <div>
          <div className="inline-block px-4 py-1.5 rounded-full bg-violet-500/20 text-violet-300 text-sm font-semibold mb-6">
            {event.category}
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-6">{event.title}</h1>
          <p className="text-lg text-zinc-400 mb-10">{event.description}</p>
          
          <div className="bg-zinc-900/50 border border-white/5 rounded-3xl p-8 backdrop-blur-xl mb-8 space-y-6">
            <h3 className="text-xl font-bold border-b border-white/10 pb-4">Event Details</h3>
            
            <div className="flex items-center gap-4 text-zinc-300">
              <div className="p-3 bg-zinc-800 rounded-xl"><Calendar className="w-6 h-6 text-violet-400" /></div>
              <div>
                <p className="text-sm text-zinc-500">Date & Time</p>
                <p className="font-medium text-white">{event.date}</p>
              </div>
            </div>

            <div className="flex items-center gap-4 text-zinc-300">
              <div className="p-3 bg-zinc-800 rounded-xl"><MapPin className="w-6 h-6 text-pink-400" /></div>
              <div>
                <p className="text-sm text-zinc-500">Location</p>
                <p className="font-medium text-white">{event.venue}</p>
              </div>
            </div>

            <div className="flex items-center gap-4 text-zinc-300">
              <div className="p-3 bg-zinc-800 rounded-xl"><Trophy className="w-6 h-6 text-amber-400" /></div>
              <div>
                <p className="text-sm text-zinc-500">Age Group</p>
                <p className="font-medium text-white">{event.age}</p>
              </div>
            </div>

            <div className="flex items-center gap-4 text-zinc-300">
              <div className="p-3 bg-zinc-800 rounded-xl"><DollarSign className="w-6 h-6 text-emerald-400" /></div>
              <div>
                <p className="text-sm text-zinc-500">Registration Fee</p>
                <p className="font-medium text-white">${event.price}</p>
              </div>
            </div>
            
            {event.notes && (
              <div className="p-4 bg-violet-500/10 border border-violet-500/20 rounded-xl text-violet-200 text-sm">
                <strong>Organizer Note:</strong> {event.notes}
              </div>
            )}
          </div>
        </div>

        {/* Registration Form */}
        <div>
          <div className="bg-gradient-to-br from-zinc-900/90 to-zinc-950 border border-white/10 rounded-3xl p-8 sm:p-10 shadow-2xl sticky top-24">
            <h2 className="text-2xl font-bold mb-2">Complete Registration</h2>
            <p className="text-zinc-400 mb-8">Secure your spot for this event.</p>
            
            {!user ? (
               <div className="text-center py-8">
                 <p className="text-zinc-400 mb-6">You need an account to register for events.</p>
                 <Link to="/signin" className="inline-block w-full py-4 rounded-xl font-bold text-white bg-gradient-to-r from-violet-600 to-pink-600 hover:opacity-90 transition-all">
                   Sign In to Register
                 </Link>
               </div>
            ) : (
              <form onSubmit={handleRegistration} className="space-y-6">
                <div>
                  <label htmlFor="childName" className="block text-sm font-medium text-zinc-300 mb-2">Participant Full Name</label>
                  <input type="text" id="childName" name="childName" required
                    className="w-full bg-zinc-800 border border-white/10 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-violet-500 outline-none transition-all"
                    placeholder="Enter full name" />
                </div>
                
                <div>
                  <label htmlFor="childAge" className="block text-sm font-medium text-zinc-300 mb-2">Participant Age</label>
                  <input type="number" id="childAge" name="childAge" required min="4" max="18"
                    className="w-full bg-zinc-800 border border-white/10 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-violet-500 outline-none transition-all"
                    placeholder="e.g., 10" />
                </div>

                <div className="pt-6 border-t border-white/10">
                  <div className="flex justify-between items-center mb-6">
                    <span className="text-zinc-400">Total Due Today</span>
                    <span className="text-3xl font-extrabold text-white">${event.price}</span>
                  </div>
                  
                  <button type="submit" disabled={registering}
                    className="w-full flex justify-center items-center gap-2 py-4 rounded-xl font-bold text-white bg-gradient-to-r from-violet-600 to-pink-600 hover:opacity-90 transition-all disabled:opacity-50">
                    {registering ? <Loader2 className="w-6 h-6 animate-spin" /> : (
                      <>Pay & Register <ArrowRight className="w-5 h-5" /></>
                    )}
                  </button>
                  <p className="text-xs text-center text-zinc-500 mt-4 flex items-center justify-center gap-1">
                    <Shield className="w-3 h-3" /> Secure checkout processing
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
