import React, { createContext, useContext, useState, useEffect } from 'react';
import { NavigationPage, NewsArticle, EventItem, ActiveMemberProfile } from '../types';
import { MOCK_ACTIVE_MEMBER } from '../data/mockData';

interface AppNotification {
  id: string;
  message: string;
  type: 'success' | 'info' | 'warning';
  timestamp: string;
}

interface AppContextType {
  currentPage: NavigationPage;
  setCurrentPage: (page: NavigationPage) => void;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  // Accessibility
  fontSize: 'normal' | 'large' | 'xlarge';
  setFontSize: (size: 'normal' | 'large' | 'xlarge') => void;
  highContrast: boolean;
  toggleHighContrast: () => void;
  dyslexicFont: boolean;
  toggleDyslexicFont: () => void;
  // Modals & Sliders
  isSearchModalOpen: boolean;
  setIsSearchModalOpen: (open: boolean) => void;
  isSEOModalOpen: boolean;
  setIsSEOModalOpen: (open: boolean) => void;
  selectedArticle: NewsArticle | null;
  setSelectedArticle: (article: NewsArticle | null) => void;
  selectedEvent: EventItem | null;
  setSelectedEvent: (event: EventItem | null) => void;
  // Member Portal
  activeMember: ActiveMemberProfile | null;
  setActiveMember: React.Dispatch<React.SetStateAction<ActiveMemberProfile | null>>;
  isLoggedIn: boolean;
  loginMember: (memberIdOrBi: string) => boolean;
  logoutMember: () => void;
  // Notifications
  notifications: AppNotification[];
  addNotification: (message: string, type?: 'success' | 'info' | 'warning') => void;
  removeNotification: (id: string) => void;
  // PWA & Network status
  isOnline: boolean;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentPage, setCurrentPageState] = useState<NavigationPage>('home');
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    return localStorage.getItem('sinaco_theme') === 'dark';
  });
  
  // Accessibility states
  const [fontSize, setFontSize] = useState<'normal' | 'large' | 'xlarge'>('normal');
  const [highContrast, setHighContrast] = useState<boolean>(false);
  const [dyslexicFont, setDyslexicFont] = useState<boolean>(false);

  // Search & SEO modals
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const [isSEOModalOpen, setIsSEOModalOpen] = useState(false);

  // Detail view selections
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null);
  const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null);

  // Auth member state
  const [activeMember, setActiveMember] = useState<ActiveMemberProfile | null>(() => {
    const saved = localStorage.getItem('sinaco_active_member');
    return saved ? JSON.parse(saved) : MOCK_ACTIVE_MEMBER;
  });
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(true);

  // Notifications
  const [notifications, setNotifications] = useState<AppNotification[]>([
    {
      id: 'init-1',
      message: 'Bem-vindo ao Portal Oficial do SINACO Moçambique!',
      type: 'info',
      timestamp: 'Agora',
    },
  ]);

  // Network status
  const [isOnline, setIsOnline] = useState<boolean>(navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('sinaco_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('sinaco_theme', 'light');
    }
  }, [isDarkMode]);

  useEffect(() => {
    if (activeMember) {
      localStorage.setItem('sinaco_active_member', JSON.stringify(activeMember));
    }
  }, [activeMember]);

  const setCurrentPage = (page: NavigationPage) => {
    setCurrentPageState(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleDarkMode = () => setIsDarkMode((prev) => !prev);
  const toggleHighContrast = () => setHighContrast((prev) => !prev);
  const toggleDyslexicFont = () => setDyslexicFont((prev) => !prev);

  const addNotification = (message: string, type: 'success' | 'info' | 'warning' = 'success') => {
    const id = Date.now().toString();
    const newNotif: AppNotification = {
      id,
      message,
      type,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setNotifications((prev) => [newNotif, ...prev.slice(0, 4)]);
    setTimeout(() => {
      removeNotification(id);
    }, 6000);
  };

  const removeNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const loginMember = (memberIdOrBi: string): boolean => {
    if (!memberIdOrBi.trim()) return false;
    // Check mock or format
    setActiveMember(MOCK_ACTIVE_MEMBER);
    setIsLoggedIn(true);
    addNotification('Sessão iniciada com sucesso no Portal do Associado!', 'success');
    return true;
  };

  const logoutMember = () => {
    setIsLoggedIn(false);
    addNotification('Sessão encerrada com segurança.', 'info');
  };

  return (
    <AppContext.Provider
      value={{
        currentPage,
        setCurrentPage,
        isDarkMode,
        toggleDarkMode,
        fontSize,
        setFontSize,
        highContrast,
        toggleHighContrast,
        dyslexicFont,
        toggleDyslexicFont,
        isSearchModalOpen,
        setIsSearchModalOpen,
        isSEOModalOpen,
        setIsSEOModalOpen,
        selectedArticle,
        setSelectedArticle,
        selectedEvent,
        setSelectedEvent,
        activeMember,
        setActiveMember,
        isLoggedIn,
        loginMember,
        logoutMember,
        notifications,
        addNotification,
        removeNotification,
        isOnline,
      }}
    >
      <div
        className={`min-h-screen transition-colors duration-200 ${
          highContrast ? 'contrast-125 saturate-150' : ''
        } ${dyslexicFont ? 'font-serif' : 'font-sans'} ${
          fontSize === 'large' ? 'text-lg' : fontSize === 'xlarge' ? 'text-xl' : 'text-base'
        }`}
      >
        {children}
      </div>
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
