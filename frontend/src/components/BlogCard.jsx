import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Heart, MessageSquare, Clock, Trash2, ArrowRight } from 'lucide-react';

export default function BlogCard({ blog, onLike, onDelete, onReadMore }) {
  const { user, isAuthenticated, isAdmin } = useAuth();
  const [likeState, setLikeState] = useState({
    liked: isAuthenticated && user && blog.likes?.some((id) => (typeof id === 'object' ? id._id === user._id || id.id === user.id : id === user.id || id === user._id)),
    count: blog.likes?.length || 0,
  });

  const isAuthorOrAdmin = isAuthenticated && user && (
    isAdmin ||
    (blog.author && (blog.author._id === user._id || blog.author === user.id || blog.author === user._id))
  );

  const handleLikeClick = async (e) => {
    e.stopPropagation();
    if (!isAuthenticated) {
      alert('Please login to like this blog post!');
      return;
    }
    const newLiked = !likeState.liked;
    const newCount = newLiked ? likeState.count + 1 : Math.max(0, likeState.count - 1);
    setLikeState({ liked: newLiked, count: newCount });
    await onLike(blog._id);
  };

  const handleDeleteClick = (e) => {
    e.stopPropagation();
    if (confirm(`Are you sure you want to delete "${blog.title}"?`)) {
      onDelete(blog._id);
    }
  };

  return (
    <div
      onClick={() => onReadMore(blog)}
      className="glass-card rounded-2xl overflow-hidden border border-slate-800 flex flex-col group cursor-pointer transition-all duration-300"
    >
      {/* Cover Image */}
      <div className="relative h-48 w-full overflow-hidden bg-slate-800">
        <img
          src={blog.coverImage || 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=800&q=80'}
          alt={blog.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
        
        {/* Category Pill */}
        <span className="absolute top-3 left-3 px-2.5 py-1 text-[11px] font-semibold bg-indigo-600/80 backdrop-blur-md text-white rounded-full border border-indigo-400/30">
          {blog.category || 'General'}
        </span>

        {/* Read Time */}
        <span className="absolute bottom-3 left-3 flex items-center gap-1 px-2.5 py-0.5 text-[10px] font-medium bg-slate-900/80 backdrop-blur-md text-slate-300 rounded-full border border-slate-700">
          <Clock className="w-3 h-3 text-indigo-400" />
          {blog.readTime || '3 min read'}
        </span>

        {/* Delete button (Author or Admin) */}
        {isAuthorOrAdmin && (
          <button
            onClick={handleDeleteClick}
            title="Delete Blog Post"
            className="absolute top-3 right-3 p-2 bg-red-600/80 hover:bg-red-600 text-white rounded-full backdrop-blur-md transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Content */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <img
              src={blog.author?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=80&q=80'}
              alt={blog.authorName || 'Author'}
              className="w-5 h-5 rounded-full object-cover"
            />
            <span className="text-xs text-slate-400 font-medium">
              {blog.authorName || blog.author?.name || 'Bangalore Explorer'}
            </span>
          </div>

          <h3 className="text-base font-bold text-white group-hover:text-indigo-400 transition-colors line-clamp-2">
            {blog.title}
          </h3>

          <p className="text-xs text-slate-400 mt-2 line-clamp-3 leading-relaxed">
            {blog.excerpt}
          </p>
        </div>

        {/* Footer Actions (Likes, Comments, Read CTA) */}
        <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between">
          <div className="flex items-center gap-4">
            {/* Likes */}
            <button
              onClick={handleLikeClick}
              className={`flex items-center gap-1.5 text-xs font-semibold transition-colors ${
                likeState.liked
                  ? 'text-pink-400'
                  : 'text-slate-400 hover:text-pink-400'
              }`}
            >
              <Heart
                className={`w-4 h-4 transition-transform active:scale-125 ${
                  likeState.liked ? 'fill-pink-500 text-pink-500' : ''
                }`}
              />
              <span>{likeState.count}</span>
            </button>

            {/* Comments Count */}
            <div className="flex items-center gap-1.5 text-xs text-slate-400 font-semibold">
              <MessageSquare className="w-4 h-4" />
              <span>{blog.comments?.length || 0}</span>
            </div>
          </div>

          <span className="flex items-center gap-1 text-xs font-semibold text-indigo-400 group-hover:translate-x-0.5 transition-transform">
            Read <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>
    </div>
  );
}
