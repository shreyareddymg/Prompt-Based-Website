
import React from 'react';
import { Event } from '../types';

interface EventCardProps {
  event: Event;
  onClick: () => void;
}

const EventCard: React.FC<EventCardProps> = ({ event, onClick }) => {
  const isFull = event.rsvps.length >= event.maxParticipants;
  const spotsLeft = event.maxParticipants - event.rsvps.length;

  return (
    <div 
      className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 flex flex-col cursor-pointer"
      onClick={onClick}
    >
      <div className="relative h-48 overflow-hidden">
        <img 
          src={event.imageUrl} 
          alt={event.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-custom-primary text-xs font-bold rounded-full uppercase tracking-wider shadow-sm">
            {event.category}
          </span>
        </div>
        {isFull && (
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <span className="text-white font-bold text-lg uppercase tracking-widest px-4 py-2 border-2 border-white">Full</span>
          </div>
        )}
      </div>
      
      <div className="p-6 flex-grow flex flex-col">
        <div className="flex items-center gap-2 mb-3">
          <div className="bg-rose-50 text-custom-primary px-3 py-1 rounded text-center">
            <span className="block text-lg font-bold leading-none">{event.date.split('-')[2]}</span>
            <span className="block text-[10px] font-bold uppercase">{new Date(event.date).toLocaleString('default', { month: 'short' })}</span>
          </div>
          <div>
            <h3 className="font-bold text-slate-900 group-hover:text-custom-primary transition-colors line-clamp-1">{event.title}</h3>
            <p className="text-slate-500 text-xs flex items-center gap-1">
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
              {event.location}
            </p>
          </div>
        </div>

        <p className="text-slate-600 text-sm line-clamp-2 mb-4">
          {event.description}
        </p>

        <div className="mt-auto pt-4 border-t border-slate-50 flex items-center justify-between text-xs font-medium text-slate-500">
          <div className="flex items-center gap-1">
            <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"/></svg>
            <span>{event.rsvps.length} / {event.maxParticipants} attending</span>
          </div>
          <span className={`${isFull ? 'text-slate-400' : 'text-emerald-500'}`}>
            {isFull ? 'Sold Out' : `${spotsLeft} spots left`}
          </span>
        </div>
      </div>
    </div>
  );
};

export default EventCard;
