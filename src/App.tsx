import React, { useState, useEffect } from 'react';
import { NavPage } from './types';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';
import { AiCareAssistantModal } from './components/AiCareAssistantModal';
import { VoiceAgentModal } from './components/VoiceAgentModal';
import { VoiceLauncherWidget } from './components/VoiceLauncherWidget';
import { WhatsAppWidget } from './components/WhatsAppWidget';

import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { AcademyPage } from './pages/AcademyPage';
import { MobileHealthPage } from './pages/MobileHealthPage';
import { GalleryPage } from './pages/GalleryPage';
import { TestimonialsPage } from './pages/TestimonialsPage';
import { BlogPage } from './pages/BlogPage';
import { FaqPage } from './pages/FaqPage';
import { ContactPage } from './pages/ContactPage';

export function App() {
  const [currentPage, setCurrentPage] = useState<NavPage>('home');
  const [bookingModalOpen, setBookingModalOpen] = useState<boolean>(false);
  const [bookingCategory, setBookingCategory] = useState<string>('elderly-care');
  const [aiAssistantOpen, setAiAssistantOpen] = useState<boolean>(false);
  const [voiceAgentOpen, setVoiceAgentOpen] = useState<boolean>(false);

  // Scroll to top whenever page changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  const handleOpenBooking = (initialCategory?: string) => {
    if (initialCategory) {
      setBookingCategory(initialCategory);
    }
    setBookingModalOpen(true);
  };

  const renderPageContent = () => {
    switch (currentPage) {
      case 'home':
        return (
          <HomePage
            onNavigate={setCurrentPage}
            onOpenBooking={handleOpenBooking}
            onOpenAiAssistant={() => setAiAssistantOpen(true)}
            onOpenVoiceAgent={() => setVoiceAgentOpen(true)}
          />
        );
      case 'about':
        return (
          <AboutPage
            onNavigate={setCurrentPage}
            onOpenBooking={handleOpenBooking}
          />
        );
      case 'services':
        return (
          <ServicesPage
            onNavigate={setCurrentPage}
            onOpenBooking={handleOpenBooking}
          />
        );
      case 'academy':
        return (
          <AcademyPage
            onOpenBooking={handleOpenBooking}
          />
        );
      case 'mobile-health':
        return (
          <MobileHealthPage
            onOpenBooking={handleOpenBooking}
          />
        );
      case 'gallery':
        return (
          <GalleryPage
            onOpenBooking={handleOpenBooking}
          />
        );
      case 'testimonials':
        return (
          <TestimonialsPage
            onOpenBooking={handleOpenBooking}
          />
        );
      case 'blog':
        return <BlogPage />;
      case 'faq':
        return (
          <FaqPage
            onOpenBooking={handleOpenBooking}
          />
        );
      case 'contact':
        return <ContactPage />;
      default:
        return (
          <HomePage
            onNavigate={setCurrentPage}
            onOpenBooking={handleOpenBooking}
            onOpenAiAssistant={() => setAiAssistantOpen(true)}
            onOpenVoiceAgent={() => setVoiceAgentOpen(true)}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#0F172A] text-slate-100 font-sans flex flex-col selection:bg-emerald-500 selection:text-white">
      
      {/* Persistent Global Header */}
      <Header
        currentPage={currentPage}
        onNavigate={setCurrentPage}
        onOpenBooking={handleOpenBooking}
        onOpenAiAssistant={() => setAiAssistantOpen(true)}
        onOpenVoiceAgent={() => setVoiceAgentOpen(true)}
      />

      {/* Main Page Area */}
      <main className="flex-1">
        {renderPageContent()}
      </main>

      {/* Persistent Global Footer */}
      <Footer
        onNavigate={setCurrentPage}
        onOpenBooking={handleOpenBooking}
      />

      {/* Booking & Registration Modal */}
      <BookingModal
        isOpen={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
        initialCategory={bookingCategory}
      />

      {/* Gemini AI Healthcare Assistant Text Modal */}
      <AiCareAssistantModal
        isOpen={aiAssistantOpen}
        onClose={() => setAiAssistantOpen(false)}
        onOpenBooking={handleOpenBooking}
      />

      {/* Active Interactive Voice Agent Modal */}
      <VoiceAgentModal
        isOpen={voiceAgentOpen}
        onClose={() => setVoiceAgentOpen(false)}
        onOpenBooking={handleOpenBooking}
      />

      {/* Floating Voice Agent Launcher Widget */}
      <VoiceLauncherWidget onOpenVoiceAgent={() => setVoiceAgentOpen(true)} />

      {/* Floating WhatsApp Quick Action Widget */}
      <WhatsAppWidget />

    </div>
  );
}

export default App;
