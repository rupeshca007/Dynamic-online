import React, { useState } from 'react';
import { X, Upload, Sparkles, Image as ImageIcon } from 'lucide-react';
import api from '../lib/api';

export default function CreateCommunityModal({ isOpen, onClose, onCreated }) {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: 'General',
    instagram: '',
    facebook: '',
    discord: '',
    linktree: '',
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
      let bannerImageUrl = '';

      // Upload image first if selected
      if (imageFile) {
        const uploadData = new FormData();
        uploadData.append('file', imageFile);
        const uploadRes = await api.post('/uploads', uploadData, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
        if (uploadRes.data.success) {
          bannerImageUrl = uploadRes.data.url;
        }
      }

      const payload = {
        name: formData.name,
        description: formData.description,
        category: formData.category,
        bannerImage: bannerImageUrl || undefined,
        socialLinks: {
          instagram: formData.instagram,
          facebook: formData.facebook,
          discord: formData.discord,
          linktree: formData.linktree,
        },
      };

      const res = await api.post('/communities', payload);
      if (res.data.success) {
        onCreated(res.data.data);
        onClose();
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create community. Try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="glass-panel w-full max-w-lg rounded-2xl border border-slate-700 shadow-2xl p-6 relative max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-full transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2.5 mb-5">
          <div className="p-2 rounded-lg bg-indigo-600/20 border border-indigo-500/30 text-indigo-400">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">Create New Community</h2>
            <p className="text-xs text-slate-400">Connect enthusiasts across Bengaluru</p>
          </div>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-xs text-red-300">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div>
            <label className="block font-semibold text-slate-300 mb-1">Community Name *</label>
            <input
              type="text"
              required
              placeholder="e.g. Indiranagar Book Lovers"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-300 mb-1">Category</label>
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700 text-white focus:outline-none focus:border-indigo-500 transition-colors"
            >
              <option value="Tech & Startups">Tech & Startups</option>
              <option value="Photography">Photography</option>
              <option value="Books & Literature">Books & Literature</option>
              <option value="Art & Culture">Art & Culture</option>
              <option value="Outdoors & Travel">Outdoors & Travel</option>
              <option value="Food & Lifestyle">Food & Lifestyle</option>
              <option value="General">General</option>
            </select>
          </div>

          <div>
            <label className="block font-semibold text-slate-300 mb-1">Description *</label>
            <textarea
              required
              rows={3}
              placeholder="What is this community about? When do you meet?"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
            />
          </div>

          {/* Banner Media Upload (S3 Integrated) */}
          <div>
            <label className="block font-semibold text-slate-300 mb-1">Banner Image (AWS S3 Upload)</label>
            <div className="flex items-center gap-3">
              <label className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-dashed border-slate-700 hover:border-indigo-500 bg-slate-900/50 cursor-pointer text-slate-400 hover:text-white transition-all">
                <Upload className="w-4 h-4 text-indigo-400" />
                <span>{imageFile ? imageFile.name : 'Choose image to upload'}</span>
                <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
              </label>
              {previewUrl && (
                <img src={previewUrl} alt="Preview" className="w-12 h-12 rounded-xl object-cover border border-slate-700" />
              )}
            </div>
          </div>

          {/* Social links */}
          <div className="pt-2 border-t border-slate-800 space-y-2.5">
            <h4 className="font-semibold text-slate-300">Social Links (Optional)</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <input
                type="url"
                placeholder="Instagram URL"
                value={formData.instagram}
                onChange={(e) => setFormData({ ...formData, instagram: e.target.value })}
                className="px-3 py-2 rounded-lg bg-slate-900/80 border border-slate-700 text-white placeholder-slate-500 focus:border-indigo-500"
              />
              <input
                type="url"
                placeholder="Facebook URL"
                value={formData.facebook}
                onChange={(e) => setFormData({ ...formData, facebook: e.target.value })}
                className="px-3 py-2 rounded-lg bg-slate-900/80 border border-slate-700 text-white placeholder-slate-500 focus:border-indigo-500"
              />
              <input
                type="url"
                placeholder="Discord URL"
                value={formData.discord}
                onChange={(e) => setFormData({ ...formData, discord: e.target.value })}
                className="px-3 py-2 rounded-lg bg-slate-900/80 border border-slate-700 text-white placeholder-slate-500 focus:border-indigo-500"
              />
              <input
                type="url"
                placeholder="Linktree URL"
                value={formData.linktree}
                onChange={(e) => setFormData({ ...formData, linktree: e.target.value })}
                className="px-3 py-2 rounded-lg bg-slate-900/80 border border-slate-700 text-white placeholder-slate-500 focus:border-indigo-500"
              />
            </div>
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
              className="px-5 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-pink-600 text-white font-semibold shadow-lg shadow-indigo-500/20 hover:opacity-90 transition-all disabled:opacity-50"
            >
              {loading ? 'Creating...' : 'Create Community'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
