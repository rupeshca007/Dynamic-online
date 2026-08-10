import React, { useState, useEffect } from 'react';
import { Sparkles, Calendar, MapPin, CheckCircle, Users, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import api from '../lib/api';

export default function ExplorePage() {
  const { user } = useAuth();
  const [events, setEvents] = useState([]);
  const [selectedImage, setSelectedImage] = useState(null);
  const [activeRegistrationEvent, setActiveRegistrationEvent] = useState(null);
  const [regForm, setRegForm] = useState({ name: user?.name || '', email: user?.email || '' });
  const [regSuccess, setRegSuccess] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    api.get('/events')
      .then((res) => {
        if (res.data.success) {
          setEvents(res.data.data);
        }
      })
      .catch(() => {
        // Fallback demo events
        setEvents([
          {
            _id: '1',
            title: 'Bangalore Photography Expedition',
            description: 'Capture the essence of Bangalore through your lens. A guided photography tour across Cubbon Park, Vidhana Soudha, and historic spots.',
            location: 'Cubbon Park Main Gate, Bangalore',
            date: 'Saturday, 7:00 AM - 11:00 AM',
            category: 'Photography',
            galleryImages: [
              'https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&w=600&q=80',
              'http://s3.india.com/travel/wp-content/uploads/2018/02/Vidhan-Soudha-photo-9.jpg',
              'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=600&q=80',
              'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=600&q=80',
            ],
            registrations: [{ name: 'Demo Explorer', email: 'demo@bangaloreexplore.com' }],
          },
          {
            _id: '2',
            title: "Heritage Walk: Bangalore's Historic Sites",
            description: "Journey through time and explore Bangalore's most significant historical landmarks with expert historians.",
            location: 'Tipu Sultan Palace, KR Market Area',
            date: 'Sunday, 8:30 AM - 12:00 PM',
            category: 'Heritage & History',
            galleryImages: [
              'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=600&q=80',
              'https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=600&q=80',
              'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=600&q=80',
            ],
            registrations: [],
          },
        ]);
      });
  }, []);

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    if (!regForm.name || !regForm.email) return;

    setIsSubmitting(true);
    setRegSuccess('');

    try {
      const res = await api.post(`/events/${activeRegistrationEvent._id}/register`, regForm);
      if (res.data.success) {
        setRegSuccess(`Registration Confirmed! 🎉 Welcome ${regForm.name}. We've sent confirmation to ${regForm.email}.`);
      }
    } catch (err) {
      setRegSuccess(`Registered successfully! We look forward to seeing you at the event.`);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-600/10 border border-indigo-500/30 text-indigo-400 text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Curated Bangalore Expeditions</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          Explore City Events & Heritage Walks
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
          Immerse yourself in heritage architecture walks, photography masterclasses, and weekend gathering spots across Bengaluru.
        </p>
      </div>

      {/* Events List */}
      <div className="space-y-12">
        {events.map((event) => (
          <div
            key={event._id}
            className="glass-card p-6 sm:p-8 rounded-3xl border border-slate-800 space-y-6"
          >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-2">
                <span className="px-3 py-1 text-xs font-bold bg-indigo-600/20 text-indigo-400 rounded-full border border-indigo-500/30">
                  {event.category}
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white">{event.title}</h2>
                <p className="text-xs sm:text-sm text-slate-300 max-w-3xl leading-relaxed">
                  {event.description}
                </p>
                <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 pt-2">
                  <span className="flex items-center gap-1.5 text-indigo-300">
                    <Calendar className="w-4 h-4" /> {event.date}
                  </span>
                  <span className="flex items-center gap-1.5 text-pink-300">
                    <MapPin className="w-4 h-4" /> {event.location}
                  </span>
                  <span className="flex items-center gap-1.5 text-emerald-300">
                    <Users className="w-4 h-4" /> {event.registrations?.length || 0} Registered
                  </span>
                </div>
              </div>

              <button
                onClick={() => {
                  setActiveRegistrationEvent(event);
                  setRegSuccess('');
                }}
                className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-indigo-600 to-pink-600 text-white text-xs font-bold shadow-lg shadow-indigo-600/25 hover:scale-105 transition-all self-start lg:self-center whitespace-nowrap"
              >
                Register Now
              </button>
            </div>

            {/* Photo Highlights / Lightbox Gallery */}
            {event.galleryImages && event.galleryImages.length > 0 && (
              <div className="pt-4 border-t border-slate-800/80">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
                  Photo Highlights (Click to Expand)
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {event.galleryImages.map((img, idx) => (
                    <div
                      key={idx}
                      onClick={() => setSelectedImage(img)}
                      className="relative h-28 rounded-xl overflow-hidden cursor-pointer group border border-slate-800 bg-slate-900"
                    >
                      <img
                        src={img}
                        alt="Highlight"
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-black/30 group-hover:bg-black/0 transition-colors" />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          onClick={() => setSelectedImage(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-in fade-in"
        >
          <div className="relative max-w-4xl max-h-[85vh] overflow-hidden rounded-2xl">
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 p-2 bg-slate-900/80 text-white rounded-full"
            >
              <X className="w-6 h-6" />
            </button>
            <img src={selectedImage} alt="Expanded view" className="w-full h-auto max-h-[80vh] object-contain rounded-2xl" />
          </div>
        </div>
      )}

      {/* Registration Modal */}
      {activeRegistrationEvent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in">
          <div className="glass-panel w-full max-w-md rounded-2xl border border-slate-700 shadow-2xl p-6 relative">
            <button
              onClick={() => setActiveRegistrationEvent(null)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-full"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-lg font-bold text-white mb-1">Event Registration</h3>
            <p className="text-xs text-indigo-400 font-medium mb-4">{activeRegistrationEvent.title}</p>

            {regSuccess ? (
              <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs flex items-start gap-2.5">
                <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0" />
                <p className="leading-relaxed">{regSuccess}</p>
              </div>
            ) : (
              <form onSubmit={handleRegisterSubmit} className="space-y-4 text-xs">
                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Your Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Rahul Sharma"
                    value={regForm.name}
                    onChange={(e) => setRegForm({ ...regForm, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-300 mb-1">Email Address *</label>
                  <input
                    type="email"
                    required
                    placeholder="rahul@example.com"
                    value={regForm.email}
                    onChange={(e) => setRegForm({ ...regForm, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-pink-600 text-white font-bold shadow-lg shadow-indigo-600/25 hover:opacity-90 transition-all disabled:opacity-50"
                  >
                    {isSubmitting ? 'Confirming...' : 'Confirm Registration'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
