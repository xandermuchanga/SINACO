import React, { useEffect } from 'react';
import { useApp } from './context/AppContext';

// Common Components
import { Header } from './components/common/Header';
import { Footer } from './components/common/Footer';
import { AccessibilityBar } from './components/common/AccessibilityBar';
import { NotificationToast } from './components/common/NotificationToast';
import { ScrollProgress } from './components/common/ScrollProgress';
import { WhatsAppButton } from './components/common/WhatsAppButton';
import { GlobalSearchModal } from './components/common/GlobalSearchModal';
import { SEOViewerModal } from './components/common/SEOViewerModal';

// Pages
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { LeadershipPage } from './pages/LeadershipPage';
import { ServicesPage } from './pages/ServicesPage';
import { NewsPage } from './pages/NewsPage';
import { EventsPage } from './pages/EventsPage';
import { GalleryPage } from './pages/GalleryPage';
import { LegislationPage } from './pages/LegislationPage';
import { ContactPage } from './pages/ContactPage';
import { JoinPage } from './pages/JoinPage';
import { MemberPortalPage } from './pages/MemberPortalPage';

export function App() {
  const { currentPage } = useApp();

  // Scroll to top on page navigation
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  const renderPage = () => {
    switch (currentPage) {
      case 'inicio':
        return <HomePage />;
      case 'quem-somos':
        return <AboutPage />;
      case 'direcao':
        return <LeadershipPage />;
      case 'servicos':
        return <ServicesPage />;
      case 'noticias':
        return <NewsPage />;
      case 'eventos':
        return <EventsPage />;
      case 'galeria':
        return <GalleryPage />;
      case 'legislacao':
        return <LegislationPage />;
      case 'contactos':
        return <ContactPage />;
      case 'tornar-se-associado':
        return <JoinPage />;
      case 'portal-do-associado':
        return <MemberPortalPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 font-sans selection:bg-amber-400 selection:text-neutral-950">
      <ScrollProgress />
      <AccessibilityBar />
      <Header />
      <NotificationToast />

      <div className="flex-1">
        {renderPage()}
      </div>

      <Footer />
      <WhatsAppButton />
      <GlobalSearchModal />
      <SEOViewerModal />
    </div>
  );
}

export default App;
