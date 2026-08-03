import { eventsCol, addEvent } from '../lib/firebase';
import { query, orderBy, getDocs } from 'firebase/firestore';
import { EventItem } from '../types';

/**
 * Service handling Events API operations (/api/events)
 */
export const eventsService = {
  async getEvents(): Promise<EventItem[]> {
    try {
      const q = query(eventsCol, orderBy('createdAt', 'desc'));
      const snapshot = await getDocs(q);
      return snapshot.docs.map((doc) => {
        const data = doc.data();
        return {
          id: doc.id,
          title: data.title || '',
          date: data.date || '',
          time: data.time || '08:30 - 16:00',
          location: data.location || 'Moçambique',
          province: data.province || 'Maputo',
          description: data.description || '',
          category: data.category || 'Geral',
          status: data.isUpcoming ? 'upcoming' : 'past',
          image: data.image || '',
          maxCapacity: data.maxCapacity || 100,
          registeredCount: data.registeredCount || 0,
          organizer: data.organizer || 'SINACO Direcção Nacional',
        };
      });
    } catch (error) {
      console.error('Error in eventsService.getEvents:', error);
      return [];
    }
  },

  async createEvent(eventData: {
    title: string;
    date: string;
    location: string;
    description: string;
    category: string;
  }) {
    return await addEvent(eventData);
  },
};
