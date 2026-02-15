
import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { UserRole } from '../types';

interface EventDetailsProps {
  eventId: string;
  onBack: () => void;
}

const EventDetails: React.FC<EventDetailsProps> = ({ eventId, onBack }) => {
  const { events, rsvpToEvent, deleteEvent, currentUser, config } = useAppContext();
  const event = events.find(e => e.id === eventId);
  const [selectedRole, setSelectedRole] = useState<string | undefined>(undefined);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showRegForm, setShowRegForm] = useState(false);
  
  // RSVP Form State
  const [regData, setRegData] = useState({
    name: currentUser.name || '',
    email: currentUser.email || ''
  });

  const [commentText, setCommentText] = useState('');
  const [isPostingComment, setIsPostingComment] = useState(false);

  if (!event) return <div className="p-20 text-center font-bold">Event not found.</div>;

  const isAdmin = currentUser.role === UserRole.ADMIN;
  const isAlreadyRSVPed = event.rsvps.some(r => r.userEmail === currentUser.email);
  const isFull = event.rsvps.length >= event.maxParticipants;
  const isOrganizerOrAdmin = isAdmin || currentUser.id === event.organizerId;

  const handleRSVP = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!regData.name || !regData.email) {
      alert("Please provide both your name and email to register!");
      return;
    }

    setIsSubmitting(true);
    rsvpToEvent(event.id, Math.random().toString(36).substr(2, 9), regData.name, regData.email, selectedRole);

    if (config.formspreeId) {
      try {
        await fetch(`https://formspree.io/f/${config.formspreeId}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            subject: `New RSVP: ${regData.name} joined ${event.title}`,
            eventName: event.title,
            participantName: regData.name,
            participantEmail: regData.email,
            roleRequested: selectedRole ? event.skillRoles.find(r => r.id === selectedRole)?.name : 'None',
            timestamp: new Date().toLocaleString()
          })
        });
      } catch (err) {
        console.error("Notification failed", err);
      }
    }
    setIsSubmitting(false);
    setShowRegForm(false);
  };

  const handlePostComment = async () => {
    if (!commentText.trim() || !config.formspreeId) return;
    
    setIsPostingComment(true);
    try {
      await fetch(`https://formspree.io/f/${config.formspreeId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          subject: `New Comment on Event: ${event.title}`,
          eventName: event.title,
          authorName: currentUser.name,
          authorEmail: currentUser.email,
          comment: commentText
        })
      });
      alert('Your comment has been shared with the community!');
      setCommentText('');
    } catch (err) {
      alert('Failed to post comment. Please try again.');
    } finally {
      setIsPostingComment(false);
    }
  };

  const handleCancelEvent = () => {
    if (window.confirm("WARNING: Permanently delete this community event?")) {
      deleteEvent(event.id);
      onBack();
    }
  };

  return (
    <div className="py-12 bg-orange-50/20 animate-in slide-in-from-bottom-4 duration-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-8">
          <button 
            onClick={onBack}
            className="flex items-center gap-2 text-slate-500 hover:text-custom-primary font-black transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M10 19l-7-7m0 0l7-7m-7 7h18"/></svg>
            Back to listings
          </button>

          {isAdmin && (
            <button 
              onClick={handleCancelEvent}
              className="bg-white border-2 border-red-100 text-red-600 px-6 py-2 rounded-2xl font-black text-sm hover:bg-red-50 transition-all flex items-center gap-2 shadow-sm"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
              Cancel Event
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-10">
            <div className="bg-white rounded-[2.5rem] overflow-hidden shadow-sm border border-orange-100">
              <img src={event.imageUrl} alt={event.title} className="w-full h-[450px] object-cover" />
              <div className="p-10">
                <div className="flex items-center gap-3 mb-6">
                  <span className="px-4 py-1.5 bg-orange-50 text-custom-primary text-xs font-black rounded-full uppercase tracking-widest border border-orange-100">
                    {event.category}
                  </span>
                  <span className={`px-4 py-1.5 text-xs font-black rounded-full uppercase tracking-widest border ${event.status === 'upcoming' ? 'bg-teal-50 text-teal-700 border-teal-100' : 'bg-slate-100 text-slate-500 border-slate-200'}`}>
                    {event.status}
                  </span>
                </div>
                <h1 className="text-5xl font-extrabold text-slate-900 mb-6 leading-tight tracking-tighter">{event.title}</h1>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-black mb-10 border-y border-orange-50 py-8">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-orange-50 flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5 text-custom-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
                    </div>
                    <span className="font-black text-sm">{new Date(event.date).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-orange-50 flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5 text-custom-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                    </div>
                    <span className="font-black text-sm">{event.time}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-orange-50 flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5 text-custom-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                    </div>
                    <span className="font-black text-sm">{event.location}</span>
                  </div>
                </div>
                <div className="prose prose-slate max-w-none">
                  <h3 className="text-2xl font-black text-slate-900 mb-4">About this event</h3>
                  <p className="text-slate-600 leading-relaxed mb-6 whitespace-pre-line text-lg font-medium">
                    {event.description}
                  </p>
                </div>
              </div>
            </div>

            {/* Discussion */}
            <div className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-slate-100">
               <h3 className="text-2xl font-black text-black mb-8">Join the Discussion</h3>
               <div className="flex gap-4">
                 <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center font-black text-slate-900 flex-shrink-0 text-xl shadow-inner">
                   {currentUser.name.charAt(0)}
                 </div>
                 <div className="flex-grow">
                   <textarea 
                     value={commentText}
                     onChange={e => setCommentText(e.target.value)}
                     placeholder="Ask a question or share a thought..."
                     className="w-full bg-white border-2 border-slate-100 text-black placeholder-slate-500 rounded-3xl p-5 text-sm font-black focus:ring-2 focus:ring-custom-primary focus:border-transparent outline-none transition-all h-32"
                   ></textarea>
                   <button 
                     onClick={handlePostComment}
                     disabled={isPostingComment || !commentText.trim()}
                     className="mt-4 bg-slate-950 text-white px-10 py-3.5 rounded-2xl text-sm font-black hover:bg-black transition-all shadow-lg disabled:opacity-50"
                   >
                     {isPostingComment ? 'Posting...' : 'Post Comment'}
                   </button>
                 </div>
               </div>
            </div>
          </div>

          {/* Sidebar (RSVP) */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 bg-white p-10 rounded-[2.5rem] shadow-2xl border border-orange-50">
              <div className="mb-8">
                <span className="text-black font-black text-xs uppercase tracking-widest">Event Registry Status</span>
                <div className="mt-4 w-full bg-slate-100 h-3 rounded-full overflow-hidden border border-slate-200">
                  <div className="bg-custom-primary h-full transition-all duration-1000" style={{ width: `${(event.rsvps.length / event.maxParticipants) * 100}%` }}></div>
                </div>
                <div className="mt-3 flex justify-between text-[10px] font-black text-black">
                   <span>{event.rsvps.length} NEIGHBORS JOINED</span>
                   <span>{event.maxParticipants} CAP</span>
                </div>
              </div>

              {isAlreadyRSVPed && !showRegForm ? (
                <div className="bg-emerald-50 border-2 border-emerald-100 rounded-[2rem] p-8 text-center">
                  <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm border border-emerald-200">
                    <svg className="w-8 h-8 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"/></svg>
                  </div>
                  <h4 className="font-black text-black text-xl mb-2">You're going!</h4>
                  <p className="text-slate-600 text-sm font-bold mb-6">See you at {event.location}.</p>
                  <button onClick={() => setShowRegForm(true)} className="text-emerald-800 text-xs font-black uppercase tracking-widest hover:underline">Register Another Neighbor</button>
                </div>
              ) : isFull ? (
                <div className="bg-slate-50 border-2 border-slate-100 rounded-[2rem] p-8 text-center">
                  <h4 className="font-black text-slate-800 text-xl mb-4">Event is Full</h4>
                  <p className="text-slate-500 text-sm font-bold leading-relaxed">Join the waitlist to be notified if a neighbor cancels.</p>
                  <button className="mt-6 w-full bg-slate-950 text-white py-4 rounded-2xl font-black text-sm hover:bg-black transition-all shadow-lg">Join Waitlist</button>
                </div>
              ) : showRegForm ? (
                <form onSubmit={handleRSVP} className="space-y-6 animate-in slide-in-from-top-2 duration-300">
                  <h4 className="font-black text-black text-2xl tracking-tighter mb-4">Confirm Your Details</h4>
                  <div>
                    <label className="block text-[11px] font-black uppercase text-black mb-2 ml-1 tracking-widest">Participant Name</label>
                    <input 
                      required
                      type="text"
                      placeholder="Enter Full Name"
                      value={regData.name}
                      onChange={(e) => setRegData(prev => ({ ...prev, name: e.target.value }))}
                      className="w-full bg-slate-50 border-2 border-slate-200 text-black font-black rounded-2xl p-4 text-sm focus:ring-2 focus:ring-custom-primary outline-none transition-all placeholder-slate-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-black uppercase text-black mb-2 ml-1 tracking-widest">Email Address</label>
                    <input 
                      required
                      type="email"
                      placeholder="Enter Email"
                      value={regData.email}
                      onChange={(e) => setRegData(prev => ({ ...prev, email: e.target.value }))}
                      className="w-full bg-slate-50 border-2 border-slate-200 text-black font-black rounded-2xl p-4 text-sm focus:ring-2 focus:ring-custom-primary outline-none transition-all placeholder-slate-500"
                    />
                  </div>
                  <div className="flex flex-col gap-3 pt-4">
                    <button type="submit" disabled={isSubmitting} className="w-full bg-custom-primary text-white py-5 rounded-[1.5rem] font-black text-lg hover:scale-[1.02] transition-all shadow-xl disabled:opacity-50 uppercase tracking-widest">COMPLETE RSVP</button>
                    <button type="button" onClick={() => setShowRegForm(false)} className="w-full py-3 rounded-xl text-xs font-black text-slate-500 hover:bg-slate-50 transition-colors uppercase tracking-widest">Cancel</button>
                  </div>
                </form>
              ) : (
                <div className="space-y-6">
                  <h4 className="font-black text-black text-2xl tracking-tighter mb-4">Secure your spot</h4>
                  <p className="text-sm font-bold text-slate-600 leading-relaxed mb-8">Join your neighbors for this local gathering. Spots are limited!</p>
                  <button onClick={() => setShowRegForm(true)} className="w-full bg-custom-primary text-white py-6 rounded-[2rem] font-black text-xl hover:scale-[1.05] transition-all shadow-2xl">Confirm RSVP</button>
                  <p className="text-center text-slate-400 text-[10px] uppercase font-black tracking-[0.2em]">Free Neighbor Gathering</p>
                </div>
              )}

              <div className="mt-10 pt-10 border-t border-slate-100">
                <h4 className="font-black text-black mb-6 text-lg">Neighbor Registry</h4>
                <div className="flex flex-col gap-5">
                  {event.rsvps.slice(0, 5).map(r => (
                    <div key={r.userId} className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-slate-950 text-white flex items-center justify-center font-black text-sm flex-shrink-0 shadow-lg">{r.userName.charAt(0)}</div>
                      <div className="overflow-hidden">
                        <p className="text-sm font-black text-black leading-none mb-1">{r.userName}</p>
                        {isOrganizerOrAdmin && <p className="text-[10px] text-slate-500 font-bold truncate">{r.userEmail}</p>}
                      </div>
                    </div>
                  ))}
                  {event.rsvps.length > 5 && <p className="text-xs text-black font-black uppercase tracking-tighter ml-1">+ {event.rsvps.length - 5} more neighbors</p>}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventDetails;
