export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  organizer: string;
  registrationLink: string;
  posterUrl: string;
  category: 'academic' | 'cultural' | 'sports' | 'workshop' | 'other';
  createdAt: string;
}

export type NewEvent = Omit<Event, 'id' | 'createdAt'>;
