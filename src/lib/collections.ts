import {
  collection,
  CollectionReference,
  DocumentData,
} from 'firebase/firestore';
import { db } from './firebase';

// ── Type definitions ──────────────────────────────────────────────────────────

export interface Service {
  id?: string;
  title: string;
  time: string;
  description: string;
  icon: string;
  order: number;
}

export interface Announcement {
  id?: string;
  title: string;
  date: string;
  body: string;
  createdAt?: any;
}

export interface ChurchEvent {
  id?: string;
  title: string;
  date: string;
  time: string;
  location: string;
  category: string;
  image: string;
  description?: string;
}

export interface Message {
  id?: string;
  title: string;
  speaker: string;
  date: string;
  duration?: string;
  thumbnail: string;
  videoUrl?: string;
  description?: string;
  isLatest: boolean;
}

export interface Sermon {
  id?: string;
  title: string;
  preacher: string;
  date: string;
  audioUrl?: string;
  category?: string;
  createdAt?: any;
}

export interface Hub {
  id?: string;
  name: string;
  area: string;
  leader: string;
  phone: string;
  day: string;
  members: number;
}

export interface HubApplication {
  id?: string;
  hubName: string;
  leader: string;
  email: string;
  phone?: string;
  area: string;
  time?: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt?: any;
}

export interface PrayerRequest {
  id?: string;
  name: string;
  email?: string;
  request: string;
  public: boolean;
  answered: boolean;
  createdAt?: any;
}

export interface Testimony {
  id?: string;
  name: string;
  title: string;
  body: string;
  approved: boolean;
  createdAt?: any;
}

export interface Contact {
  id?: string;
  firstName: string;
  lastName: string;
  email: string;
  subject: string;
  message: string;
  createdAt?: any;
}

export interface FirstTimer {
  id?: string;
  name: string;
  email?: string;
  phone?: string;
  source?: string;
  createdAt?: any;
}

export interface SiteConfig {
  heroBadge: string;
  heroTitle: string;
  heroSubtitle: string;
  livestreamUrl: string;
  livestreamTitle: string;
  footerAddress: string;
  footerEmail: string;
  footerPhone: string;
  youtubeUrl?: string;
  instagramUrl?: string;
  facebookUrl?: string;
}

export interface UserRecord {
  uid: string;
  email: string;
  displayName?: string;
  role: 'admin' | 'editor';
}

// ── Typed collection references ───────────────────────────────────────────────

function col<T = DocumentData>(path: string): CollectionReference<T> {
  return collection(db, path) as CollectionReference<T>;
}

export const Collections = {
  services:            () => col<Service>('services'),
  announcements:       () => col<Announcement>('announcements'),
  events:              () => col<ChurchEvent>('events'),
  messages:            () => col<Message>('messages'),
  sermons:             () => col<Sermon>('sermons'),
  hubs:                () => col<Hub>('hubs'),
  hubApplications:     () => col<HubApplication>('hub_applications'),
  prayerRequests:      () => col<PrayerRequest>('prayer_requests'),
  testimonies:         () => col<Testimony>('testimonies'),
  contacts:            () => col<Contact>('contacts'),
  firstTimers:         () => col<FirstTimer>('first_timers'),
  newsletterSubs:      () => col('newsletter_subscribers'),
  users:               () => col<UserRecord>('users'),
};
