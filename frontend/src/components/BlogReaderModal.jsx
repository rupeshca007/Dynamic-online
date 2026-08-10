import React, { useState } from 'react';
import { X, Heart, MessageSquare, Clock, Send, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import api from '../lib/api';

export default function BlogReaderModal({ blog, isOpen, onClose, onLikeToggle }) {
  const { user, isAuthenticated } = useAuth();
  const [commentText, setCommentText] = useState('');
  const [comments, setComments] = useState(blog?.comments || []);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [likeState, setLikeState] = useState({
    liked: isAuthenticated && user && blog?.likes?.some((id) => (typeof id === 'object' ? id._id === user._id || id.id === user.id : id === user.id || id === user._id)),
    count: blog?.likes?.length || 0,
  });

  if (!isOpen || !blog) return null;

  const handleLike = async () => {
    if (!isAuthenticated) {
      alert('Please login to like this blog post!');
      return;
    }
    const newLiked = !likeState.liked;
    const newCount = newLiked ? likeState.count + 1 : Math.max(0, likeState.count - 1);
    setLikeState({ liked: newLiked, count: newCount });
    if (onLikeToggle) {
      onLikeToggle(blog._id);
    }
  };

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      alert('Please login to add a comment!');
      return;
    }
    if (!commentText.trim()) return;

    setIsSubmitting(true);
    try {
      const res = await api.post(`/blogs/${blog._id}/comments`, { text: commentText });
      if (res.data.success) {
        setComments(res.data.data);
        setCommentText('');
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to submit comment.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="glass-panel w-full max-w-3xl rounded-2xl border border-slate-700 shadow-2xl overflow-hidden relative max-h-[92vh] flex flex-col">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-white rounded-full backdrop-blur-md transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Scrollable Content */}
        <div className="overflow-y-auto flex-1">
          {/* Header Image */}
          <div className="relative h-64 sm:h-72 w-full bg-slate-800">
            <img
              src={blog.coverImage || 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1200&q=80'}
              alt={blog.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
            <div className="absolute bottom-5 left-6 right-6">
              <span className="px-3 py-1 text-xs font-semibold bg-indigo-600/90 text-white rounded-full backdrop-blur-md border border-indigo-400/30">
                {blog.category || 'General'}
              </span>
              <h1 className="text-xl sm:text-2xl font-bold text-white mt-2 leading-tight">
                {blog.title}
              </h1>
            </div>
          </div>

          {/* Metadata & Author Bar */}
          <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between flex-wrap gap-4 bg-slate-900/40">
            <div className="flex items-center gap-3">
              <img
                src={blog.author?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=80&q=80'}
                alt={blog.authorName || 'Author'}
                className="w-9 h-9 rounded-full border border-indigo-500/30 object-cover"
              />
              <div>
                <p className="text-xs font-semibold text-white">
                  {blog.authorName || blog.author?.name || 'Bangalore Explorer'}
                </p>
                <p className="text-[10px] text-slate-400 flex items-center gap-2">
                  <span>{new Date(blog.createdAt || Date.now()).toLocaleDateString()}</span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3 text-indigo-400" />
                    {blog.readTime || '3 min read'}
                  </span>
                </p>
              </div>
            </div>

            {/* Like button in Reader */}
            <button
              onClick={handleLike}
              className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                likeState.liked
                  ? 'bg-pink-500/20 text-pink-300 border border-pink-500/40'
                  : 'bg-slate-800 text-slate-300 hover:text-pink-400 border border-slate-700'
              }`}
            >
              <Heart
                className={`w-4 h-4 ${likeState.liked ? 'fill-pink-500 text-pink-500' : ''}`}
              />
              <span>{likeState.count} {likeState.count === 1 ? 'Like' : 'Likes'}</span>
            </button>
          </div>

          {/* Article Body */}
          <div className="px-6 py-6 prose prose-invert max-w-none text-slate-300 text-sm leading-relaxed whitespace-pre-line">
            {blog.content}
          </div>

          {/* Tags */}
          {blog.tags && blog.tags.length > 0 && (
            <div className="px-6 pb-6 flex flex-wrap gap-2">
              {blog.tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 text-[11px] font-medium bg-slate-800 text-slate-400 rounded-lg border border-slate-700/60"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}

          {/* Comment Section */}
          <div className="border-t border-slate-800 p-6 bg-slate-950/40">
            <h3 className="text-sm font-bold text-white flex items-center gap-2 mb-4">
              <MessageSquare className="w-4 h-4 text-indigo-400" />
              Comments ({comments.length})
            </h3>

            {/* Post Comment Input */}
            <form onSubmit={handleCommentSubmit} className="flex gap-2 mb-6">
              <input
                type="text"
                placeholder={isAuthenticated ? "Add to the discussion..." : "Login to write a comment"}
                disabled={!isAuthenticated || isSubmitting}
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                className="flex-1 px-4 py-2 text-xs rounded-xl bg-slate-900 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors disabled:opacity-50"
              />
              <button
                type="submit"
                disabled={!isAuthenticated || isSubmitting || !commentText.trim()}
                className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold flex items-center gap-1.5 transition-all disabled:opacity-40"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Post</span>
              </button>
            </form>

            {/* Comments List */}
            <div className="space-y-3 max-h-60 overflow-y-auto">
              {comments.length === 0 ? (
                <p className="text-xs text-slate-500 italic">No comments yet. Be the first to share your thoughts!</p>
              ) : (
                comments.map((comment, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 text-xs">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-semibold text-indigo-300">{comment.userName || 'Community Member'}</span>
                      <span className="text-[10px] text-slate-500">
                        {new Date(comment.createdAt || Date.now()).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                    <p className="text-slate-300 leading-relaxed">{comment.text}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
