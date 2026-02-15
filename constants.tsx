
import { Event, Post, SiteConfig, UserRole, User, FAQ, Testimonial } from './types';

export const EVENT_CATEGORIES = [
  "Workshop",
  "Cleanup Drive",
  "Potluck",
  "Skill-Sharing",
  "Sports",
  "Music",
  "Volunteer",
  "Meeting"
];

export const INITIAL_USERS: User[] = [
  { id: '1', name: 'Admin User', email: 'admin@uttsava.com', role: UserRole.ADMIN, skills: ['Photography', 'Organization'] },
  { id: '2', name: 'Sarah Smith', email: 'sarah@example.com', role: UserRole.ORGANIZER, skills: ['First Aid', 'Cooking'] },
  { id: '3', name: 'Mike Johnson', email: 'mike@example.com', role: UserRole.PARTICIPANT, skills: ['Logistics'] }
];

export const INITIAL_EVENTS: Event[] = [
  {
    id: 'e1',
    title: 'Community Garden Cleanup',
    description: 'Help us prepare the community garden for the spring season. We need hands for weeding, planting, and fence repair.',
    date: '2024-05-20',
    time: '09:00 AM',
    location: 'Central Park Green Area',
    category: 'Cleanup Drive',
    organizerId: '2',
    maxParticipants: 20,
    imageUrl: 'https://images.unsplash.com/photo-1591857177580-dc82b9ac4e1e?auto=format&fit=crop&q=80&w=800',
    skillRoles: [
      { id: 'sr1', name: 'Tool Coordinator', description: 'Manage garden tools and distribution' },
      { id: 'sr2', name: 'Refreshment Lead', description: 'Coordinate water and snacks' }
    ],
    rsvps: [
      { userId: '1', userName: 'Admin User', userEmail: 'admin@uttsava.com', timestamp: '2024-04-01T10:00:00Z' }
    ],
    status: 'upcoming'
  },
  {
    id: 'e2',
    title: 'Bread Making Workshop',
    description: 'Learn the secrets of sourdough from our neighborhood baker. Ingredients provided.',
    date: '2024-06-12',
    time: '02:00 PM',
    location: 'Community Center Kitchen',
    category: 'Workshop',
    organizerId: '1',
    maxParticipants: 10,
    imageUrl: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=800',
    skillRoles: [
      { id: 'sr3', name: 'Recipe Assistant', description: 'Help distribute pre-measured ingredients' }
    ],
    rsvps: [],
    status: 'upcoming'
  }
];

export const INITIAL_POSTS: Post[] = [
  {
    id: 'p1',
    authorName: 'Sarah Smith',
    content: 'The last community potluck was a huge success! Thanks to everyone who brought a dish.',
    date: '2024-04-10',
    likes: 12,
    comments: [
      { id: 'c1', author: 'Mike Johnson', text: 'That lasagna was incredible!', date: '2024-04-11' }
    ]
  }
];

export const INITIAL_FAQS: FAQ[] = [
  { id: 'f1', question: 'How do I join an event?', answer: 'Simply browse the events listings, click on an event you like, and hit the "Confirm RSVP" button. It is that easy!' },
  { id: 'f2', question: 'Is it free to host an event?', answer: 'Yes, Uttsava is a community platform and we do not charge for hosting neighborhood gatherings.' },
  { id: 'f3', question: 'Can I volunteer for specific roles?', answer: 'Absolutely! Many events have "Skill Roles" where you can offer specific help based on your interests.' }
];

export const INITIAL_TESTIMONIALS: Testimonial[] = [
  { id: 't1', name: 'Clara Oswald', role: 'Local Resident', content: 'Uttsava has completely changed how I interact with my neighbors. I have met so many amazing people!', avatar: 'https://i.pravatar.cc/150?u=clara' },
  { id: 't2', name: 'Arthur Dent', role: 'Event Organizer', content: 'Managing RSVPs for our book club used to be a nightmare. Now it is seamless.', avatar: 'https://i.pravatar.cc/150?u=arthur' }
];

export const INITIAL_CONFIG: SiteConfig = {
  primaryColor: '#f97316',
  primaryHover: '#ea580c',
  siteName: 'Uttsava',
  siteTagline: 'Bringing Neighbors Together',
  heroHeadline: 'Discover Your Neighborhood Happenings.',
  isHeroEnabled: true,
  isFeaturedEnabled: true,
  isTestimonialsEnabled: true,
  isFAQEnabled: true,
  seoTitle: 'Uttsava - Community Event Platform',
  seoDescription: 'Connect with your neighbors through events, skill-sharing, and community projects.',
  formspreeId: 'xeeladbr', 
  socialLinks: {
    facebook: 'https://facebook.com',
    twitter: 'https://twitter.com',
    instagram: 'https://instagram.com'
  }
};
