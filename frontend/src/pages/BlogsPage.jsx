import React, { useState, useEffect } from 'react';
import { BookOpen, Plus, Search, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import api from '../lib/api';
import BlogCard from '../components/BlogCard';
import CreateBlogModal from '../components/CreateBlogModal';
import BlogReaderModal from '../components/BlogReaderModal';

export default function BlogsPage() {
  const { isAuthenticated } = useAuth();
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [selectedBlogForReading, setSelectedBlogForReading] = useState(null);

  const categories = [
    'All',
    'Culture & Gems',
    'Tech & Startups',
    'Travel & Gateways',
    'Food & Dining',
    'Community Stories',
    'General',
  ];

  const fetchBlogs = async () => {
    setLoading(true);
    try {
      const params = {};
      if (selectedCategory !== 'All') params.category = selectedCategory;
      if (search.trim()) params.search = search.trim();

      const res = await api.get('/blogs', { params });
      if (res.data.success) {
        setBlogs(res.data.data);
      }
    } catch (err) {
      console.warn('API fetch blogs fallback:', err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, [selectedCategory]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchBlogs();
  };

  const handleLike = async (blogId) => {
    try {
      await api.post(`/blogs/${blogId}/like`);
    } catch (err) {
      console.error('Like error:', err);
    }
  };

  const handleDelete = async (blogId) => {
    try {
      const res = await api.delete(`/blogs/${blogId}`);
      if (res.data.success) {
        setBlogs((prev) => prev.filter((b) => b._id !== blogId));
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Error deleting blog');
    }
  };

  const handleCreated = (newBlog) => {
    setBlogs((prev) => [newBlog, ...prev]);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-slate-800">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-600/10 border border-pink-500/30 text-pink-400 text-xs font-semibold mb-2">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Bengaluru Stories & Journals</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Local Blogs & Guides
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Discover hidden spots, tech insights, food trails, and personal essays from Bangalore citizens.
          </p>
        </div>

        <button
          onClick={() => {
            if (!isAuthenticated) {
              alert('Please login or register to publish a blog post!');
              return;
            }
            setIsCreateModalOpen(true);
          }}
          className="px-5 py-3 rounded-xl bg-gradient-to-r from-pink-600 to-indigo-600 text-white text-xs font-bold shadow-lg shadow-pink-600/25 hover:shadow-pink-600/40 hover:scale-105 transition-all flex items-center justify-center gap-2"
        >
          <Plus className="w-4 h-4" />
          <span>Publish New Blog</span>
        </button>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 overflow-x-auto w-full lg:w-auto pb-2 lg:pb-0 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                selectedCategory === cat
                  ? 'bg-pink-600 text-white shadow-md shadow-pink-600/30'
                  : 'glass-panel text-slate-400 hover:text-white border-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <form onSubmit={handleSearchSubmit} className="w-full lg:w-80 flex items-center gap-2">
          <div className="flex-1 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search blogs & authors..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-xs rounded-xl bg-slate-900/90 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-pink-500 transition-colors"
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

      {/* Grid of Blogs */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="h-80 rounded-2xl glass-card border border-slate-800 animate-pulse" />
          ))}
        </div>
      ) : blogs.length === 0 ? (
        <div className="glass-panel p-12 rounded-3xl border border-slate-800 text-center space-y-4">
          <BookOpen className="w-10 h-10 text-slate-600 mx-auto" />
          <h3 className="text-lg font-bold text-white">No blog posts found</h3>
          <p className="text-xs text-slate-400 max-w-sm mx-auto">
            Be the first to publish a story or adjust your filter criteria.
          </p>
          <button
            onClick={() => {
              setSearch('');
              setSelectedCategory('All');
            }}
            className="px-4 py-2 text-xs font-semibold rounded-xl bg-slate-800 text-pink-400 border border-slate-700"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogs.map((blog) => (
            <BlogCard
              key={blog._id}
              blog={blog}
              onLike={handleLike}
              onDelete={handleDelete}
              onReadMore={(b) => setSelectedBlogForReading(b)}
            />
          ))}
        </div>
      )}

      {/* Modals */}
      <CreateBlogModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onCreated={handleCreated}
      />

      <BlogReaderModal
        blog={selectedBlogForReading}
        isOpen={Boolean(selectedBlogForReading)}
        onClose={() => setSelectedBlogForReading(null)}
        onLikeToggle={handleLike}
      />
    </div>
  );
}
