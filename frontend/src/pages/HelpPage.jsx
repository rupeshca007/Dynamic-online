import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { HelpCircle, ChevronDown, ChevronUp, MessageCircle } from 'lucide-react';

export default function HelpPage() {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      q: 'How do I create and manage a community on Bangalore Explore?',
      a: 'After logging in or creating a free account, head over to the Communities page and click "+ Create New Community". You can add banner images (uploaded to S3/local storage), description, category, and social media links. As creator, you can delete or update your community anytime.',
    },
    {
      q: 'Are there any fees or subscriptions to join meetups or clubs?',
      a: 'No, Bangalore Explore is completely free for all community members to join reading clubs, photography groups, tech meetups, and heritage events.',
    },
    {
      q: 'How does Role-Based Authorization (RBAC) work on the platform?',
      a: 'The platform features three tiers of roles: "user" (can join communities, publish blogs, like & comment), "moderator" (can curate and review discussions), and "admin" (can manage any community, delete spam, and organize featured city expeditions).',
    },
    {
      q: 'Can I publish my own articles and stories about Bengaluru?',
      a: 'Yes! Navigate to the Blogs tab and click "Publish New Blog". You can write guides, upload cover media, tag local neighborhoods, and engage with comments from readers.',
    },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-600/10 border border-indigo-500/30 text-indigo-400 text-xs font-semibold">
          <HelpCircle className="w-3.5 h-3.5" />
          <span>Support & Knowledge Base</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white">Frequently Asked Questions</h1>
        <p className="text-xs sm:text-sm text-slate-400 max-w-xl mx-auto">
          Everything you need to know about navigating, creating, and participating in Bangalore Explore.
        </p>
      </div>

      <div className="space-y-4">
        {faqs.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={idx}
              className="glass-card rounded-2xl border border-slate-800 overflow-hidden transition-all"
            >
              <button
                onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                className="w-full p-5 text-left flex items-center justify-between gap-4"
              >
                <span className="text-sm font-bold text-white">{faq.q}</span>
                {isOpen ? (
                  <ChevronUp className="w-4 h-4 text-indigo-400 shrink-0" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                )}
              </button>
              {isOpen && (
                <div className="px-5 pb-5 text-xs text-slate-300 leading-relaxed border-t border-slate-800/80 pt-3 animate-in fade-in">
                  {faq.a}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="glass-panel p-8 rounded-3xl border border-slate-800 text-center space-y-3">
        <MessageCircle className="w-8 h-8 text-pink-400 mx-auto" />
        <h3 className="text-base font-bold text-white">Still have questions?</h3>
        <p className="text-xs text-slate-400 max-w-md mx-auto">
          Our local Bengaluru community ambassadors are always happy to help you get started.
        </p>
        <Link
          to="/contact"
          className="inline-block px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition-colors mt-2"
        >
          Reach Out via Contact
        </Link>
      </div>
    </div>
  );
}
