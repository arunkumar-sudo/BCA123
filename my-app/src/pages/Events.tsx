import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import EventsComponent from '../components/EventsComponent.tsx';
import { CalendarIcon, ArrowLeftIcon } from '@heroicons/react/24/outline';
import type { Event, NewEvent } from '../types/events';

const EventsPage: React.FC = () => {
  const sampleEvents: Event[] = [
    {
      id: '1',
      title: 'Annual Tech Symposium 2024',
      description: 'Join us for the biggest technical event of the year featuring workshops, competitions, and guest lectures from industry experts.',
      date: '2024-03-15',
      time: '09:00 AM',
      location: 'Main Auditorium',
      organizer: 'Computer Science Department',
      registrationLink: 'https://example.com/tech-symposium',
      posterUrl: '',
      category: 'academic' as const,
      createdAt: '2024-02-01'
    },
    {
      id: '2',
      title: 'Cultural Fest - Spring Celebration',
      description: 'Celebrate the spring season with music, dance, drama, and various cultural performances by students.',
      date: '2024-03-20',
      time: '05:00 PM',
      location: 'College Ground',
      organizer: 'Student Council',
      registrationLink: 'https://example.com/cultural-fest',
      posterUrl: '',
      category: 'cultural' as const,
      createdAt: '2024-02-05'
    },
    {
      id: '3',
      title: 'Career Development Workshop',
      description: 'Learn essential skills for career development including resume building, interview preparation, and networking strategies.',
      date: '2024-03-10',
      time: '02:00 PM',
      location: 'Conference Hall A',
      organizer: 'Placement Cell',
      registrationLink: 'https://example.com/career-workshop',
      posterUrl: '',
      category: 'workshop' as const,
      createdAt: '2024-02-10'
    },
    {
      id: '4',
      title: 'Inter-College Sports Meet',
      description: 'Annual sports competition featuring various athletic events. Participate and showcase your sporting talent.',
      date: '2024-03-25',
      time: '08:00 AM',
      location: 'Sports Complex',
      organizer: 'Physical Education Department',
      registrationLink: 'https://example.com/sports-meet',
      posterUrl: '',
      category: 'sports' as const,
      createdAt: '2024-02-08'
    },
    {
      id: '5',
      title: 'Alumni Meet 2024',
      description: 'Connect with alumni and build your professional network. Share experiences and learn from industry leaders.',
      date: '2024-04-05',
      time: '06:00 PM',
      location: 'Alumni Hall',
      organizer: 'Alumni Association',
      registrationLink: 'https://example.com/alumni-meet',
      posterUrl: '',
      category: 'other' as const,
      createdAt: '2024-02-12'
    }
  ];

  const [events, setEvents] = useState(sampleEvents);

  const handleEventPosted = (newEvent: NewEvent) => {
    const eventWithId: Event = {
      ...newEvent,
      id: Date.now().toString(),
      createdAt: new Date().toISOString()
    };
    setEvents(prev => [eventWithId, ...prev]);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white p-8">
        <div className="max-w-7xl mx-auto">
          <Link 
            to="/" 
            className="inline-flex items-center text-white hover:text-gray-200 mb-4 transition-colors"
          >
            <ArrowLeftIcon className="h-5 w-5 mr-2" />
            Back to Home
          </Link>
          <div className="flex items-center space-x-3">
            <CalendarIcon className="h-10 w-10" />
            <h1 className="text-4xl font-bold">Events & Activities</h1>
          </div>
          <p className="text-xl mt-2">Stay updated with all campus events and activities</p>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 py-8">
        <EventsComponent 
          events={events} 
          onEventPosted={handleEventPosted} 
        />
      </div>
    </div>
  );
};

export default EventsPage;
