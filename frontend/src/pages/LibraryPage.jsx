import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  FolderHeart,
  Users,
  BookOpen,
  FileText,
  Trash2,
  ChevronRight,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import api from '../lib/api';
import CommunityDetailsModal from '../components/CommunityDetailsModal';

export default function LibraryPage() {
  const { user, isAuthenticated } = useAuth();
  const [joinedCommunities, setJoinedCommunities] = useState([]);
  const [createdCommunities, setCreatedCommunities] = useState([]);
  const [myBlogs, setMyBlogs] = useState([]);
  const [selectedCommunityForDetails, setSelectedCommunityForDetails] = useState(null);
  const [activeTab, setActiveTab] = useState('joined');

  const resourceGuides = [
    { title: 'Event Planning Guide for Bangalore 2024', desc: 'Permits, venues, and sound guidelines for city meetups', link: '#' },
    { title: 'How to Start a High-Engagement Community Group', desc: 'Curating meetups, member onboarding, and community safety', link: '#' },
    { title: 'Bengaluru Independent Creative & Tech Directory', desc: 'Co-working spaces, indie cafes, and cultural hubs', link: '#' },
    { title: 'Namma Metro & BMTC Public Transit Guide', desc: 'Green travel tips for weekend group expeditions', link: '#' },
  ];

  const fetchUserData = async () => {
    if (!isAuthenticated) return;
    try {
      const res = await api.get('/communities');
      if (res.data.success) {
        const all = res.data.data;
        const joined = all.filter((c) =>
          c.members?.some((m) => (typeof m === 'object' ? m._id === user?._id || m.id === user?.id : m === user?.id || m === user?._id))
        );
        const created = all.filter((c) =>
          c.creator && (c.creator._id === user?._id || c.creator === user?.id || c.creator === user?._id)
        );
        setJoinedCommunities(joined);
        setCreatedCommunities(created);
      }

      const blogRes = await api.get('/blogs');
      if (blogRes.data.success) {
        const authored = blogRes.data.data.filter((b) =>
          b.author && (b.author._id === user?._id || b.author === user?.id || b.author === user?._id)
        );
        setMyBlogs(authored);
      }
    } catch (err) {
      console.warn('Library load fallback:', err.message);
    }
  };

  useEffect(() => {
    fetchUserData();
  }, [isAuthenticated, user]);

  const handleLeave = async (communityId) => {
    if (confirm('Are you sure you want to leave this community?')) {
      try {
        await api.post(`/communities/${communityId}/leave`);
        fetchUserData();
      } catch (err) {
        alert(err.response?.data?.message || 'Error leaving community');
      }
    }
  };

  const handleDelete = async (communityId) => {
    if (confirm('Are you sure you want to delete this community permanently?')) {
      try {
        await api.delete(`/communities/${communityId}`);
        fetchUserData();
      } catch (err) {
        alert(err.response?.data?.message || 'Error deleting community');
      }
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-slate-800">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-600/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold mb-2">
            <FolderHeart className="w-3.5 h-3.5" />
            <span>Personal Dashboard & Resources</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Community Resource Library
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Access city organizer handbooks, manage your memberships, and review your publications.
          </p>
        </div>

        {isAuthenticated && user && (
          <div className="flex items-center gap-3 glass-panel px-4 py-2 rounded-2xl border border-slate-800">
            <img
              src={user.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=80&q=80'}
              alt={user.name}
              className="w-10 h-10 rounded-full object-cover border border-indigo-500/40"
            />
            <div>
              <p className="text-xs font-bold text-white leading-tight">{user.name}</p>
              <p className="text-[10px] text-slate-400">{user.email}</p>
            </div>
          </div>
        )}
      </div>

      {/* Guides Section */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold text-white flex items-center gap-2">
          <FileText className="w-5 h-5 text-indigo-400" />
          Community Guides & Bangalore Handbooks
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {resourceGuides.map((guide, idx) => (
            <div
              key={idx}
              className="glass-card p-5 rounded-2xl border border-slate-800 hover:border-indigo-500/40 transition-colors flex items-center justify-between group"
            >
              <div>
                <h3 className="text-xs font-bold text-white group-hover:text-indigo-400 transition-colors">
                  {guide.title}
                </h3>
                <p className="text-[11px] text-slate-400 mt-1">{guide.desc}</p>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-indigo-400 group-hover:translate-x-1 transition-all shrink-0 ml-3" />
            </div>
          ))}
        </div>
      </div>

      {/* Management Tabs */}
      <div className="space-y-6">
        <div className="flex items-center gap-3 border-b border-slate-800 pb-2">
          <button
            onClick={() => setActiveTab('joined')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'joined'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Joined Communities ({joinedCommunities.length})
          </button>
          <button
            onClick={() => setActiveTab('created')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'created'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Created Communities ({createdCommunities.length})
          </button>
          <button
            onClick={() => setActiveTab('blogs')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'blogs'
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            My Published Blogs ({myBlogs.length})
          </button>
        </div>

        {!isAuthenticated ? (
          <div className="glass-panel p-10 rounded-2xl border border-slate-800 text-center space-y-3">
            <Users className="w-8 h-8 text-slate-600 mx-auto" />
            <h3 className="text-sm font-bold text-white">Login to View Your Personal Library</h3>
            <p className="text-xs text-slate-400 max-w-sm mx-auto">
              Track your joined communities, manage groups you created, and manage published articles.
            </p>
            <Link
              to="/login"
              className="inline-block px-5 py-2.5 rounded-xl bg-indigo-600 text-white text-xs font-bold mt-2"
            >
              Login to Dashboard
            </Link>
          </div>
        ) : (
          <div>
            {/* Joined Communities Tab */}
            {activeTab === 'joined' && (
              <div className="space-y-3">
                {joinedCommunities.length === 0 ? (
                  <p className="text-xs text-slate-500 italic p-6 glass-panel rounded-2xl border border-slate-800">
                    You haven't joined any communities yet.{' '}
                    <Link to="/communities" className="text-indigo-400 underline font-semibold">
                      Explore communities to join
                    </Link>
                  </p>
                ) : (
                  joinedCommunities.map((c) => (
                    <div
                      key={c._id}
                      className="glass-panel p-4 rounded-2xl border border-slate-800 flex items-center justify-between flex-wrap gap-3"
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={c.bannerImage || 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=100&q=80'}
                          alt={c.name}
                          className="w-10 h-10 rounded-xl object-cover"
                        />
                        <div>
                          <h4 className="text-xs font-bold text-white">{c.name}</h4>
                          <span className="text-[10px] text-slate-400">{c.category}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setSelectedCommunityForDetails(c)}
                          className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium border border-slate-700"
                        >
                          View Details
                        </button>
                        <button
                          onClick={() => handleLeave(c._id)}
                          className="px-3 py-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 text-xs font-medium border border-red-500/30"
                        >
                          Leave
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {/* Created Communities Tab */}
            {activeTab === 'created' && (
              <div className="space-y-3">
                {createdCommunities.length === 0 ? (
                  <p className="text-xs text-slate-500 italic p-6 glass-panel rounded-2xl border border-slate-800">
                    You haven't created any communities yet.{' '}
                    <Link to="/communities" className="text-indigo-400 underline font-semibold">
                      Create one now
                    </Link>
                  </p>
                ) : (
                  createdCommunities.map((c) => (
                    <div
                      key={c._id}
                      className="glass-panel p-4 rounded-2xl border border-slate-800 flex items-center justify-between flex-wrap gap-3"
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={c.bannerImage || 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=100&q=80'}
                          alt={c.name}
                          className="w-10 h-10 rounded-xl object-cover"
                        />
                        <div>
                          <h4 className="text-xs font-bold text-white">{c.name}</h4>
                          <span className="text-[10px] text-slate-400">{c.category} • {c.members?.length || 1} Members</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setSelectedCommunityForDetails(c)}
                          className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium border border-slate-700"
                        >
                          View
                        </button>
                        <button
                          onClick={() => handleDelete(c._id)}
                          className="px-3 py-1.5 rounded-lg bg-red-600 hover:bg-red-500 text-white text-xs font-medium flex items-center gap-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Delete</span>
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {/* My Blogs Tab */}
            {activeTab === 'blogs' && (
              <div className="space-y-3">
                {myBlogs.length === 0 ? (
                  <p className="text-xs text-slate-500 italic p-6 glass-panel rounded-2xl border border-slate-800">
                    You haven't authored any blogs yet.{' '}
                    <Link to="/blogs" className="text-indigo-400 underline font-semibold">
                      Publish a story now
                    </Link>
                  </p>
                ) : (
                  myBlogs.map((b) => (
                    <div
                      key={b._id}
                      className="glass-panel p-4 rounded-2xl border border-slate-800 flex items-center justify-between flex-wrap gap-3"
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={b.coverImage || 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=100&q=80'}
                          alt={b.title}
                          className="w-10 h-10 rounded-xl object-cover"
                        />
                        <div>
                          <h4 className="text-xs font-bold text-white">{b.title}</h4>
                          <span className="text-[10px] text-slate-400">{b.category} • {b.likes?.length || 0} Likes</span>
                        </div>
                      </div>
                      <Link
                        to="/blogs"
                        className="px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-medium"
                      >
                        View in Blogs
                      </Link>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        )}
      </div>

      <CommunityDetailsModal
        community={selectedCommunityForDetails}
        isOpen={Boolean(selectedCommunityForDetails)}
        onClose={() => setSelectedCommunityForDetails(null)}
      />
    </div>
  );
}
