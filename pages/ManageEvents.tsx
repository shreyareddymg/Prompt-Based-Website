
import React from 'react';
import { useAppContext } from '../context/AppContext';
import EventCard from '../components/EventCard';
import { UserRole } from '../types';

interface ManageEventsProps {
  onEventClick: (id: string) => void;
}

const ManageEvents: React.FC<ManageEventsProps> = ({ onEventClick }) => {
  const { events, currentUser, deleteEvent } = useAppContext();
  
  const isAdmin = currentUser.role === UserRole.ADMIN;
  
  // Admins see everything; others see only their own
  const hostedEvents = isAdmin 
    ? events 
    : events.filter(e => e.organizerId === currentUser.id);

  const myRSVPs = events.filter(e => e.rsvps.some(r => r.userId === currentUser.id));

  const handleCancel = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    if (window.confirm("Are you sure you want to cancel this event? This will notify participants (if integration is set up).")) {
      deleteEvent(id);
    }
  };

  return (
    <div className="py-12 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h1 className="text-4xl font-extrabold text-slate-900 mb-2">
              {isAdmin ? 'Global Event Management' : 'My Dashboard'}
            </h1>
            <p className="text-slate-500">
              {isAdmin ? 'Overview of all neighborhood happenings' : 'Manage your hosted events and RSVPs'}
            </p>
          </div>
          {isAdmin && (
            <div className="bg-orange-100 text-orange-700 px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest border border-orange-200">
              Super Admin Mode
            </div>
          )}
        </div>

        <div className="space-y-16">
          <section>
            <h2 className="text-2xl font-bold text-slate-800 mb-8 flex items-center gap-3">
              <div className="w-2 h-8 bg-custom-primary rounded-full"></div>
              {isAdmin ? 'All Community Events' : "Events I'm Hosting"}
            </h2>
            {hostedEvents.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {hostedEvents.map(event => (
                  <div key={event.id} className="relative group">
                    <EventCard event={event} onClick={() => onEventClick(event.id)} />
                    <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity flex gap-2">
                      <button 
                        onClick={(e) => handleCancel(e, event.id)}
                        className="bg-red-600 text-white p-2 rounded-full shadow-lg hover:bg-red-700 transition-colors"
                        title="Cancel Event"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-white border border-dashed border-slate-300 rounded-[2.5rem] p-16 text-center text-slate-500">
                <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-10 h-10 text-slate-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>
                </div>
                <p className="text-xl font-medium mb-2">No events found.</p>
                <p className="text-sm">Start by creating a new neighborhood gathering!</p>
              </div>
            )}
          </section>

          {!isAdmin && (
            <section>
              <h2 className="text-2xl font-bold text-slate-800 mb-8 flex items-center gap-3">
                <div className="w-2 h-8 bg-teal-500 rounded-full"></div>
                Events I'm Attending
              </h2>
              {myRSVPs.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {myRSVPs.map(event => (
                    <EventCard key={event.id} event={event} onClick={() => onEventClick(event.id)} />
                  ))}
                </div>
              ) : (
                <div className="bg-white border border-dashed border-slate-300 rounded-[2.5rem] p-16 text-center text-slate-500">
                  <p>You haven't signed up for any events yet.</p>
                </div>
              )}
            </section>
          )}
        </div>
      </div>
    </div>
  );
};

export default ManageEvents;
