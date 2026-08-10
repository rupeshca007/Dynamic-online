import React from 'react';
import { X, Users, Calendar, MapPin, Sparkles, Instagram, Facebook, ExternalLink } from 'lucide-react';

export default function CommunityDetailsModal({ community, isOpen, onClose }) {
  if (!isOpen || !community) return null;

  const members = Array.isArray(community.members) ? community.members : [];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="glass-panel w-full max-w-lg rounded-2xl border border-slate-700 shadow-2xl p-6 relative max-h-[85vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-full transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-4 mb-4">
          <img
            src={community.bannerImage || 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=200&q=80'}
            alt={community.name}
            className="w-16 h-16 rounded-2xl object-cover border border-slate-700 shadow-md"
          />
          <div>
            <span className="px-2.5 py-0.5 text-[10px] font-semibold bg-indigo-600/30 text-indigo-300 rounded-full border border-indigo-500/30">
              {community.category || 'General'}
            </span>
            <h2 className="text-xl font-bold text-white mt-1">{community.name}</h2>
          </div>
        </div>

        {/* Description */}
        <div className="space-y-4 text-xs text-slate-300">
          <div>
            <h4 className="font-bold text-white text-sm mb-1">About the Community</h4>
            <p className="leading-relaxed text-slate-400">{community.description}</p>
          </div>

          {/* Social Media Links */}
          {community.socialLinks && Object.values(community.socialLinks).some(Boolean) && (
            <div className="pt-2 border-t border-slate-800">
              <h4 className="font-bold text-white text-sm mb-2">Connect with Community</h4>
              <div className="flex flex-wrap gap-2">
                {community.socialLinks.instagram && (
                  <a
                    href={community.socialLinks.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-pink-500/10 text-pink-300 hover:bg-pink-500/20 text-xs rounded-xl border border-pink-500/30 transition-colors"
                  >
                    <Instagram className="w-3.5 h-3.5" /> Instagram
                  </a>
                )}
                {community.socialLinks.facebook && (
                  <a
                    href={community.socialLinks.facebook}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-500/10 text-blue-300 hover:bg-blue-500/20 text-xs rounded-xl border border-blue-500/30 transition-colors"
                  >
                    <Facebook className="w-3.5 h-3.5" /> Facebook
                  </a>
                )}
                {community.socialLinks.linktree && (
                  <a
                    href={community.socialLinks.linktree}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20 text-xs rounded-xl border border-emerald-500/30 transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" /> Linktree
                  </a>
                )}
              </div>
            </div>
          )}

          {/* Active Members */}
          <div className="pt-2 border-t border-slate-800">
            <h4 className="font-bold text-white text-sm mb-2 flex items-center justify-between">
              <span>Active Members</span>
              <span className="text-xs text-indigo-400 font-normal">{members.length} members</span>
            </h4>
            <div className="space-y-2 max-h-40 overflow-y-auto">
              {members.length === 0 ? (
                <p className="text-slate-500 italic">No members listed yet.</p>
              ) : (
                members.map((member, idx) => {
                  const isObj = typeof member === 'object' && member !== null;
                  const name = isObj ? member.name : `Member ${idx + 1}`;
                  const avatar = isObj ? member.avatar : null;
                  return (
                    <div key={idx} className="flex items-center gap-2.5 p-2 rounded-xl bg-slate-900/60 border border-slate-800">
                      <img
                        src={avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=60&q=80'}
                        alt={name}
                        className="w-7 h-7 rounded-full object-cover border border-slate-700"
                      />
                      <div>
                        <p className="font-semibold text-slate-200 text-xs">{name}</p>
                        <p className="text-[10px] text-slate-500">Bengaluru Enthusiast</p>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
