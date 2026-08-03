import { newsService } from '../services/newsService';
import { eventsService } from '../services/eventsService';
import { membersService } from '../services/membersService';
import { contactService } from '../services/contactService';

/**
 * API abstraction endpoints for future REST/Backend migration
 * Routing: /api/news, /api/events, /api/members, /api/contact
 */
export const api = {
  news: newsService,
  events: eventsService,
  members: membersService,
  contact: contactService,
};

export default api;
