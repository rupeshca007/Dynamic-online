import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Users, Plus, Search, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import api from '../lib/api';
import CommunityCard from '../components/CommunityCard';
import CreateCommunityModal from '../components/CreateCommunityModal';
import CommunityDetailsModal from '../components/CommunityDetailsModal';

export default function CommunitiesPage() {
  const [searchParams] = useSearchParams();
  const initialSearch = searchParams.get('search') || '';

  const { isAuthenticated } = useAuth();
  const [communities, setCommunities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(initialSearch);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [selectedCommunityForDetails, setSelectedCommunityForDetails] = useState(null);

  const categories = [
    'All',
    'Books & Literature',
    'Photography',
    'Tech & Startups',
    'Art & Culture',
    'Outdoors & Travel',
    'General',
  ];

  const fetchCommunities = async () => {
    setLoading(true);
    try {
      const params = {};
      if (selectedCategory !== 'All') params.category = selectedCategory;
      if (search.trim()) params.search = search.trim();

      const res = await api.get('/communities', { params });
      if (res.data.success) {
        setCommunities(res.data.data);
      }
    } catch (err) {
      console.warn('API fetch communities fallback:', err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCommunities();
  }, [selectedCategory]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchCommunities();
  };

  const handleJoin = async (communityId) => {
    try {
      const res = await api.post(`/communities/${communityId}/join`);
      if (res.data.success) {
        fetchCommunities();
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Error joining community');
    }
  };

  const handleLeave = async (communityId) => {
    try {
      const res = await api.post(`/communities/${communityId}/leave`);
      if (res.data.success) {
        fetchCommunities();
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Error leaving community');
    }
  };

  const handleDelete = async (communityId) => {
    try {
      const res = await api.delete(`/communities/${communityId}`);
      if (res.data.success) {
        setCommunities((prev) => prev.filter((c) => c._id !== communityId));
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Error deleting community');
    }
  };

  const handleCreated = (newCommunity) => {
    setCommunities((prev) => [newCommunity, ...prev]);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-slate-800">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-600/10 border border-indigo-500/30 text-indigo-400 text-xs font-semibold mb-2">
            <Users className="w-3.5 h-3.5" />
            <span>Community Circles</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Bengaluru Communities
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Connect with book clubs, photographers, founders, and creators in your area.
          </p>
        </div>

        <button
          onClick={() => {
            if (!isAuthenticated) {
              alert('Please login or register to create a community!');
              return;
            }
            setIsCreateModalOpen(true);
          }}
          className="px-5 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-pink-600 text-white text-xs font-bold shadow-lg shadow-indigo-600/25 hover:shadow-indigo-600/40 hover:scale-105 transition-all flex items-center justify-center gap-2"
        >
          <Plus className="w-4 h-4" />
          <span>Create New Community</span>
        </button>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto w-full lg:w-auto pb-2 lg:pb-0 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                selectedCategory === cat
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                  : 'glass-panel text-slate-400 hover:text-white border-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <form onSubmit={handleSearchSubmit} className="w-full lg:w-80 flex items-center gap-2">
          <div className="flex-1 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search communities..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-xs rounded-xl bg-slate-900/90 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
            />
          </div>
          <button
            type="submit"
            className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold border border-slate-700 transition-colors"
          >
            Filter
          </button>
        </form>
      </div>

      {/* Grid of Communities */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="h-80 rounded-2xl glass-card border border-slate-800 animate-pulse" />
          ))}
        </div>
      ) : communities.length === 0 ? (
        <div className="glass-panel p-12 rounded-3xl border border-slate-800 text-center space-y-4">
          <Users className="w-10 h-10 text-slate-600 mx-auto" />
          <h3 className="text-lg font-bold text-white">No communities found</h3>
          <p className="text-xs text-slate-400 max-w-sm mx-auto">
            Try adjusting your search criteria or category filter, or be the first to create one!
          </p>
          <button
            onClick={() => {
              setSearch('');
              setSelectedCategory('All');
            }}
            className="px-4 py-2 text-xs font-semibold rounded-xl bg-slate-800 text-indigo-400 border border-slate-700"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {communities.map((community) => (
            <CommunityCard
              key={community._id}
              community={community}
              onJoin={handleJoin}
              onLeave={handleLeave}
              onDelete={handleDelete}
              onOpenDetails={(c) => setSelectedCommunityForDetails(c)}
            />
          ))}
        </div>
      )}

      {/* Modals */}
      <CreateCommunityModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onCreated={handleCreated}
      />

      <CommunityDetailsModal
        community={selectedCommunityForDetails}
        isOpen={Boolean(selectedCommunityForDetails)}
        onClose={() => setSelectedCommunityForDetails(null)}
      />
    </div>
  );
}
