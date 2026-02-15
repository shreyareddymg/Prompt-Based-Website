
import React, { createContext, useContext, useState, useEffect } from 'react';
import { Event, Post, SiteConfig, User, FAQ, Testimonial, UserRole } from '../types';
import { INITIAL_EVENTS, INITIAL_POSTS, INITIAL_CONFIG, INITIAL_USERS, INITIAL_FAQS, INITIAL_TESTIMONIALS } from '../constants';

interface AppContextType {
  events: Event[];
  posts: Post[];
  faqs: FAQ[];
  testimonials: Testimonial[];
  config: SiteConfig;
  users: User[];
  currentUser: User;
  setEvents: React.Dispatch<React.SetStateAction<Event[]>>;
  setPosts: React.Dispatch<React.SetStateAction<Post[]>>;
  setFaqs: React.Dispatch<React.SetStateAction<FAQ[]>>;
  setTestimonials: React.Dispatch<React.SetStateAction<Testimonial[]>>;
  setConfig: React.Dispatch<React.SetStateAction<SiteConfig>>;
  setUsers: React.Dispatch<React.SetStateAction<User[]>>;
  setCurrentUser: React.Dispatch<React.SetStateAction<User>>;
  addEvent: (event: Omit<Event, 'id'>) => void;
  updateEvent: (event: Event) => void;
  deleteEvent: (id: string) => void;
  rsvpToEvent: (eventId: string, userId: string, userName: string, userEmail: string, roleId?: string) => void;
  addPost: (content: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [events, setEvents] = useState<Event[]>(() => {
    const saved = localStorage.getItem('uttsava_events');
    return saved ? JSON.parse(saved) : INITIAL_EVENTS;
  });

  const [posts, setPosts] = useState<Post[]>(() => {
    const saved = localStorage.getItem('uttsava_posts');
    return saved ? JSON.parse(saved) : INITIAL_POSTS;
  });

  const [faqs, setFaqs] = useState<FAQ[]>(() => {
    const saved = localStorage.getItem('uttsava_faqs');
    return saved ? JSON.parse(saved) : INITIAL_FAQS;
  });

  const [testimonials, setTestimonials] = useState<Testimonial[]>(() => {
    const saved = localStorage.getItem('uttsava_testimonials');
    return saved ? JSON.parse(saved) : INITIAL_TESTIMONIALS;
  });

  const [config, setConfig] = useState<SiteConfig>(() => {
    const saved = localStorage.getItem('uttsava_config');
    return saved ? JSON.parse(saved) : INITIAL_CONFIG;
  });

  const [users, setUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem('uttsava_users');
    return saved ? JSON.parse(saved) : INITIAL_USERS;
  });

  const [currentUser, setCurrentUser] = useState<User>(users[0]);

  useEffect(() => {
    localStorage.setItem('uttsava_events', JSON.stringify(events));
  }, [events]);

  useEffect(() => {
    localStorage.setItem('uttsava_posts', JSON.stringify(posts));
  }, [posts]);

  useEffect(() => {
    localStorage.setItem('uttsava_faqs', JSON.stringify(faqs));
  }, [faqs]);

  useEffect(() => {
    localStorage.setItem('uttsava_testimonials', JSON.stringify(testimonials));
  }, [testimonials]);

  useEffect(() => {
    localStorage.setItem('uttsava_config', JSON.stringify(config));
    document.documentElement.style.setProperty('--primary-color', config.primaryColor);
    document.documentElement.style.setProperty('--primary-hover', config.primaryHover);
    document.title = config.seoTitle;
  }, [config]);

  useEffect(() => {
    localStorage.setItem('uttsava_users', JSON.stringify(users));
  }, [users]);

  const addEvent = (eventData: Omit<Event, 'id'>) => {
    const newEvent = { ...eventData, id: Math.random().toString(36).substr(2, 9) };
    setEvents(prev => [newEvent, ...prev]);
  };

  const updateEvent = (event: Event) => {
    setEvents(prev => prev.map(e => e.id === event.id ? event : e));
  };

  const deleteEvent = (id: string) => {
    setEvents(prev => prev.filter(e => e.id !== id));
  };

  const rsvpToEvent = (eventId: string, userId: string, userName: string, userEmail: string, roleId?: string) => {
    setEvents(prev => prev.map(e => {
      if (e.id === eventId) {
        const alreadyRSVPed = e.rsvps.find(r => r.userId === userId);
        if (alreadyRSVPed) return e;
        return {
          ...e,
          rsvps: [...e.rsvps, { userId, userName, userEmail, roleId, timestamp: new Date().toISOString() }]
        };
      }
      return e;
    }));
  };

  const addPost = (content: string) => {
    const newPost: Post = {
      id: Math.random().toString(36).substr(2, 9),
      authorName: currentUser.name,
      content,
      date: new Date().toISOString().split('T')[0],
      likes: 0,
      comments: []
    };
    setPosts(prev => [newPost, ...prev]);
  };

  return (
    <AppContext.Provider value={{
      events, posts, faqs, testimonials, config, users, currentUser,
      setEvents, setPosts, setFaqs, setTestimonials, setConfig, setUsers, setCurrentUser,
      addEvent, updateEvent, deleteEvent, rsvpToEvent, addPost
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppContext must be used within AppProvider');
  return context;
};
