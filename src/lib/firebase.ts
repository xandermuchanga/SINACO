import { initializeApp, getApps } from 'firebase/app';
import { getFirestore, collection, addDoc, getDocs, doc, setDoc, updateDoc, query, orderBy, onSnapshot, serverTimestamp } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import firebaseConfig from '../../firebase-applet-config.json';

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);

// Collection References
export const membersCol = collection(db, 'members');
export const newsCol = collection(db, 'news');
export const eventsCol = collection(db, 'events');
export const legislationCol = collection(db, 'legislation');
export const contactMessagesCol = collection(db, 'contact_messages');

// Firebase Service Functions
export async function registerMember(memberData: {
  fullName: string;
  email: string;
  phone: string;
  biNumber: string;
  nuit: string;
  province: string;
  licenseCategory: string;
  experienceYears: number;
  companyOrFreelance: string;
}) {
  const memberCardId = `SINACO-${Math.floor(100000 + Math.random() * 900000)}`;
  const docRef = await addDoc(membersCol, {
    ...memberData,
    memberCardId,
    status: 'Ativo',
    paymentStatus: 'Regularizado',
    joinDate: new Date().toLocaleDateString('pt-MZ', { day: '2-digit', month: 'long', year: 'numeric' }),
    createdAt: serverTimestamp(),
  });
  return { id: docRef.id, memberCardId };
}

export async function sendContactMessage(messageData: {
  name: string;
  email: string;
  phone: string;
  province: string;
  subject?: string;
  message: string;
}) {
  const docRef = await addDoc(contactMessagesCol, {
    ...messageData,
    status: 'Pendente',
    createdAt: serverTimestamp(),
  });
  return docRef.id;
}

export async function addNewsArticle(newsData: {
  title: string;
  summary: string;
  content: string;
  category: string;
  author: string;
  image?: string;
  readTime?: string;
}) {
  const date = new Date().toLocaleDateString('pt-MZ', { day: '2-digit', month: 'short', year: 'numeric' });
  const docRef = await addDoc(newsCol, {
    ...newsData,
    date,
    readTime: newsData.readTime || '3 min de leitura',
    image: newsData.image || 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=1200&q=80',
    createdAt: serverTimestamp(),
  });
  return docRef.id;
}

export async function addEvent(eventData: {
  title: string;
  date: string;
  location: string;
  description: string;
  category: string;
}) {
  const docRef = await addDoc(eventsCol, {
    ...eventData,
    isUpcoming: true,
    createdAt: serverTimestamp(),
  });
  return docRef.id;
}

export async function addLegislationDoc(legData: {
  title: string;
  decreeNumber: string;
  publicationDate: string;
  category: string;
  summary: string;
  downloadUrl?: string;
}) {
  const docRef = await addDoc(legislationCol, {
    ...legData,
    downloadUrl: legData.downloadUrl || '#',
    createdAt: serverTimestamp(),
  });
  return docRef.id;
}
