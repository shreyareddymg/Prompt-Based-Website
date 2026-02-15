
import React, { useState, useEffect } from 'react';
import { useAppContext } from '../context/AppContext';
import { UserRole } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  activePage: string;
  setActivePage: (page: string) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activePage, setActivePage }) => {
  const { config, currentUser, setCurrentUser, users } = useAppContext();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [isJoining, setIsJoining] = useState(false);

  // Security check: If role changes and user is on admin page, bounce them
  useEffect(() => {
    if (activePage === 'admin' && currentUser.role !== UserRole.ADMIN) {
      setActivePage('home');
    }
  }, [currentUser.role, activePage]);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'events', label: 'Events' },
    { id: 'community', label: 'Community' },
    { id: 'about', label: 'About' },
    { id: 'contact', label: 'Contact' },
  ];

  if (currentUser.role === UserRole.ADMIN) {
    navItems.push({ id: 'admin', label: 'Admin' });
  }

  const handleNewsletterJoin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail || !config.formspreeId) return;

    setIsJoining(true);
    try {
      await fetch(`https://formspree.io/f/${config.formspreeId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          subject: `New Newsletter Subscription`,
          email: newsletterEmail
        })
      });
      alert('Welcome to the neighborhood! You have been subscribed.');
      setNewsletterEmail('');
    } catch (err) {
      alert('Subscription failed. Please try again later.');
    } finally {
      setIsJoining(false);
    }
  };

  const handleSwitchUser = (userId: string) => {
    const user = users.find(u => u.id === userId);
    if (user) {
      setCurrentUser(user);
      setIsProfileOpen(false);
      
      // Immediate redirect if switching away from admin on admin page
      if (activePage === 'admin' && user.role !== UserRole.ADMIN) {
        setActivePage('home');
      }
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <span 
                className="text-2xl font-extrabold text-custom-primary cursor-pointer select-none"
                onClick={() => setActivePage('home')}
              >
                {config.siteName}
              </span>
              <div className="hidden md:ml-8 md:flex md:space-x-8">
                {navItems.map(item => (
                  <button
                    key={item.id}
                    onClick={() => setActivePage(item.id)}
                    className={`${
                      activePage === item.id 
                        ? 'border-custom-primary text-slate-900 font-bold' 
                        : 'border-transparent text-slate-600 hover:text-slate-900 hover:border-slate-300'
                    } inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-colors h-16`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
            
            <div className="hidden md:flex items-center">
              <button 
                onClick={() => setActivePage('create-event')}
                className="bg-custom-primary text-white px-6 py-2.5 rounded-full text-sm font-bold hover:bg-custom-hover transition-colors shadow-lg shadow-orange-100"
              >
                Create Event
              </button>
              
              <div className="relative ml-6">
                <button 
                  onClick={() => setIsProfileOpen(!isProfileOpen)}
                  className="flex items-center gap-2 group p-1 pr-3 rounded-full hover:bg-slate-100 transition-all border border-slate-100"
                >
                  <div className="w-9 h-9 rounded-full bg-custom-primary flex items-center justify-center text-white text-sm font-black shadow-inner">
                    {currentUser.name.charAt(0)}
                  </div>
                  <div className="text-left hidden lg:block">
                    <p className="text-[9px] font-black text-slate-500 uppercase tracking-tighter leading-none mb-1">Current User</p>
                    <p className="text-sm font-black text-slate-950 leading-none">{currentUser.name}</p>
                  </div>
                  <svg className={`w-4 h-4 text-slate-500 transition-transform duration-300 ${isProfileOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M19 9l-7 7-7-7"/></svg>
                </button>

                {isProfileOpen && (
                  <div className="absolute right-0 mt-3 w-64 bg-white rounded-2xl shadow-2xl border border-slate-200 py-4 z-[100] animate-in fade-in zoom-in-95 duration-200">
                    <div className="px-5 py-2 border-b border-slate-100 mb-3">
                      <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Select Account</p>
                    </div>
                    {users.map(user => (
                      <button
                        key={user.id}
                        onClick={() => handleSwitchUser(user.id)}
                        className={`w-full text-left px-5 py-3 text-sm hover:bg-slate-50 transition-colors flex items-center justify-between ${currentUser.id === user.id ? 'bg-orange-50 text-custom-primary font-black' : 'text-slate-800 font-bold'}`}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] ${currentUser.id === user.id ? 'bg-custom-primary text-white' : 'bg-slate-200 text-slate-600'}`}>
                            {user.name.charAt(0)}
                          </div>
                          <span>{user.name}</span>
                        </div>
                        {currentUser.id === user.id && <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" d="M5 13l4 4L19 7"/></svg>}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="flex md:hidden items-center">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-slate-700 hover:text-slate-900 focus:outline-none"
              >
                <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  {isMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-b border-slate-200 shadow-xl">
            <div className="px-4 pt-4 pb-6 space-y-2">
              {navItems.map(item => (
                <button
                  key={item.id}
                  onClick={() => {
                    setActivePage(item.id);
                    setIsMenuOpen(false);
                  }}
                  className={`${
                    activePage === item.id 
                      ? 'bg-orange-50 text-custom-primary font-black' 
                      : 'text-slate-900 font-bold hover:bg-slate-50'
                  } block px-4 py-3 rounded-xl text-base w-full text-left transition-all`}
                >
                  {item.label}
                </button>
              ))}
              <div className="pt-4 mt-4 border-t border-slate-100">
                <button
                  onClick={() => {
                    setActivePage('create-event');
                    setIsMenuOpen(false);
                  }}
                  className="block px-4 py-4 rounded-xl text-center text-lg font-black bg-custom-primary text-white w-full shadow-lg"
                >
                  Create Event
                </button>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-slate-950 text-white pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-16 pb-16 border-b border-slate-800">
            <div className="col-span-1 md:col-span-1">
              <h2 className="text-3xl font-black text-custom-primary mb-6">{config.siteName}</h2>
              <p className="text-slate-400 text-sm font-medium leading-relaxed">
                Empowering neighborhoods to connect, share skills, and build lasting friendships through local events.
              </p>
            </div>
            <div>
              <h3 className="text-xs font-black uppercase tracking-widest text-slate-200 mb-6">Discovery</h3>
              <ul className="space-y-4 text-slate-400 text-sm font-bold">
                <li><button onClick={() => setActivePage('home')} className="hover:text-white transition-colors">Home Landing</button></li>
                <li><button onClick={() => setActivePage('events')} className="hover:text-white transition-colors">Browse Events</button></li>
                <li><button onClick={() => setActivePage('community')} className="hover:text-white transition-colors">Community Feed</button></li>
                <li><button onClick={() => setActivePage('about')} className="hover:text-white transition-colors">Mission & Team</button></li>
              </ul>
            </div>
            <div>
              <h3 className="text-xs font-black uppercase tracking-widest text-slate-200 mb-6">Help Center</h3>
              <ul className="space-y-4 text-slate-400 text-sm font-bold">
                <li><button onClick={() => setActivePage('contact')} className="hover:text-white transition-colors">Contact Support</button></li>
                <li><button onClick={() => setActivePage('faq')} className="hover:text-white transition-colors">FAQs</button></li>
                <li><button onClick={() => setActivePage('privacy')} className="hover:text-white transition-colors">Privacy Policy</button></li>
                <li><button onClick={() => setActivePage('terms')} className="hover:text-white transition-colors">Legal Terms</button></li>
              </ul>
            </div>
            <div>
              <h3 className="text-xs font-black uppercase tracking-widest text-slate-200 mb-6">Stay Connected</h3>
              <p className="text-slate-500 text-xs font-bold mb-4">Weekly updates on local activities.</p>
              <form onSubmit={handleNewsletterJoin} className="flex gap-2">
                <input 
                  type="email" 
                  required
                  value={newsletterEmail}
                  onChange={e => setNewsletterEmail(e.target.value)}
                  placeholder="Your email" 
                  className="bg-slate-900 border border-slate-800 text-white text-sm rounded-xl px-4 py-3 w-full focus:ring-2 focus:ring-custom-primary outline-none"
                />
                <button 
                  disabled={isJoining}
                  className="bg-custom-primary px-6 py-3 rounded-xl text-sm font-black hover:scale-105 transition-all active:scale-95 disabled:opacity-50"
                >
                  {isJoining ? '...' : 'Go'}
                </button>
              </form>
            </div>
          </div>
          <div className="mt-10 flex flex-col md:flex-row justify-between items-center gap-6 text-slate-500 text-[11px] font-black uppercase tracking-widest">
            <p>&copy; {new Date().getFullYear()} {config.siteName}. Designed for Neighbors.</p>
            <div className="flex gap-8">
              {config.socialLinks.facebook && <a href={config.socialLinks.facebook} className="hover:text-white transition-colors">Facebook</a>}
              {config.socialLinks.twitter && <a href={config.socialLinks.twitter} className="hover:text-white transition-colors">Twitter</a>}
              {config.socialLinks.instagram && <a href={config.socialLinks.instagram} className="hover:text-white transition-colors">Instagram</a>}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
