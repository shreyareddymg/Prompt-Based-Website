
import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';

const Community: React.FC = () => {
  const { posts, addPost, currentUser } = useAppContext();
  const [newPostContent, setNewPostContent] = useState('');

  const handlePostSubmit = () => {
    if (!newPostContent.trim()) return;
    addPost(newPostContent);
    setNewPostContent('');
  };

  return (
    <div className="py-12 bg-orange-50/20 min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-extrabold text-slate-900 mb-4">Community Feed</h1>
          <p className="text-lg text-slate-600">Share updates, ask questions, and stay connected with your neighbors.</p>
        </div>

        {/* Create Post */}
        <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-orange-100 mb-10">
          <div className="flex gap-4">
            <div className="w-12 h-12 rounded-full bg-custom-primary text-white flex items-center justify-center font-bold text-xl flex-shrink-0">
              {currentUser.name.charAt(0)}
            </div>
            <div className="flex-grow">
              <textarea
                placeholder="What's happening in your neighborhood?"
                className="w-full bg-white border border-slate-200 rounded-3xl p-5 text-slate-900 placeholder-slate-400 focus:ring-2 focus:ring-custom-primary focus:border-transparent outline-none transition-all h-32"
                value={newPostContent}
                onChange={(e) => setNewPostContent(e.target.value)}
              />
              <div className="mt-4 flex justify-between items-center">
                <div className="flex gap-2">
                  <button className="p-2.5 text-slate-400 hover:text-custom-primary hover:bg-orange-50 rounded-xl transition-colors">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
                  </button>
                  <button className="p-2.5 text-slate-400 hover:text-custom-primary hover:bg-orange-50 rounded-xl transition-colors">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                  </button>
                </div>
                <button
                  onClick={handlePostSubmit}
                  disabled={!newPostContent.trim()}
                  className="bg-custom-primary text-white px-10 py-3 rounded-full font-bold hover-bg-custom-primary transition-all shadow-lg shadow-orange-100 disabled:opacity-50"
                >
                  Post
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Feed */}
        <div className="space-y-8">
          {posts.map(post => (
            <div key={post.id} className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 animate-in fade-in duration-500">
              <div className="flex justify-between items-start mb-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-orange-50 flex items-center justify-center font-bold text-custom-primary text-xl border border-orange-100">
                    {post.authorName.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-lg">{post.authorName}</h4>
                    <span className="text-sm text-slate-400">{post.date}</span>
                  </div>
                </div>
                <button className="text-slate-300 hover:text-slate-500 transition-colors">
                   <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 12h.01M12 12h.01M19 12h.01M6 12a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0z"/></svg>
                </button>
              </div>
              
              <p className="text-slate-700 leading-relaxed mb-8 text-lg">
                {post.content}
              </p>

              <div className="flex items-center gap-8 pt-6 border-t border-slate-50">
                <button className="flex items-center gap-2 text-slate-400 hover:text-custom-primary text-sm font-bold transition-colors">
                   <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg>
                   {post.likes} Likes
                </button>
                <button className="flex items-center gap-2 text-slate-400 hover:text-teal-600 text-sm font-bold transition-colors">
                   <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/></svg>
                   {post.comments.length} Comments
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Community;
