
export enum UserRole {
  ADMIN = 'ADMIN',
  ORGANIZER = 'ORGANIZER',
  PARTICIPANT = 'PARTICIPANT'
}

export interface SkillRole {
  id: string;
  name: string;
  description: string;
  assignedUserId?: string;
}

export interface RSVP {
  userId: string;
  userName: string;
  userEmail: string;
  roleId?: string; 
  timestamp: string;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  category: string;
  organizerId: string;
  maxParticipants: number;
  imageUrl: string;
  skillRoles: SkillRole[];
  rsvps: RSVP[];
  status: 'upcoming' | 'ongoing' | 'completed' | 'cancelled';
}

export interface Post {
  id: string;
  authorName: string;
  content: string;
  date: string;
  likes: number;
  comments: { id: string; author: string; text: string; date: string }[];
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  avatar: string;
}

export interface SiteConfig {
  primaryColor: string;
  primaryHover: string;
  siteName: string;
  siteTagline: string;
  heroHeadline: string;
  isHeroEnabled: boolean;
  isFeaturedEnabled: boolean;
  isTestimonialsEnabled: boolean;
  isFAQEnabled: boolean;
  seoTitle: string;
  seoDescription: string;
  formspreeId: string;
  socialLinks: {
    facebook?: string;
    twitter?: string;
    instagram?: string;
  };
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  skills: string[];
}
