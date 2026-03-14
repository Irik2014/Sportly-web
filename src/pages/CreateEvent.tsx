import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useEventStore } from '../store/eventStore';
import { Calendar as CalendarIcon, MapPin, DollarSign, Users, FileText, ArrowRight, Loader2 } from 'lucide-react';

export default function CreateEvent() {
  const navigate = useNavigate();
  const createEvent = useEventStore((state) => state.createEvent);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [customCategory, setCustomCategory] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    
    // Determine category
    let category = formData.get('category') as string;
    if (category === 'Other') {
      category = formData.get('customCategory') as string;
    }

    try {
      await createEvent({
        title: formData.get('title') as string,
        description: formData.get('description') as string,
        date: formData.get('date') as string,
        venue: formData.get('venue') as string,
        age: formData.get('age') as string,
        price: Number(formData.get('price')),
        notes: formData.get('notes') as string,
        category: category,
      });

      navigate('/events');
    } catch (err: any) {
      setError(err.message || 'Failed to create event. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-12">
        <h1 className="text-4xl font-extrabold mb-4">Host an Event</h1>
        <p className="text-xl text-zinc-400">Fill out the details below to publish a new sports activity.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8 bg-zinc-900/50 backdrop-blur-xl border border-white/5 rounded-3xl p-8 sm:p-10">
        {error && (
           <div className="bg-red-500/10 border border-red-500/50 text-red-400 rounded-xl p-4 text-sm">
             {error}
           </div>
        )}

        {/* Basic Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="md:col-span-2">
            <label htmlFor="title" className="block text-sm font-medium text-zinc-300 mb-2">Event Title</label>
            <input type="text" id="title" name="title" required
              className="w-full bg-zinc-800/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-violet-500 outline-none transition-all"
              placeholder="e.g., Junior Indoor Soccer Tournament" />
          </div>

          <div className="md:col-span-2">
            <label htmlFor="description" className="block text-sm font-medium text-zinc-300 mb-2">Description</label>
            <textarea id="description" name="description" rows={4} required
              className="w-full bg-zinc-800/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-violet-500 outline-none transition-all resize-none"
              placeholder="Describe what the event is about..."></textarea>
          </div>

          {/* Category Selection */}
           <div>
            <label htmlFor="category" className="block text-sm font-medium text-zinc-300 mb-2">Sport / Category</label>
            <select id="category" name="category" required onChange={(e) => setCustomCategory(e.target.value === 'Other')}
              className="w-full bg-zinc-800 border border-white/10 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-violet-500 outline-none transition-all appearance-none">
              <option value="Soccer">Soccer / Futsal</option>
              <option value="Basketball">Basketball</option>
              <option value="Cricket">Cricket</option>
              <option value="Tennis">Tennis</option>
              <option value="Swimming">Swimming</option>
              <option value="Other">Other...</option>
            </select>
          </div>

          {customCategory && (
            <div>
              <label htmlFor="customCategory" className="block text-sm font-medium text-zinc-300 mb-2">Custom Category</label>
              <input type="text" id="customCategory" name="customCategory" required
                className="w-full bg-zinc-800/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-violet-500 outline-none transition-all"
                placeholder="Enter sport name" />
            </div>
          )}

          {/* Logistics */}
          <div>
            <label htmlFor="date" className="block text-sm font-medium text-zinc-300 mb-2">Date & Time</label>
            <div className="relative">
              <CalendarIcon className="absolute left-4 top-3.5 w-5 h-5 text-zinc-500 pointer-events-none" />
              <input type="text" id="date" name="date" required
                className="w-full bg-zinc-800/50 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-white focus:ring-2 focus:ring-violet-500 outline-none transition-all"
                placeholder="e.g., March 15th, 10:00 AM" />
            </div>
          </div>

          <div>
            <label htmlFor="venue" className="block text-sm font-medium text-zinc-300 mb-2">Venue Location</label>
            <div className="relative">
              <MapPin className="absolute left-4 top-3.5 w-5 h-5 text-zinc-500 pointer-events-none" />
              <input type="text" id="venue" name="venue" required
                className="w-full bg-zinc-800/50 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-white focus:ring-2 focus:ring-violet-500 outline-none transition-all"
                placeholder="e.g., Sports Hub, Jersey City" />
            </div>
          </div>

          <div>
            <label htmlFor="age" className="block text-sm font-medium text-zinc-300 mb-2">Age Group</label>
            <div className="relative">
              <Users className="absolute left-4 top-3.5 w-5 h-5 text-zinc-500 pointer-events-none" />
              <input type="text" id="age" name="age" required
                className="w-full bg-zinc-800/50 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-white focus:ring-2 focus:ring-violet-500 outline-none transition-all"
                placeholder="e.g., 8-14 Years" />
            </div>
          </div>

          <div>
            <label htmlFor="price" className="block text-sm font-medium text-zinc-300 mb-2">Registration Fee ($)</label>
            <div className="relative">
              <DollarSign className="absolute left-4 top-3.5 w-5 h-5 text-zinc-500 pointer-events-none" />
              <input type="number" id="price" name="price" required min="0" step="0.01"
                className="w-full bg-zinc-800/50 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-white focus:ring-2 focus:ring-violet-500 outline-none transition-all"
                placeholder="20.00" />
            </div>
          </div>

          <div className="md:col-span-2">
            <label htmlFor="notes" className="block text-sm font-medium text-zinc-300 mb-2">Additional Notes (Optional)</label>
            <div className="relative">
              <FileText className="absolute left-4 top-3.5 w-5 h-5 text-zinc-500 pointer-events-none" />
              <input type="text" id="notes" name="notes"
                className="w-full bg-zinc-800/50 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-white focus:ring-2 focus:ring-violet-500 outline-none transition-all"
                placeholder="e.g., Please bring your own water bottle." />
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-white/10 flex justify-end">
          <button type="submit" disabled={loading}
            className="flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-white bg-gradient-to-r from-violet-600 to-pink-600 hover:opacity-90 transition-all disabled:opacity-50">
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : (
              <>Publish Event <ArrowRight className="w-5 h-5" /></>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
