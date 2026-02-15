
import React, { useState } from 'react';
import { AppProvider, useAppContext } from './context/AppContext';
import Layout from './components/Layout';
import Home from './pages/Home';
import Events from './pages/Events';
import Community from './pages/Community';
import CreateEvent from './pages/CreateEvent';
import EventDetails from './pages/EventDetails';
import AdminDashboard from './pages/AdminDashboard';
import ManageEvents from './pages/ManageEvents';
import FAQ from './pages/FAQ';
import PrivacyTerms from './pages/PrivacyTerms';

const AppContent: React.FC = () => {
  const { config } = useAppContext();
  const [activePage, setActivePage] = useState('home');
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null);
  
  // Contact form state
  const [contactForm, setContactForm] = useState({ name: '', message: '' });
  const [isSending, setIsSending] = useState(false);

  const handleEventClick = (id: string) => {
    setSelectedEventId(id);
    setActivePage('event-details');
  };

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!config.formspreeId) return;
    
    setIsSending(true);
    try {
      await fetch(`https://formspree.io/f/${config.formspreeId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          subject: `New Community Contact Inquiry from ${contactForm.name}`,
          ...contactForm
        })
      });
      alert('Thank you! Your message has been sent to the community team.');
      setContactForm({ name: '', message: '' });
    } catch (err) {
      alert('Oops! There was an issue sending your message. Please try again.');
    } finally {
      setIsSending(false);
    }
  };

  const renderPage = () => {
    switch (activePage) {
      case 'home':
        return <Home onEventClick={handleEventClick} setActivePage={setActivePage} />;
      case 'events':
        return <Events onEventClick={handleEventClick} />;
      case 'manage-my-events':
        return <ManageEvents onEventClick={handleEventClick} />;
      case 'community':
        return <Community />;
      case 'create-event':
        return <CreateEvent onSuccess={() => setActivePage('events')} />;
      case 'event-details':
        return selectedEventId ? (
          <EventDetails eventId={selectedEventId} onBack={() => setActivePage('events')} />
        ) : (
          <Events onEventClick={handleEventClick} />
        );
      case 'admin':
        return <AdminDashboard />;
      case 'faq':
        return <FAQ />;
      case 'privacy':
        return <PrivacyTerms type="privacy" />;
      case 'terms':
        return <PrivacyTerms type="terms" />;
      case 'about':
        return (
          <div className="py-20 bg-slate-50 min-h-screen">
            <div className="max-w-2xl mx-auto px-4 text-center">
              <h1 className="text-4xl font-extrabold mb-6 text-slate-900">About Uttsava</h1>
              <p className="text-slate-600 text-lg leading-relaxed mb-8">
                Uttsava is a platform dedicated to fostering meaningful connections within local communities. 
                We believe that every neighbor has something to contribute, and every street has stories to share.
              </p>
              <img src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=800" className="rounded-3xl shadow-xl" alt="About" />
            </div>
          </div>
        );
      case 'contact':
        return (
          <div className="py-20 bg-slate-50 min-h-screen">
            <div className="max-w-2xl mx-auto px-4 text-center">
              <h1 className="text-4xl font-extrabold mb-6 text-slate-900">Get in Touch</h1>
              <p className="text-slate-500 mb-12">We are here to help your community grow.</p>
              <form onSubmit={handleContactSubmit} className="bg-white p-10 rounded-3xl shadow-sm border border-slate-100 text-left">
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Full Name</label>
                    <input 
                      required
                      value={contactForm.name}
                      onChange={e => setContactForm(prev => ({ ...prev, name: e.target.value }))}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-slate-900 focus:ring-2 focus:ring-custom-primary outline-none" 
                      placeholder="Jane Doe" 
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Message</label>
                    <textarea 
                      required
                      value={contactForm.message}
                      onChange={e => setContactForm(prev => ({ ...prev, message: e.target.value }))}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 h-32 text-slate-900 focus:ring-2 focus:ring-custom-primary outline-none" 
                      placeholder="Tell us what you need..." 
                    />
                  </div>
                  <button 
                    disabled={isSending}
                    className="w-full bg-custom-primary text-white py-4 rounded-xl font-bold shadow-lg shadow-orange-100 hover:opacity-90 transition-opacity disabled:opacity-50"
                  >
                    {isSending ? 'Sending...' : 'Send Message'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        );
      default:
        return <Home onEventClick={handleEventClick} setActivePage={setActivePage} />;
    }
  };

  return (
    <Layout activePage={activePage} setActivePage={setActivePage}>
      {renderPage()}
    </Layout>
  );
};

const App: React.FC = () => {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
};

export default App;
