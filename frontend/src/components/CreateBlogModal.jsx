import React, { useState } from 'react';
import { X, Upload, BookOpen, Sparkles } from 'lucide-react';
import api from '../lib/api';

export default function CreateBlogModal({ isOpen, onClose, onCreated }) {
  const [formData, setFormData] = useState({
    title: '',
    category: 'Culture & Gems',
    excerpt: '',
    content: '',
    tags: 'Bangalore, Culture, Stories',
  });
  const [imageFile, setImageFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      let coverImageUrl = '';

      if (imageFile) {
        const uploadData = new FormData();
        uploadData.append('file', imageFile);
        const uploadRes = await api.post('/uploads', uploadData, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
        if (uploadRes.data.success) {
          coverImageUrl = uploadRes.data.url;
        }
      }

      const payload = {
        title: formData.title,
        category: formData.category,
        excerpt: formData.excerpt,
        content: formData.content,
        tags: formData.tags.split(',').map((t) => t.trim()),
        coverImage: coverImageUrl || undefined,
      };

      const res = await api.post('/blogs', payload);
      if (res.data.success) {
        onCreated(res.data.data);
        onClose();
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to publish blog post. Try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="glass-panel w-full max-w-2xl rounded-2xl border border-slate-700 shadow-2xl p-6 relative max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-full transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2.5 mb-5">
          <div className="p-2 rounded-lg bg-pink-600/20 border border-pink-500/30 text-pink-400">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">Publish a Local Blog Story</h2>
            <p className="text-xs text-slate-400">Share your experiences, guides, or insights about Bengaluru</p>
          </div>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-xs text-red-300">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div>
            <label className="block font-semibold text-slate-300 mb-1">Article Title *</label>
            <input
              type="text"
              required
              placeholder="e.g. Best Filter Coffee Trails in Basavanagudi"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-pink-500 transition-colors"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-slate-300 mb-1">Category</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700 text-white focus:outline-none focus:border-pink-500 transition-colors"
              >
                <option value="Culture & Gems">Culture & Gems</option>
                <option value="Tech & Startups">Tech & Startups</option>
                <option value="Travel & Gateways">Travel & Gateways</option>
                <option value="Food & Dining">Food & Dining</option>
                <option value="Community Stories">Community Stories</option>
                <option value="General">General</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-300 mb-1">Tags (comma-separated)</label>
              <input
                type="text"
                placeholder="Food, Basavanagudi, Coffee"
                value={formData.tags}
                onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700 text-white placeholder-slate-500 focus:border-pink-500 transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block font-semibold text-slate-300 mb-1">Short Excerpt / Summary *</label>
            <input
              type="text"
              required
              placeholder="A 1-2 sentence preview for the card..."
              value={formData.excerpt}
              onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-pink-500 transition-colors"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-300 mb-1">Cover Image (AWS S3 Upload)</label>
            <div className="flex items-center gap-3">
              <label className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-dashed border-slate-700 hover:border-pink-500 bg-slate-900/50 cursor-pointer text-slate-400 hover:text-white transition-all">
                <Upload className="w-4 h-4 text-pink-400" />
                <span>{imageFile ? imageFile.name : 'Choose cover image to upload'}</span>
                <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
              </label>
              {previewUrl && (
                <img src={previewUrl} alt="Preview" className="w-12 h-12 rounded-xl object-cover border border-slate-700" />
              )}
            </div>
          </div>

          <div>
            <label className="block font-semibold text-slate-300 mb-1">Full Article Content *</label>
            <textarea
              required
              rows={8}
              placeholder="Write your article here..."
              value={formData.content}
              onChange={(e) => setFormData({ ...formData, content: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-pink-500 transition-colors font-sans leading-relaxed"
            />
          </div>

          <div className="pt-4 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-slate-400 hover:text-white bg-slate-800 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-2 rounded-xl bg-gradient-to-r from-pink-600 to-indigo-600 text-white font-semibold shadow-lg shadow-pink-500/20 hover:opacity-90 transition-all disabled:opacity-50"
            >
              {loading ? 'Publishing...' : 'Publish Blog'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
