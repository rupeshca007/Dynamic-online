import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Compass,
  Users,
  BookOpen,
  Sparkles,
  Search,
  ArrowRight,
  TrendingUp,
  MapPin,
  Calendar,
  Layers,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import api from '../lib/api';

export default function HomePage() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [featuredCommunities, setFeaturedCommunities] = useState([]);
  const [latestBlogs, setLatestBlogs] = useState([]);
  const [recommendations, setRecommendations] = useState(['Photography Club', 'Startup Meet', 'Book Fair', 'Heritage Walk']);

  useEffect(() => {
    // Fetch featured communities and blogs from API
    api.get('/communities?sort=popular')
      .then((res) => {
        if (res.data.success) {
          setFeaturedCommunities(res.data.data.slice(0, 3));
        }
      })
      .catch(() => {
        // Fallback default
        setFeaturedCommunities([
          {
            _id: '1',
            name: 'Lalbagh Reads',
            description: 'Reading community at Lalbagh, BLR. We meet every Sunday from 10am - 1pm.',
            category: 'Books & Literature',
            bannerImage: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=600&q=80',
            members: [1, 2, 3, 4],
          },
          {
            _id: '2',
            name: 'Photography Lovers',
            description: 'Connect with Bangalore\'s photography enthusiasts and share your best clicks.',
            category: 'Photography',
            bannerImage: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=600&q=80',
            members: [1, 2, 3],
          },
          {
            _id: '3',
            name: 'Bangalore Book Club',
            description: 'A place for book lovers to discuss literature, share recommendations, and meet.',
            category: 'Books & Literature',
            bannerImage: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=600&q=80',
            members: [1, 2],
          },
        ]);
      });

    api.get('/blogs')
      .then((res) => {
        if (res.data.success) {
          setLatestBlogs(res.data.data.slice(0, 3));
        }
      })
      .catch(() => {});

    api.get('/recommendations')
      .then((res) => {
        if (res.data.success && res.data.data?.tags) {
          setRecommendations(res.data.data.tags);
        }
      })
      .catch(() => {});
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/communities?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const handleRecommendationClick = (tag) => {
    navigate(`/communities?search=${encodeURIComponent(tag)}`);
  };

  return (
    <div className="space-y-24 pb-20">
      {/* Hero Section */}
      <section className="relative pt-20 pb-28 overflow-hidden">
        {/* Ambient Glows */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-indigo-600/20 blur-[130px] rounded-full pointer-events-none" />
        <div className="absolute top-1/3 left-1/4 w-[400px] h-[300px] bg-pink-600/15 blur-[140px] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          {/* Top Pill */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel border border-indigo-500/30 text-xs font-semibold text-indigo-300 mb-8 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-pink-400 animate-spin" />
            <span>Hyper-Local Bengaluru Discovery & Social Engagement</span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.1] max-w-4xl mx-auto">
            Connect, Create & Discover in{' '}
            <span className="gradient-text">Bangalore</span>
          </h1>

          {/* Subtitle */}
          <p className="mt-6 text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Explore active local clubs, join vibrant neighborhood meetups, publish your local stories, and stay connected with the cultural pulse of Bengaluru.
          </p>

          {/* Hero CTAs */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/communities"
              className="px-7 py-3.5 rounded-xl font-bold text-sm bg-gradient-to-r from-indigo-600 via-indigo-500 to-pink-600 text-white shadow-xl shadow-indigo-600/25 hover:shadow-indigo-600/40 hover:scale-[1.02] transition-all flex items-center gap-2"
            >
              <Users className="w-4 h-4" />
              <span>Explore Communities</span>
            </Link>
            <Link
              to="/blogs"
              className="px-7 py-3.5 rounded-xl font-bold text-sm glass-card border border-slate-700 text-slate-200 hover:text-white hover:border-slate-600 transition-all flex items-center gap-2"
            >
              <BookOpen className="w-4 h-4 text-indigo-400" />
              <span>Read Local Blogs</span>
            </Link>
          </div>

          {/* Interactive Search Bar */}
          <div className="mt-12 max-w-2xl mx-auto">
            <form
              onSubmit={handleSearchSubmit}
              className="glass-panel p-2 rounded-2xl border border-slate-700 shadow-2xl flex items-center gap-2"
            >
              <div className="pl-3 text-slate-400">
                <Search className="w-5 h-5" />
              </div>
              <input
                type="text"
                placeholder="Search for photography walks, book clubs, startup meets..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 bg-transparent border-none text-sm text-white placeholder-slate-400 focus:outline-none px-2"
              />
              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-md transition-colors"
              >
                Search
              </button>
            </form>

            {/* Recommendations Pills */}
            <div className="mt-4 flex items-center justify-center flex-wrap gap-2 text-xs">
              <span className="text-slate-400 flex items-center gap-1 font-semibold">
                <TrendingUp className="w-3.5 h-3.5 text-pink-400" /> Recommended:
              </span>
              {recommendations.map((rec, idx) => (
                <button
                  key={idx}
                  onClick={() => handleRecommendationClick(rec)}
                  className="px-3 py-1 rounded-full bg-slate-900/80 hover:bg-indigo-600/20 text-slate-300 hover:text-indigo-300 border border-slate-800 hover:border-indigo-500/40 transition-colors"
                >
                  {rec}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-400">Vibrant Cityscapes</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">Bangalore Highlights & Gallery</h2>
          </div>
          <Link to="/explore" className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 flex items-center gap-1 mt-2 md:mt-0">
            View All City Expeditions <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass-card rounded-2xl overflow-hidden group border border-slate-800 relative h-72">
            <img
              src="https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&w=800&q=80"
              alt="Bangalore Event"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5">
              <span className="px-2.5 py-1 text-[10px] font-bold bg-pink-600 text-white rounded-full">Heritage</span>
              <h3 className="text-lg font-bold text-white mt-2">Cubbon Park Green Canopy</h3>
              <p className="text-xs text-slate-300 mt-1">Weekend reading circles & botanical walks</p>
            </div>
          </div>

          <div className="glass-card rounded-2xl overflow-hidden group border border-slate-800 relative h-72">
            <img
              src="https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=800&q=80"
              alt="Bangalore Culture"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5">
              <span className="px-2.5 py-1 text-[10px] font-bold bg-indigo-600 text-white rounded-full">Culture</span>
              <h3 className="text-lg font-bold text-white mt-2">Vidhana Soudha & Architecture</h3>
              <p className="text-xs text-slate-300 mt-1">Iconic Dravidian style landmark and guided tours</p>
            </div>
          </div>

          <div className="glass-card rounded-2xl overflow-hidden group border border-slate-800 relative h-72">
            <img
              src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80"
              alt="Landmarks of Bangalore"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5">
              <span className="px-2.5 py-1 text-[10px] font-bold bg-emerald-600 text-white rounded-full">Community</span>
              <h3 className="text-lg font-bold text-white mt-2">Photography Photo Walks</h3>
              <p className="text-xs text-slate-300 mt-1">Connecting creative visual storytellers across the city</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Communities & Events Quick Links */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Card 1 */}
          <Link
            to="/communities"
            className="glass-card p-8 rounded-3xl border border-slate-800 relative overflow-hidden group hover:border-indigo-500/50 transition-all flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-indigo-600/20 border border-indigo-500/40 flex items-center justify-center text-indigo-400 group-hover:scale-110 transition-transform">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold text-white">Join & Build Communities</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Discover active reading circles, photography collectives, and tech innovation networks. Create your own group in seconds with media uploads.
              </p>
            </div>
            <div className="mt-8 flex items-center gap-2 text-xs font-bold text-indigo-400">
              <span>Browse 20+ Bengaluru Communities</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>

          {/* Card 2 */}
          <Link
            to="/explore"
            className="glass-card p-8 rounded-3xl border border-slate-800 relative overflow-hidden group hover:border-pink-500/50 transition-all flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-pink-600/20 border border-pink-500/40 flex items-center justify-center text-pink-400 group-hover:scale-110 transition-transform">
                <Calendar className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold text-white">Explore Upcoming City Events</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Register for Sunday morning Lalbagh reading hours, heritage walks through historic markets, and hands-on photography expeditions.
              </p>
            </div>
            <div className="mt-8 flex items-center gap-2 text-xs font-bold text-pink-400">
              <span>View City Event Calendar</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        </div>
      </section>

      {/* Technology & Architecture Highlights */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-panel p-8 sm:p-12 rounded-3xl border border-slate-800 text-center">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-400">Production-Grade Architecture</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">Full-Stack Tech Stack Architecture</h2>
          <p className="text-xs text-slate-400 max-w-2xl mx-auto mt-2 leading-relaxed">
            Engineered for high performance, scalability, and security using modern web standards.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mt-8">
            <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800">
              <p className="text-xs font-bold text-white">React 18 & Vite</p>
              <p className="text-[10px] text-slate-400 mt-0.5">Frontend SPA</p>
            </div>
            <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800">
              <p className="text-xs font-bold text-white">Node & Express</p>
              <p className="text-[10px] text-slate-400 mt-0.5">RESTful APIs</p>
            </div>
            <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800">
              <p className="text-xs font-bold text-white">MongoDB</p>
              <p className="text-[10px] text-slate-400 mt-0.5">Mongoose ODM</p>
            </div>
            <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800">
              <p className="text-xs font-bold text-white">JWT & RBAC</p>
              <p className="text-[10px] text-slate-400 mt-0.5">Role Security</p>
            </div>
            <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800">
              <p className="text-xs font-bold text-white">AWS S3 SDK</p>
              <p className="text-[10px] text-slate-400 mt-0.5">Media Storage</p>
            </div>
            <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800">
              <p className="text-xs font-bold text-white">Docker</p>
              <p className="text-[10px] text-slate-400 mt-0.5">Containerized</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
