import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, Github, Twitter, Instagram, Linkedin, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="glass-panel border-t border-slate-800/80 mt-20 pt-14 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Col 1 */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 to-pink-500 flex items-center justify-center">
                <Compass className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg font-bold text-white tracking-tight">
                Bangalore<span className="text-indigo-400">Explore</span>
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              The premier hyper-local community & discovery platform connecting citizens across Bengaluru through events, reading clubs, tech hubs, and stories.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a href="#" className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-indigo-600 transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-pink-600 transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-blue-600 transition-colors">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-700 transition-colors">
                <Github className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2 */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-4">Explore Platform</h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li><Link to="/communities" className="hover:text-indigo-400 transition-colors">Communities & Clubs</Link></li>
              <li><Link to="/blogs" className="hover:text-indigo-400 transition-colors">Local Stories & Blogs</Link></li>
              <li><Link to="/explore" className="hover:text-indigo-400 transition-colors">Events & Heritage Walks</Link></li>
              <li><Link to="/library" className="hover:text-indigo-400 transition-colors">Resource Library</Link></li>
            </ul>
          </div>

          {/* Col 3 */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-4">Popular Hubs</h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li><Link to="/communities" className="hover:text-indigo-400 transition-colors">Lalbagh Reads Club</Link></li>
              <li><Link to="/communities" className="hover:text-indigo-400 transition-colors">Photography Lovers BLR</Link></li>
              <li><Link to="/communities" className="hover:text-indigo-400 transition-colors">Tech Innovation Hub</Link></li>
              <li><Link to="/communities" className="hover:text-indigo-400 transition-colors">Bangalore Book Club</Link></li>
            </ul>
          </div>

          {/* Col 4 */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-4">Support & Contact</h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li><Link to="/help" className="hover:text-indigo-400 transition-colors">Help Center & FAQs</Link></li>
              <li><Link to="/contact" className="hover:text-indigo-400 transition-colors">Contact City Organizers</Link></li>
              <li><Link to="/login" className="hover:text-indigo-400 transition-colors">Admin Portal & Login</Link></li>
              <li><span className="text-slate-500">Bengaluru, Karnataka 560001</span></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800/80 mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>&copy; {new Date().getFullYear()} Bangalore Explore. Built with React, Express, MongoDB & AWS S3.</p>
          <p className="flex items-center gap-1">
            Crafted for Bengaluru community engagement <Heart className="w-3.5 h-3.5 text-pink-500 fill-pink-500" />
          </p>
        </div>
      </div>
    </footer>
  );
}
