import { create } from 'zustand';
import { supabase } from '../lib/supabase';

export interface Event {
  id: string;
  created_at: string;
  title: string;
  description: string;
  date: string;
  venue: string;
  age: string;
  price: number;
  notes?: string;
  category: string;
  user_id: string;
}

interface EventState {
  events: Event[];
  isLoading: boolean;
  error: string | null;
  fetchEvents: () => Promise<void>;
  createEvent: (eventData: Omit<Event, 'id' | 'created_at' | 'user_id'>) => Promise<void>;
}

export const useEventStore = create<EventState>((set) => ({
  events: [],
  isLoading: false,
  error: null,
  fetchEvents: async () => {
    set({ isLoading: true, error: null });
    try {
      const { data, error } = await supabase
        .from('events')
        .select('*')
        .order('created_at', { ascending: false });
        
      if (error) throw error;
      set({ events: data || [] });
    } catch (err: any) {
      console.error('Error fetching events:', err);
      set({ error: err.message });
    } finally {
      set({ isLoading: false });
    }
  },
  createEvent: async (eventData) => {
    set({ isLoading: true, error: null });
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("Must be logged in to create an event.");

      const { error } = await supabase
        .from('events')
        .insert([{ ...eventData, user_id: user.id }]);

      if (error) throw error;
      
      // Refresh events
      useEventStore.getState().fetchEvents();
    } catch (err: any) {
      console.error('Error creating event:', err);
      set({ error: err.message });
      throw err; // Re-throw so the UI can handle it
    } finally {
      set({ isLoading: false });
    }
  }
}));
