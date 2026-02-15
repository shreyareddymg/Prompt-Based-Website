
import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { UserRole, FAQ, Testimonial, User, Event } from '../types';

const AdminDashboard: React.FC = () => {
  const { 
    config, setConfig, 
    events, deleteEvent, 
    users, setUsers,
    faqs, setFaqs, 
    testimonials, setTestimonials 
  } = useAppContext();
  
  const [activeTab, setActiveTab] = useState<'events' | 'users' | 'general' | 'content' | 'theme' | 'seo'>('events');
  const [saveStatus, setSaveStatus] = useState<string | null>(null);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  
  // Modals state
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [viewingAttendeesEvent, setViewingAttendeesEvent] = useState<Event | null>(null);
  const [eventToDelete, setEventToDelete] = useState<string | null>(null);

  const showStatus = (msg: string) => {
    setSaveStatus(msg);
    setTimeout(() => setSaveStatus(null), 3000);
  };

  const handleConfigChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const val = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value;
    
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      setConfig(prev => ({
        ...prev,
        [parent]: { ...((prev as any)[parent]), [child]: val }
      }));
    } else {
      setConfig(prev => ({ ...prev, [name]: val }));
    }
    showStatus("Configuration Updated");
  };

  const handleRoleChange = (userId: string, newRole: UserRole) => {
    setUsers(prev => prev.map(u => u.id === userId ? { ...u, role: newRole } : u));
    showStatus(`Neighbor Role updated to ${newRole}`);
  };

  const saveProfileEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingUser) return;
    setUsers(prev => prev.map(u => u.id === editingUser.id ? editingUser : u));
    setEditingUser(null);
    showStatus("Neighbor Registry Updated");
  };

  const confirmDeleteEvent = () => {
    if (eventToDelete) {
      deleteEvent(eventToDelete);
      setEventToDelete(null);
      showStatus("Event Permanently Cancelled");
    }
  };

  // CMS Helpers
  const addFAQ = () => {
    const newFaq: FAQ = { id: Date.now().toString(), question: 'New Question?', answer: 'New Answer' };
    setFaqs(prev => [...prev, newFaq]);
    showStatus("FAQ Item Added");
  };
  
  const updateFAQ = (id: string, field: keyof FAQ, value: string) => {
    setFaqs(prev => prev.map(f => f.id === id ? { ...f, [field]: value } : f));
  };

  const deleteFAQ = (id: string) => {
    setFaqs(prev => prev.filter(f => f.id !== id));
    showStatus("FAQ Item Removed");
  };

  const addTestimonial = () => {
    const newT: Testimonial = { 
      id: Date.now().toString(), 
      name: 'New Neighbor', 
      role: 'Resident', 
      content: 'I love this community hub!', 
      avatar: `https://i.pravatar.cc/150?u=${Date.now()}` 
    };
    setTestimonials(prev => [...prev, newT]);
    showStatus("Neighbor Story Added");
  };

  const updateTestimonial = (id: string, field: keyof Testimonial, value: string) => {
    setTestimonials(prev => prev.map(t => t.id === id ? { ...t, [field]: value } : t));
  };

  const deleteTestimonial = (id: string) => {
    setTestimonials(prev => prev.filter(t => t.id !== id));
    showStatus("Story Removed");
  };

  const inputClasses = "w-full bg-slate-50 border-2 border-slate-200 text-black font-black placeholder-slate-400 rounded-2xl p-4 focus:ring-2 focus:ring-custom-primary outline-none transition-all text-sm";
  const labelClasses = "block text-xs font-black uppercase text-black mb-2 ml-1 tracking-widest";
  const sectionTitleClasses = "text-4xl font-black text-black tracking-tighter";

  const navItems = [
    { id: 'events', label: 'All Events', icon: 'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z' },
    { id: 'users', label: 'Manage Neighbors', icon: 'M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z' },
    { id: 'general', label: 'Site Settings', icon: 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543.94 3.31-.826 2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z' },
    { id: 'content', label: 'CMS (FAQ & Stories)', icon: 'M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10l4 4v10a2 2 0 01-2 2zM14 4.5V9a.5.5 0 00.5.5h4.5M8 12h8M8 15h5' },
    { id: 'theme', label: 'Style & Branding', icon: 'M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01' },
    { id: 'seo', label: 'SEO Config', icon: 'M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z' }
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col lg:flex-row font-['Plus_Jakarta_Sans'] text-black">
      {/* Mobile Header */}
      <div className="lg:hidden bg-slate-950 text-white p-6 flex justify-between items-center sticky top-0 z-[60] shadow-2xl">
        <h1 className="text-xl font-black text-custom-primary tracking-tighter uppercase">UTTSAVA ADMIN</h1>
        <button onClick={() => setIsMobileSidebarOpen(!isMobileSidebarOpen)} className="bg-custom-primary p-3 rounded-2xl">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3.5" d="M4 6h16M4 12h16m-7 6h7"/></svg>
        </button>
      </div>

      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 z-[55] w-80 bg-slate-950 text-white transition-transform duration-500 transform 
        lg:translate-x-0 lg:static lg:block h-screen overflow-y-auto border-r border-slate-900 shadow-2xl
        ${isMobileSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="p-12 border-b border-slate-900">
          <h2 className="text-4xl font-black text-white tracking-tighter leading-none">UTTSAVA</h2>
          <span className="text-custom-primary text-[11px] font-black uppercase tracking-[0.4em] block mt-3">ADMIN PORTAL</span>
        </div>
        <div className="px-6 py-12 space-y-10">
          <nav className="space-y-3">
            <p className="px-6 text-[10px] font-black text-slate-500 uppercase tracking-widest mb-6">Navigation Registry</p>
            {navItems.map(item => (
              <button 
                key={item.id}
                onClick={() => { setActiveTab(item.id as any); setIsMobileSidebarOpen(false); }}
                className={`w-full text-left px-8 py-5 rounded-3xl text-sm font-black transition-all flex items-center gap-5 ${activeTab === item.id ? 'bg-custom-primary text-white shadow-2xl scale-[1.02]' : 'text-slate-400 hover:text-white hover:bg-slate-900'}`}
              >
                <svg className="w-6 h-6 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d={item.icon}/></svg>
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-grow p-4 lg:p-16 overflow-y-auto relative bg-slate-50">
        {saveStatus && (
          <div className="fixed top-28 right-8 bg-slate-950 text-white px-10 py-5 rounded-[2rem] shadow-2xl z-[100] animate-in slide-in-from-right-10 font-black border-2 border-custom-primary flex items-center gap-4">
            <div className="w-8 h-8 bg-custom-primary rounded-full flex items-center justify-center"><svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3.5" d="M5 13l4 4L19 7"/></svg></div>
            {saveStatus}
          </div>
        )}

        <div className="bg-white rounded-[3rem] lg:rounded-[5rem] shadow-2xl border border-slate-200 overflow-hidden min-h-full max-w-7xl mx-auto">
          
          {/* TAB: EVENTS */}
          {activeTab === 'events' && (
            <div className="p-10 lg:p-20 animate-in fade-in duration-500">
              <h3 className={sectionTitleClasses}>Events Registry</h3>
              <p className="text-base text-black font-bold opacity-60 mt-3 mb-16">Monitor all neighborhood gatherings and attendance.</p>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="text-black font-black text-[11px] tracking-[0.2em] uppercase border-b-2 border-slate-50">
                      <th className="pb-10 px-6">Event Record</th>
                      <th className="pb-10 px-6">Host</th>
                      <th className="pb-10 px-6">RSVPs</th>
                      <th className="pb-10 text-right px-6">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y-2 divide-slate-50">
                    {events.map(e => (
                      <tr key={e.id} className="hover:bg-slate-50/50 transition-all">
                        <td className="py-12 px-6">
                          <div className="flex items-center gap-8">
                            <img src={e.imageUrl} className="w-24 h-24 rounded-[2rem] object-cover shadow-2xl border-4 border-white" />
                            <div><p className="font-black text-black text-2xl tracking-tighter mb-2">{e.title}</p><span className="text-[10px] font-black bg-slate-950 text-white px-4 py-1.5 rounded-full uppercase tracking-widest">{e.category}</span></div>
                          </div>
                        </td>
                        <td className="px-6 font-black text-black text-base">{users.find(u => u.id === e.organizerId)?.name || 'Admin'}</td>
                        <td className="px-6">
                          <button onClick={() => setViewingAttendeesEvent(e)} className="bg-emerald-50 text-emerald-700 px-6 py-3 rounded-2xl font-black text-sm border-2 border-emerald-100 hover:bg-emerald-100 transition-colors">
                            {e.rsvps.length} Neighbors
                          </button>
                        </td>
                        <td className="text-right px-6">
                          <button onClick={() => setEventToDelete(e.id)} className="bg-red-50 text-red-600 px-10 py-4 rounded-3xl text-[11px] font-black uppercase tracking-widest hover:bg-red-600 hover:text-white transition-all shadow-md border-2 border-red-100">Cancel</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB: GENERAL SETTINGS */}
          {activeTab === 'general' && (
            <div className="p-10 lg:p-20 space-y-16 animate-in fade-in duration-500">
               <section>
                  <h3 className={sectionTitleClasses}>Global Configuration</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-12">
                    <div className="space-y-4"><label className={labelClasses}>Hub Title</label><input name="siteName" value={config.siteName} onChange={handleConfigChange} className={inputClasses} /></div>
                    <div className="space-y-4"><label className={labelClasses}>Tagline</label><input name="siteTagline" value={config.siteTagline} onChange={handleConfigChange} className={inputClasses} /></div>
                    <div className="md:col-span-2 space-y-4"><label className={labelClasses}>Hero Main Headline</label><input name="heroHeadline" value={config.heroHeadline} onChange={handleConfigChange} className={inputClasses} /></div>
                    <div className="space-y-4"><label className={labelClasses}>Formspree ID</label><input name="formspreeId" value={config.formspreeId} onChange={handleConfigChange} className={inputClasses} placeholder="xeeladbr" /></div>
                  </div>
               </section>
               <section className="pt-16 border-t-2 border-slate-50">
                  <h3 className="text-2xl font-black text-black">Feature Visibility</h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-10">
                    {[
                      { id: 'isHeroEnabled', label: 'Hero Section' },
                      { id: 'isFeaturedEnabled', label: 'Featured Events' },
                      { id: 'isTestimonialsEnabled', label: 'Neighbor Stories' },
                      { id: 'isFAQEnabled', label: 'FAQ Section' }
                    ].map(feat => (
                      <label key={feat.id} className="flex flex-col items-center justify-center p-8 bg-slate-50 rounded-[2.5rem] cursor-pointer hover:bg-slate-100 transition-all border-2 border-transparent hover:border-custom-primary group">
                        <input type="checkbox" name={feat.id} checked={(config as any)[feat.id]} onChange={handleConfigChange} className="hidden" />
                        <div className={`w-14 h-14 rounded-full flex items-center justify-center mb-4 transition-all ${(config as any)[feat.id] ? 'bg-custom-primary text-white shadow-xl' : 'bg-slate-200 text-slate-400'}`}>
                          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"/></svg>
                        </div>
                        <span className="text-[10px] font-black uppercase tracking-widest text-black">{feat.label}</span>
                      </label>
                    ))}
                  </div>
               </section>
            </div>
          )}

          {/* TAB: CMS MANAGER */}
          {activeTab === 'content' && (
            <div className="p-10 lg:p-20 animate-in fade-in duration-500 space-y-20">
               <section>
                  <div className="flex justify-between items-end mb-12">
                    <div>
                      <h3 className={sectionTitleClasses}>Frequently Asked Questions</h3>
                      <p className="text-base text-black font-bold opacity-60 mt-3">Help neighbors navigate the platform.</p>
                    </div>
                    <button onClick={addFAQ} className="bg-slate-950 text-white px-10 py-4 rounded-3xl font-black text-xs uppercase tracking-widest hover:bg-black shadow-2xl transition-all">Add New FAQ</button>
                  </div>
                  <div className="space-y-6">
                    {faqs.map(faq => (
                      <div key={faq.id} className="p-10 bg-slate-50 rounded-[3rem] border-2 border-slate-100 hover:border-custom-primary transition-all relative group">
                        <button onClick={() => deleteFAQ(faq.id)} className="absolute top-6 right-6 p-3 bg-red-50 text-red-600 rounded-2xl opacity-0 group-hover:opacity-100 transition-all hover:bg-red-600 hover:text-white">
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                        </button>
                        <div className="space-y-6">
                           <input value={faq.question} onChange={e => updateFAQ(faq.id, 'question', e.target.value)} className="w-full bg-white border-none text-xl font-black text-black focus:ring-0 placeholder-slate-300" placeholder="Enter Question" />
                           <textarea value={faq.answer} onChange={e => updateFAQ(faq.id, 'answer', e.target.value)} className="w-full bg-white border-none text-base font-bold text-slate-600 focus:ring-0 placeholder-slate-300 h-24 resize-none" placeholder="Enter Answer" />
                        </div>
                      </div>
                    ))}
                  </div>
               </section>

               <section className="pt-20 border-t-2 border-slate-50">
                  <div className="flex justify-between items-end mb-12">
                    <div>
                      <h3 className={sectionTitleClasses}>Neighbor Stories</h3>
                      <p className="text-base text-black font-bold opacity-60 mt-3">Community testimonials that build trust.</p>
                    </div>
                    <button onClick={addTestimonial} className="bg-slate-950 text-white px-10 py-4 rounded-3xl font-black text-xs uppercase tracking-widest hover:bg-black shadow-2xl transition-all">Add Story</button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    {testimonials.map(t => (
                      <div key={t.id} className="p-10 bg-white rounded-[3.5rem] border-2 border-slate-100 shadow-xl relative group">
                        <button onClick={() => deleteTestimonial(t.id)} className="absolute top-6 right-6 p-3 bg-red-50 text-red-600 rounded-2xl opacity-0 group-hover:opacity-100 transition-all">
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                        </button>
                        <div className="flex items-center gap-6 mb-8">
                           <img src={t.avatar} className="w-20 h-20 rounded-[2rem] object-cover border-4 border-slate-100" />
                           <div className="flex-grow">
                             <input value={t.name} onChange={e => updateTestimonial(t.id, 'name', e.target.value)} className="w-full font-black text-black text-xl mb-1 focus:ring-0" />
                             <input value={t.role} onChange={e => updateTestimonial(t.id, 'role', e.target.value)} className="w-full text-xs font-black text-custom-primary uppercase tracking-widest focus:ring-0" />
                           </div>
                        </div>
                        <textarea value={t.content} onChange={e => updateTestimonial(t.id, 'content', e.target.value)} className="w-full text-slate-600 font-bold leading-relaxed h-32 resize-none focus:ring-0" />
                      </div>
                    ))}
                  </div>
               </section>
            </div>
          )}

          {/* TAB: STYLE & BRANDING */}
          {activeTab === 'theme' && (
            <div className="p-10 lg:p-20 animate-in fade-in duration-500">
               <h3 className={sectionTitleClasses}>Brand Identity</h3>
               <p className="text-base text-black font-bold opacity-60 mt-3 mb-16">Customize the visual flavor of the community hub.</p>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                  <div className="p-12 bg-slate-50 rounded-[4rem] border-2 border-slate-100">
                     <label className={labelClasses}>Primary Brand Color</label>
                     <div className="flex items-center gap-8 mt-6">
                        <input type="color" name="primaryColor" value={config.primaryColor} onChange={handleConfigChange} className="w-24 h-24 rounded-3xl border-4 border-white shadow-2xl cursor-pointer" />
                        <div className="flex-grow">
                           <p className="text-lg font-black text-black mb-1">{config.primaryColor}</p>
                           <p className="text-xs font-bold text-slate-500">Applied to buttons, icons, and accents.</p>
                        </div>
                     </div>
                  </div>
                  <div className="p-12 bg-slate-50 rounded-[4rem] border-2 border-slate-100">
                     <label className={labelClasses}>Primary Hover Color</label>
                     <div className="flex items-center gap-8 mt-6">
                        <input type="color" name="primaryHover" value={config.primaryHover} onChange={handleConfigChange} className="w-24 h-24 rounded-3xl border-4 border-white shadow-2xl cursor-pointer" />
                        <div className="flex-grow">
                           <p className="text-lg font-black text-black mb-1">{config.primaryHover}</p>
                           <p className="text-xs font-bold text-slate-500">Applied to interactive hover states.</p>
                        </div>
                     </div>
                  </div>
               </div>
               <div className="mt-16 p-12 bg-custom-primary/5 rounded-[4rem] border-2 border-custom-primary/10">
                  <h4 className="text-xl font-black text-black mb-4 uppercase tracking-tighter">Live Preview</h4>
                  <div className="flex flex-wrap gap-4">
                     <button className="bg-custom-primary text-white px-10 py-4 rounded-3xl font-black text-sm uppercase shadow-xl">Sample Button</button>
                     <button className="text-custom-primary font-black px-6 py-4 rounded-3xl text-sm uppercase">Text Link</button>
                     <div className="bg-custom-primary text-white p-4 rounded-2xl shadow-lg"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4"/></svg></div>
                  </div>
               </div>
            </div>
          )}

          {/* TAB: SEO CONFIG */}
          {activeTab === 'seo' && (
            <div className="p-10 lg:p-20 animate-in fade-in duration-500">
               <h3 className={sectionTitleClasses}>Search Optimization</h3>
               <p className="text-base text-black font-bold opacity-60 mt-3 mb-16">Improve how your neighborhood hub appears on Google.</p>
               <div className="space-y-12 max-w-3xl">
                  <div className="space-y-4">
                    <label className={labelClasses}>Meta SEO Title</label>
                    <input name="seoTitle" value={config.seoTitle} onChange={handleConfigChange} className={inputClasses} placeholder="Uttsava - Community Hub" />
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-2">Appears as the tab title in browsers.</p>
                  </div>
                  <div className="space-y-4">
                    <label className={labelClasses}>Meta SEO Description</label>
                    <textarea name="seoDescription" value={config.seoDescription} onChange={handleConfigChange} className={`${inputClasses} h-40 resize-none`} placeholder="Describe your neighborhood..." />
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-2">Used by search engines for the site preview snippet.</p>
                  </div>
               </div>
            </div>
          )}

          {/* TAB: USERS */}
          {activeTab === 'users' && (
            <div className="p-10 lg:p-20 animate-in fade-in duration-500">
              <h3 className={sectionTitleClasses}>Neighbor Registry</h3>
              <p className="text-base text-black font-bold opacity-60 mt-3 mb-16">Manage community access and edit profile data.</p>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b-2 border-slate-50 text-black font-black text-[11px] tracking-[0.2em] uppercase">
                      <th className="pb-10 px-6">Neighbor Account</th>
                      <th className="pb-10 px-6">Contact ID</th>
                      <th className="pb-10 px-6">Role Access</th>
                      <th className="pb-10 text-right px-6">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y-2 divide-slate-50">
                    {users.map(u => (
                      <tr key={u.id} className="hover:bg-slate-50 transition-all">
                        <td className="py-10 px-6">
                          <div className="flex items-center gap-6">
                            <div className="w-16 h-16 rounded-[1.5rem] bg-custom-primary text-white flex items-center justify-center font-black text-2xl shadow-2xl border-4 border-white">{u.name.charAt(0)}</div>
                            <span className="font-black text-black text-xl tracking-tighter">{u.name}</span>
                          </div>
                        </td>
                        <td className="px-6 text-black font-black opacity-40 text-sm uppercase tracking-tighter">{u.email}</td>
                        <td className="px-6">
                          <select 
                            value={u.role} disabled={u.role === UserRole.ADMIN} 
                            onChange={(e) => handleRoleChange(u.id, e.target.value as UserRole)}
                            className={`bg-white border-2 border-slate-200 text-black font-black rounded-2xl text-[11px] px-8 py-4 ${u.role === UserRole.ADMIN ? 'opacity-30' : 'cursor-pointer hover:border-slate-400'} uppercase tracking-widest outline-none`}
                          >
                            {Object.values(UserRole).map(role => <option key={role} value={role}>{role}</option>)}
                          </select>
                        </td>
                        <td className="text-right px-6">
                          <button onClick={() => setEditingUser(u)} className="bg-slate-950 text-white px-10 py-4 rounded-3xl text-[11px] font-black uppercase tracking-widest hover:bg-black transition-all shadow-2xl active:scale-95">Edit</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* MODAL: DELETE CONFIRMATION */}
      {eventToDelete && (
        <div className="fixed inset-0 bg-slate-950/95 z-[200] backdrop-blur-3xl flex items-center justify-center p-6">
          <div className="bg-white rounded-[4rem] w-full max-w-lg overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300">
            <div className="bg-red-600 p-16 text-white text-center">
              <h3 className="text-4xl font-black tracking-tighter mb-4 uppercase">CANCEL EVENT?</h3>
              <p className="text-red-100 text-lg font-bold leading-relaxed max-w-sm mx-auto">Permanently remove this gathering? This cannot be undone.</p>
            </div>
            <div className="p-16 space-y-5 bg-white">
              <button onClick={confirmDeleteEvent} className="w-full bg-red-600 text-white py-7 rounded-[2rem] font-black text-xl shadow-2xl uppercase tracking-widest">YES, PROCEED</button>
              <button onClick={() => setEventToDelete(null)} className="w-full bg-slate-100 text-black py-7 rounded-[2rem] font-black text-xl border-2 border-slate-200 uppercase tracking-widest">NO, KEEP IT</button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: PROFILE EDITOR */}
      {editingUser && (
        <div className="fixed inset-0 bg-slate-950/95 z-[200] backdrop-blur-3xl flex items-center justify-center p-6">
          <div className="bg-white rounded-[4rem] w-full max-w-3xl overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300 border-[12px] border-slate-100">
            <div className="bg-slate-950 p-16 text-white flex justify-between items-start">
              <div><h3 className="text-5xl font-black tracking-tighter uppercase leading-none">Edit Neighbor</h3><p className="text-custom-primary text-[11px] font-black uppercase tracking-[0.4em] mt-5">Core Registry Update</p></div>
              <button onClick={() => setEditingUser(null)} className="p-5 bg-slate-900 rounded-3xl text-slate-400 hover:text-white transition-all"><svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" d="M6 18L18 6M6 6l12 12"/></svg></button>
            </div>
            <form onSubmit={saveProfileEdit} className="p-16 space-y-12 bg-white">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="space-y-4"><label className={labelClasses}>Neighbor Name</label><input required value={editingUser.name} onChange={e => setEditingUser({...editingUser, name: e.target.value})} className={inputClasses} /></div>
                <div className="space-y-4"><label className={labelClasses}>Registry Email</label><input required type="email" value={editingUser.email} onChange={e => setEditingUser({...editingUser, email: e.target.value})} className={inputClasses} /></div>
              </div>
              <div className="pt-10 flex flex-col sm:flex-row gap-6">
                <button type="submit" className="flex-grow bg-custom-primary text-white py-7 rounded-[2rem] font-black text-2xl shadow-2xl uppercase tracking-widest">COMMIT UPDATE</button>
                <button type="button" onClick={() => setEditingUser(null)} className="px-14 py-7 bg-slate-100 text-black rounded-[2rem] font-black text-2xl uppercase tracking-widest">CANCEL</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: ATTENDEES */}
      {viewingAttendeesEvent && (
        <div className="fixed inset-0 bg-slate-950/95 z-[200] backdrop-blur-3xl flex items-center justify-center p-6">
          <div className="bg-white rounded-[5rem] w-full max-w-5xl overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300 flex flex-col max-h-[90vh] border-[12px] border-slate-100">
            <div className="bg-slate-950 p-16 text-white flex justify-between items-center shrink-0">
              <div className="flex items-center gap-10">
                <img src={viewingAttendeesEvent.imageUrl} className="w-28 h-28 rounded-[2.5rem] object-cover border-4 border-white/10" />
                <div><h3 className="text-5xl font-black leading-tight tracking-tighter uppercase">{viewingAttendeesEvent.title}</h3><p className="text-custom-primary text-xs font-black uppercase tracking-[0.3em] mt-4">{viewingAttendeesEvent.rsvps.length} NEIGHBORS JOINED</p></div>
              </div>
              <button onClick={() => setViewingAttendeesEvent(null)} className="p-5 bg-slate-900 rounded-3xl text-slate-400 hover:text-white transition-all"><svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" d="M6 18L18 6M6 6l12 12"/></svg></button>
            </div>
            <div className="p-16 overflow-y-auto flex-grow bg-slate-50">
              {viewingAttendeesEvent.rsvps.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  {viewingAttendeesEvent.rsvps.map((rsvp, idx) => (
                    <div key={idx} className="flex items-center justify-between p-10 bg-white rounded-[3.5rem] border-2 border-slate-100 shadow-xl group">
                      <div className="flex items-center gap-8">
                        <div className="w-20 h-20 rounded-[1.5rem] bg-slate-950 text-white flex items-center justify-center font-black text-3xl">{rsvp.userName.charAt(0)}</div>
                        <div><p className="font-black text-black text-2xl tracking-tighter leading-none mb-2">{rsvp.userName}</p><p className="text-sm font-black text-slate-400 uppercase tracking-tighter">{rsvp.userEmail}</p></div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-48"><h4 className="text-4xl font-black text-slate-300 italic tracking-tighter uppercase">Registry Empty</h4></div>
              )}
            </div>
            <div className="p-16 border-t-2 border-slate-50 bg-white flex justify-center shrink-0"><button onClick={() => setViewingAttendeesEvent(null)} className="bg-slate-950 text-white px-24 py-7 rounded-[2rem] font-black uppercase tracking-[0.3em] text-sm shadow-2xl">EXIT REGISTRY</button></div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
