
import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { EVENT_CATEGORIES } from '../constants';
import { GoogleGenAI } from "@google/genai";

interface CreateEventProps {
  onSuccess: () => void;
}

const CreateEvent: React.FC<CreateEventProps> = ({ onSuccess }) => {
  const { addEvent, currentUser, config } = useAppContext();
  const [isGeneratingDesc, setIsGeneratingDesc] = useState(false);
  const [isGeneratingImg, setIsGeneratingImg] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    date: '',
    time: '',
    location: '',
    category: EVENT_CATEGORIES[0],
    maxParticipants: 10,
    imageUrl: '' 
  });

  const DEFAULT_PLACEHOLDER = "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&q=80&w=1200";

  const generateAIDescription = async () => {
    if (!formData.title) {
      alert("Please enter an event title first!");
      return;
    }

    setIsGeneratingDesc(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const prompt = `Act as a warm, community-focused copywriter. Write a short, crisp, and inviting description (max 2-3 short sentences) for a neighborhood event.
      Event Title: ${formData.title}
      Category: ${formData.category}
      Location: ${formData.location || 'Local Community Spot'}
      
      Make it punchy, welcoming, and exciting. Avoid long paragraphs. Use a friendly neighborhood vibe.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
      });

      const generatedText = response.text;
      if (generatedText) {
        setFormData(prev => ({ ...prev, description: generatedText.trim() }));
      }
    } catch (error) {
      console.error("AI Description generation failed:", error);
      alert("Couldn't generate description. Please try again.");
    } finally {
      setIsGeneratingDesc(false);
    }
  };

  const generateAIImage = async () => {
    if (!formData.title) {
      alert("Please enter an event title first to generate a relevant image!");
      return;
    }

    setIsGeneratingImg(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const prompt = `A high-quality, vibrant photograph representing a community event titled "${formData.title}". Warm, inviting setting, community togetherness. No text.`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
          parts: [{ text: prompt }]
        },
        config: {
          imageConfig: {
            aspectRatio: "16:9"
          }
        }
      });

      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          const base64Data = part.inlineData.data;
          const imageUrl = `data:image/png;base64,${base64Data}`;
          setFormData(prev => ({ ...prev, imageUrl }));
          break;
        }
      }
    } catch (error) {
      console.error("AI Image generation failed:", error);
      alert("Couldn't generate an image. Please add one manually.");
    } finally {
      setIsGeneratingImg(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Add to local state
    addEvent({
      ...formData,
      imageUrl: formData.imageUrl || DEFAULT_PLACEHOLDER,
      organizerId: currentUser.id,
      skillRoles: [],
      rsvps: [],
      status: 'upcoming'
    });

    // Notify via Formspree if ID exists
    if (config.formspreeId) {
      try {
        await fetch(`https://formspree.io/f/${config.formspreeId}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            subject: `New Event Created: ${formData.title}`,
            organizer: currentUser.name,
            organizerEmail: currentUser.email,
            ...formData
          })
        });
      } catch (err) {
        console.error("Formspree notification failed", err);
      }
    }

    onSuccess();
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const inputWithIconClasses = "w-full bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 rounded-2xl p-4 pl-12 focus:ring-2 focus:ring-custom-primary focus:bg-white focus:border-transparent outline-none transition-all relative z-0";
  const standardInputClasses = "w-full bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 rounded-2xl p-4 focus:ring-2 focus:ring-custom-primary focus:bg-white focus:border-transparent outline-none transition-all";

  return (
    <div className="py-12 bg-orange-50/30 min-h-screen">
      <style>{`
        input[type="date"]::-webkit-calendar-picker-indicator,
        input[type="time"]::-webkit-calendar-picker-indicator {
          filter: invert(0);
          opacity: 1;
          cursor: pointer;
        }
      `}</style>
      
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-[2.5rem] shadow-xl overflow-hidden border border-orange-100">
          <div className="bg-custom-primary p-10 text-white text-center">
            <h1 className="text-4xl font-extrabold">Host an Event</h1>
            <p className="text-orange-50 mt-2 text-lg">Bring your neighbors together for something amazing.</p>
          </div>
          
          <form onSubmit={handleSubmit} className="p-10 space-y-8">
            {/* 1. Event Title */}
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">Event Title</label>
              <input 
                required
                name="title" 
                value={formData.title} 
                onChange={handleChange} 
                placeholder="e.g., Summer Neighborhood Potluck"
                className={standardInputClasses}
              />
            </div>

            {/* 2. Date & Time */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="relative">
                <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">Date</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none z-10">
                    <svg className="w-5 h-5 text-custom-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                    </svg>
                  </div>
                  <input 
                    required
                    type="date"
                    name="date" 
                    value={formData.date} 
                    onChange={handleChange} 
                    className={inputWithIconClasses}
                  />
                </div>
              </div>
              <div className="relative">
                <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">Time</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none z-10">
                    <svg className="w-5 h-5 text-custom-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                    </svg>
                  </div>
                  <input 
                    required
                    type="time"
                    name="time" 
                    value={formData.time} 
                    onChange={handleChange} 
                    className={inputWithIconClasses}
                  />
                </div>
              </div>
            </div>

            {/* 3. Description (AI Assistant) */}
            <div>
              <div className="flex justify-between items-end mb-2 ml-1">
                <label className="block text-sm font-bold text-slate-700">Description</label>
                <button
                  type="button"
                  onClick={generateAIDescription}
                  disabled={isGeneratingDesc}
                  className="text-xs font-bold text-custom-primary flex items-center gap-1.5 bg-orange-50 px-3 py-1.5 rounded-full hover:bg-orange-100 transition-colors disabled:opacity-50"
                >
                  {isGeneratingDesc ? (
                    <>
                      <svg className="animate-spin h-3 w-3" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Writing crisp...
                    </>
                  ) : (
                    <>
                      <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M11 3a1 1 0 10-2 0v1a1 1 0 102 0V3zM15.657 5.757a1 1 0 00-1.414-1.414l-.707.707a1 1 0 001.414 1.414l.707-.707zM18 10a1 1 0 01-1 1h-1a1 1 0 110-2h1a1 1 0 011 1zM5.05 6.464A1 1 0 106.464 5.05l-.707-.707a1 1 0 00-1.414 1.414l.707.707zM5 10a1 1 0 01-1 1H3a1 1 0 110-2h1a1 1 0 011 1zM8 16v-1a1 1 0 10-2 0v1a1 1 0 102 0zM14.95 14.95a1 1 0 010-1.414l.707-.707a1 1 0 011.414 1.414l-.707.707a1 1 0 01-1.414 0zM10 18a1 1 0 100-2h-1a1 1 0 100 2h1z" />
                      </svg>
                      AI Crisp Draft
                    </>
                  )}
                </button>
              </div>
              <textarea 
                required
                name="description" 
                value={formData.description} 
                onChange={handleChange} 
                placeholder="Share what makes this event special..."
                className={`${standardInputClasses} h-32 resize-none`}
              />
            </div>

            {/* 4. Location, Category & Participants */}
            <div className="space-y-8">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">Location</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none z-10">
                    <svg className="w-5 h-5 text-custom-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                    </svg>
                  </div>
                  <input 
                    required
                    name="location" 
                    value={formData.location} 
                    onChange={handleChange} 
                    placeholder="Street address or venue name"
                    className={inputWithIconClasses}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">Category</label>
                  <select 
                    name="category" 
                    value={formData.category} 
                    onChange={handleChange} 
                    className={standardInputClasses}
                  >
                    {EVENT_CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">Max Participants</label>
                  <input 
                    type="number"
                    name="maxParticipants" 
                    value={formData.maxParticipants} 
                    onChange={handleChange} 
                    className={standardInputClasses}
                  />
                </div>
              </div>
            </div>

            {/* 5. Image Field (at last) */}
            <div className="space-y-4 pt-4 border-t border-slate-100">
              <label className="block text-sm font-bold text-slate-700 ml-1">Cover Image (Optional)</label>
              <div className="relative group overflow-hidden rounded-[2rem] border-2 border-dashed border-slate-200 aspect-video bg-slate-50 flex flex-col items-center justify-center transition-all hover:border-custom-primary/50">
                {formData.imageUrl ? (
                  <img src={formData.imageUrl} alt="Preview" className="w-full h-full object-cover" />
                ) : (
                  <div className="text-center p-6">
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
                      <svg className="w-8 h-8 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <p className="text-slate-400 text-sm font-medium">Capture the mood with an AI image</p>
                  </div>
                )}
                
                <div className="absolute bottom-4 right-4 flex gap-2">
                   <button
                    type="button"
                    onClick={generateAIImage}
                    disabled={isGeneratingImg}
                    className="bg-white/95 backdrop-blur-md text-slate-900 px-5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 shadow-xl hover:bg-white hover:scale-105 transition-all disabled:opacity-50"
                  >
                    {isGeneratingImg ? (
                       <svg className="animate-spin h-3 w-3" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                    ) : (
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>
                    )}
                    {isGeneratingImg ? "Generating..." : "Generate AI Image"}
                  </button>
                </div>
              </div>
              <input 
                name="imageUrl" 
                value={formData.imageUrl} 
                onChange={handleChange} 
                placeholder="Or paste an image URL manually..."
                className="w-full text-[10px] text-slate-400 bg-transparent border-none focus:ring-0 text-center tracking-wider"
              />
            </div>

            {/* Form Actions */}
            <div className="pt-8 flex justify-end gap-4">
              <button type="button" className="px-8 py-3 rounded-2xl font-bold text-slate-500 hover:bg-slate-50 transition-colors">Cancel</button>
              <button 
                type="submit"
                className="bg-custom-primary text-white px-10 py-4 rounded-2xl font-bold hover-bg-custom-primary transition-all shadow-lg shadow-orange-100 hover:-translate-y-0.5 active:translate-y-0"
              >
                Create Event
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateEvent;
