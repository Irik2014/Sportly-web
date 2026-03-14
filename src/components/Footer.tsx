import { Shield } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-zinc-900 border-t border-white/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="p-1.5 bg-gradient-to-br from-violet-500 to-pink-500 rounded-lg">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-lg tracking-tight text-white">Sportly</span>
            </div>
            <p className="text-zinc-400 max-w-sm">
              The easy way for parents to discover, register, and manage participation in exciting sports events.
            </p>
          </div>
          
          <div>
            <h3 className="font-semibold text-white mb-4">Platform</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-zinc-400 hover:text-white transition-colors">Browse Events</a></li>
              <li><a href="#" className="text-zinc-400 hover:text-white transition-colors">Organizers</a></li>
              <li><a href="#" className="text-zinc-400 hover:text-white transition-colors">Pricing</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4">Support</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-zinc-400 hover:text-white transition-colors">Help Center</a></li>
              <li><a href="#" className="text-zinc-400 hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#" className="text-zinc-400 hover:text-white transition-colors">Privacy Policy</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 text-center text-zinc-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Sportly. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
