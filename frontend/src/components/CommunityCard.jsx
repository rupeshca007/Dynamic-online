import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import {
  Users,
  CheckCircle2,
  UserPlus,
  Trash2,
  Instagram,
  Facebook,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  Share2,
  Sparkles,
} from 'lucide-react';

export default function CommunityCard({
  community,
  onJoin,
  onLeave,
  onDelete,
  onOpenDetails,
}) {
  const { user, isAuthenticated, isAdmin } = useAuth();
  const [showSocials, setShowSocials] = useState(false);
  const [isActionLoading, setIsActionLoading] = useState(false);

  const membersArray = Array.isArray(community.members) ? community.members : [];
  const isJoined = isAuthenticated && user && (
    membersArray.some((m) => (typeof m === 'object' ? m._id === user._id || m.id === user.id : m === user.id || m === user._id)) ||
    (user.joinedCommunities && user.joinedCommunities.some((c) => (typeof c === 'object' ? c._id === community._id : c === community._id)))
  );

  const isCreatorOrAdmin = isAuthenticated && user && (
    isAdmin ||
    (community.creator && (community.creator._id === user._id || community.creator === user.id || community.creator === user._id))
  );

  const handleToggleJoin = async () => {
    if (!isAuthenticated) {
      alert('Please login or create an account to join this community!');
      return;
    }
    setIsActionLoading(true);
    if (isJoined) {
      await onLeave(community._id);
    } else {
      await onJoin(community._id);
    }
    setIsActionLoading(false);
  };

  const handleDelete = async () => {
    if (confirm(`Are you sure you want to delete "${community.name}"? This cannot be undone.`)) {
      await onDelete(community._id);
    }
  };

  return (
    <div className="glass-card rounded-2xl overflow-hidden border border-slate-800 flex flex-col group transition-all duration-300">
      {/* Banner / Header Image */}
      <div className="relative h-44 w-full overflow-hidden bg-slate-800">
        <img
          src={community.bannerImage || 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80'}
          alt={community.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
        
        {/* Category Badge */}
        <span className="absolute top-3 left-3 px-2.5 py-1 text-[11px] font-semibold bg-indigo-600/80 backdrop-blur-md text-white rounded-full border border-indigo-400/30">
          {community.category || 'General'}
        </span>

        {/* Member Count Badge */}
        <div className="absolute bottom-3 left-3 flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium bg-slate-900/80 backdrop-blur-md text-slate-200 rounded-full border border-slate-700">
          <Users className="w-3.5 h-3.5 text-indigo-400" />
          <span>{membersArray.length} {membersArray.length === 1 ? 'member' : 'members'}</span>
        </div>

        {/* Admin/Owner Delete Button */}
        {isCreatorOrAdmin && (
          <button
            onClick={handleDelete}
            title="Delete Community (Admin/Creator only)"
            className="absolute top-3 right-3 p-2 bg-red-600/80 hover:bg-red-600 text-white rounded-full backdrop-blur-md transition-colors shadow-md"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Body */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <h3 className="text-lg font-bold text-white group-hover:text-indigo-400 transition-colors line-clamp-1">
            {community.name}
          </h3>
          <p className="text-xs text-slate-400 mt-1.5 line-clamp-3 leading-relaxed">
            {community.description}
          </p>
        </div>

        {/* Social Links Accordion */}
        {community.socialLinks && Object.values(community.socialLinks).some(Boolean) && (
          <div className="pt-2 border-t border-slate-800/80">
            <button
              onClick={() => setShowSocials(!showSocials)}
              className="flex items-center justify-between w-full text-[11px] font-semibold text-slate-400 hover:text-indigo-400 transition-colors"
            >
              <span>Community Links</span>
              {showSocials ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>

            {showSocials && (
              <div className="flex flex-wrap gap-2 mt-2 pt-2 animate-in fade-in duration-200">
                {community.socialLinks.instagram && (
                  <a
                    href={community.socialLinks.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1 px-2 py-1 bg-pink-500/10 text-pink-400 hover:bg-pink-500/20 text-[10px] rounded border border-pink-500/20"
                  >
                    <Instagram className="w-3 h-3" /> Instagram
                  </a>
                )}
                {community.socialLinks.facebook && (
                  <a
                    href={community.socialLinks.facebook}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1 px-2 py-1 bg-blue-500/10 text-blue-400 hover:bg-blue-500/20 text-[10px] rounded border border-blue-500/20"
                  >
                    <Facebook className="w-3 h-3" /> Facebook
                  </a>
                )}
                {community.socialLinks.linktree && (
                  <a
                    href={community.socialLinks.linktree}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1 px-2 py-1 bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 text-[10px] rounded border border-emerald-500/20"
                  >
                    <ExternalLink className="w-3 h-3" /> Linktree
                  </a>
                )}
              </div>
            )}
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex items-center gap-2 pt-2">
          <button
            onClick={() => onOpenDetails(community)}
            className="flex-1 py-2 px-3 text-xs font-medium text-slate-300 bg-slate-800/80 hover:bg-slate-700 hover:text-white rounded-xl border border-slate-700 transition-colors text-center"
          >
            Details
          </button>

          <button
            onClick={handleToggleJoin}
            disabled={isActionLoading}
            className={`flex-1 py-2 px-3 text-xs font-semibold rounded-xl flex items-center justify-center gap-1.5 transition-all shadow-md ${
              isJoined
                ? 'bg-emerald-600/20 text-emerald-300 border border-emerald-500/40 hover:bg-red-500/20 hover:text-red-300 hover:border-red-500/40'
                : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-600/20 hover:shadow-indigo-600/30'
            }`}
          >
            {isJoined ? (
              <>
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Joined</span>
              </>
            ) : (
              <>
                <UserPlus className="w-3.5 h-3.5" />
                <span>Join</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
