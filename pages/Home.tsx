
import React from 'react';
import { useAppContext } from '../context/AppContext';
import EventCard from '../components/EventCard';
import { EVENT_CATEGORIES } from '../constants';

interface HomeProps {
  onEventClick: (id: string) => void;
  setActivePage: (page: string) => void;
}

const Home: React.FC<HomeProps> = ({ onEventClick, setActivePage }) => {
  const { config, events, testimonials, faqs } = useAppContext();
  const featuredEvents = events.filter(e => e.status === 'upcoming').slice(0, 3);

  return (
    <div className="animate-in fade-in duration-700">
      {/* Hero Section */}
      {config.isHeroEnabled && (
        <section 
          className="relative overflow-hidden py-24 lg:py-32 bg-cover bg-center"
          style={{ 
            backgroundImage: 'url("https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&q=80&w=1600")',
          }}
        >
          {/* Darker Overlay for better contrast and text readability */}
          <div className="absolute inset-0 bg-slate-900/65 backdrop-blur-[1px]"></div>
          
          <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[600px] h-[600px] bg-custom-primary/20 rounded-full blur-[120px]"></div>
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center lg:text-left lg:flex lg:items-center lg:justify-between gap-12">
              <div className="lg:w-1/2">
                <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight mb-6 leading-tight">
                  {config.heroHeadline.split('Neighborhood')[0]}
                  <span className="text-custom-primary">Neighborhood</span>
                  {config.heroHeadline.split('Neighborhood')[1]}
                </h1>
                <p className="text-xl text-slate-100 mb-10 max-w-2xl mx-auto lg:mx-0 font-medium drop-shadow-sm">
                  {config.siteTagline}. Join events, meet neighbors, and share your skills to build a more connected community.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                  <button 
                    onClick={() => setActivePage('events')}
                    className="bg-custom-primary text-white px-8 py-4 rounded-full font-bold text-lg hover-bg-custom-primary transition-all shadow-lg hover:scale-105 active:scale-95"
                  >
                    Join an Event
                  </button>
                  <button 
                    onClick={() => setActivePage('create-event')}
                    className="bg-white/10 backdrop-blur-md text-white border border-white/40 px-8 py-4 rounded-full font-bold text-lg hover:bg-white/20 transition-all active:scale-95"
                  >
                    Host One
                  </button>
                </div>
              </div>
              <div className="hidden lg:block lg:w-1/2 relative">
                <div className="bg-white/10 backdrop-blur-md rounded-3xl p-4 shadow-2xl rotate-2 border border-white/20">
                   <img src="https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&q=80&w=800" alt="Community Togetherness" className="rounded-2xl w-full h-[450px] object-cover" />
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Featured Events */}
      {config.isFeaturedEnabled && (
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-end mb-12">
              <div>
                <h2 className="text-3xl font-bold text-slate-900 mb-2">Featured Local Events</h2>
                <p className="text-slate-500">Carefully curated neighborhood activities for you.</p>
              </div>
              <button 
                onClick={() => setActivePage('events')}
                className="text-custom-primary font-bold hover:underline"
              >
                View all events &rarr;
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredEvents.map(event => (
                <EventCard 
                  key={event.id} 
                  event={event} 
                  onClick={() => onEventClick(event.id)} 
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Testimonials */}
      {config.isTestimonialsEnabled && (
        <section className="py-20 bg-slate-900 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center mb-12">What Our Community Says</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {testimonials.map(t => (
                <div key={t.id} className="bg-slate-800 p-8 rounded-2xl border border-slate-700">
                  <p className="text-lg text-slate-300 italic mb-6">"{t.content}"</p>
                  <div className="flex items-center gap-4">
                    <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full border-2 border-custom-primary" />
                    <div>
                      <p className="font-bold">{t.name}</p>
                      <p className="text-slate-500 text-sm">{t.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQ Preview */}
      {config.isFAQEnabled && (
        <section className="py-20 bg-white">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center text-slate-900 mb-12">Common Questions</h2>
            <div className="space-y-6">
              {faqs.slice(0, 3).map(faq => (
                <div key={faq.id} className="border-b border-slate-100 pb-6">
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{faq.question}</h3>
                  <p className="text-slate-600">{faq.answer}</p>
                </div>
              ))}
            </div>
            <div className="text-center mt-12">
              <button onClick={() => setActivePage('faq')} className="text-custom-primary font-bold hover:underline">See all FAQs &rarr;</button>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default Home;
