import { sendContactMessage } from '../lib/firebase';

/**
 * Service handling Contact API operations (/api/contact)
 */
export const contactService = {
  async sendMessage(messageData: {
    name: string;
    email: string;
    phone: string;
    province: string;
    subject?: string;
    message: string;
  }) {
    return await sendContactMessage(messageData);
  },
};
