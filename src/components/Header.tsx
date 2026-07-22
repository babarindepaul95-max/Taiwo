import React, { useState } from 'react';
import { NavPage } from '../types';
import { COMPANY_INFO } from '../data/mockData';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Calendar, 
  Bot, 
  Menu, 
  X, 
  Heart, 
  GraduationCap, 
  Stethoscope, 
  Home as HomeIcon,
  MessageCircle,
  Clock,
  ChevronRight,
  Mic
} from 'lucide-react';

interface HeaderProps {
  currentPage: NavPage;
  onNavigate: (page: NavPage) => void;
  onOpenBooking: (initialCategory?: string) => void;
  onOpenAiAssistant: () => void;
  onOpenVoiceAgent: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentPage,
  onNavigate,
  onOpenBooking,
  onOpenAiAssistant,
  onOpenVoiceAgent
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { page: NavPage; label: string; icon?: React.ReactNode }[] = [
    { page: 'home', label: 'Home' },
    { page: 'about', label: 'About Us' },
    { page: 'services', label: 'Our Services' },
    { page: 'academy', label: 'Caregiving Academy' },
    { page: 'mobile-health', label: 'Mobile Healthcare' },
    { page: 'gallery', label: 'Gallery' },
    { page: 'testimonials', label: 'Testimonials' },
    { page: 'blog', label: 'Health Tips' },
    { page: 'faq', label: 'FAQ' },
    { page: 'contact', label: 'Contact Us' }
  ];

  const handleNavClick = (page: NavPage) => {
    onNavigate(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 bg-[#0F172A]/95 backdrop-blur-md shadow-lg border-b border-slate-800/80 text-slate-100">
      {/* Top Announcement & Emergency Bar */}
      <div className="bg-slate-950/90 text-slate-300 text-xs py-2 px-4 border-b border-slate-800/60">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-2">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
            <span className="flex items-center gap-1 font-medium">
              <MapPin className="w-3.5 h-3.5 text-emerald-400" />
              <span>{COMPANY_INFO.location}</span>
            </span>
            <span className="hidden sm:inline-block text-slate-700">|</span>
            <a 
              href={`tel:${COMPANY_INFO.primaryPhone.replace(/\s+/g, '')}`} 
              className="flex items-center gap-1 hover:text-emerald-400 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-emerald-400" />
              <span>{COMPANY_INFO.primaryPhone}</span>
            </a>
            <span className="hidden md:inline-block text-slate-700">|</span>
            <span className="hidden md:flex items-center gap-1 text-slate-300">
              <Clock className="w-3.5 h-3.5 text-emerald-400" />
              <span>24/7 Nursing & Care Available</span>
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={onOpenVoiceAgent}
              className="flex items-center gap-1.5 bg-rose-950/80 hover:bg-rose-900 text-rose-300 px-2.5 py-1 rounded-full text-[11px] font-semibold transition-all shadow-xs border border-rose-600/40 animate-pulse"
              title="Speak with Active Interactive Voice Agent"
            >
              <Mic className="w-3.5 h-3.5 text-rose-400" />
              <span>Voice Agent</span>
            </button>

            <button
              onClick={onOpenAiAssistant}
              className="flex items-center gap-1.5 bg-emerald-950/80 hover:bg-emerald-900 text-emerald-300 px-2.5 py-1 rounded-full text-[11px] font-medium transition-all shadow-xs border border-emerald-600/40"
              title="Ask our AI Healthcare Assistant"
            >
              <Bot className="w-3.5 h-3.5 text-cyan-400" />
              <span className="hidden sm:inline">AI Text Chat</span>
            </button>

            <a
              href={COMPANY_INFO.socials.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 bg-emerald-600 hover:bg-emerald-500 text-white px-2.5 py-1 rounded-full text-[11px] font-semibold transition-all shadow-xs"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span className="hidden xs:inline">WhatsApp Us</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Header Logo & Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <button 
            onClick={() => handleNavClick('home')} 
            className="flex items-center gap-3 text-left group"
          >
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-600 via-teal-600 to-cyan-700 flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform border border-emerald-500/30">
              <Heart className="w-7 h-7 text-white fill-emerald-100/30" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-lg sm:text-xl text-white tracking-tight leading-tight">
                  Healthopedia <span className="text-emerald-400">Home Care</span>
                </span>
                <span className="text-[10px] font-extrabold uppercase bg-emerald-950 text-emerald-300 px-1.5 py-0.5 rounded border border-emerald-700/60">
                  LTD
                </span>
              </div>
              <p className="text-[10px] sm:text-[11px] font-medium text-slate-400 tracking-wider uppercase mt-0.5">
                Care Home • Caregiving • Academy • Mobile Health | Akure
              </p>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navItems.map((item) => {
              const isActive = currentPage === item.page;
              return (
                <button
                  key={item.page}
                  onClick={() => handleNavClick(item.page)}
                  className={`px-3 py-2 rounded-md text-xs xl:text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-emerald-950/80 text-emerald-300 font-semibold border-b-2 border-emerald-500'
                      : 'text-slate-300 hover:text-emerald-400 hover:bg-slate-800/60'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Action Buttons */}
          <div className="hidden sm:flex items-center gap-2">
            <button
              onClick={onOpenVoiceAgent}
              className="flex items-center gap-2 bg-rose-600 hover:bg-rose-500 text-white text-xs sm:text-sm font-semibold px-3.5 py-2.5 rounded-lg shadow-md transition-all hover:-translate-y-0.5"
            >
              <Mic className="w-4 h-4 text-white animate-pulse" />
              <span>Talk to Voice Agent</span>
            </button>

            <button
              onClick={() => onOpenBooking()}
              className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-medium px-4 py-2.5 rounded-lg shadow-md transition-all hover:shadow-emerald-900/40 hover:-translate-y-0.5 active:translate-y-0"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Appointment</span>
            </button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={() => onOpenBooking()}
              className="sm:hidden bg-emerald-600 text-white text-xs font-medium px-3 py-1.5 rounded-md flex items-center gap-1"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Book</span>
            </button>
            
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 focus:outline-hidden"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[112px] bg-slate-900 border-b border-slate-800 shadow-2xl max-h-[calc(100vh-120px)] overflow-y-auto z-50 text-slate-200">
          <div className="p-4 space-y-1">
            <div className="p-3 mb-2 rounded-lg bg-emerald-950/70 border border-emerald-800/60 flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-emerald-300">Healthopedia Akure Care Helpline</p>
                <p className="text-xs text-emerald-400">{COMPANY_INFO.primaryPhone}</p>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenVoiceAgent();
                  }}
                  className="bg-rose-600 text-white text-xs px-2.5 py-1.5 rounded-md font-semibold flex items-center gap-1"
                >
                  <Mic className="w-3.5 h-3.5 animate-pulse" />
                  <span>Voice</span>
                </button>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenAiAssistant();
                  }}
                  className="bg-emerald-600 text-white text-xs px-2.5 py-1.5 rounded-md font-medium flex items-center gap-1"
                >
                  <Bot className="w-3.5 h-3.5" />
                  <span>Chat</span>
                </button>
              </div>
            </div>

            {navItems.map((item) => {
              const isActive = currentPage === item.page;
              return (
                <button
                  key={item.page}
                  onClick={() => handleNavClick(item.page)}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-emerald-600 text-white font-semibold'
                      : 'text-slate-300 hover:bg-slate-800/80'
                  }`}
                >
                  <span>{item.label}</span>
                  <ChevronRight className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-500'}`} />
                </button>
              );
            })}

            <div className="pt-4 border-t border-slate-800 flex flex-col gap-2">
              <button
                onClick={() => {
                  onOpenBooking();
                  setMobileMenuOpen(false);
                }}
                className="w-full bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold py-3 rounded-lg flex items-center justify-center gap-2 shadow-sm"
              >
                <Calendar className="w-4 h-4" />
                <span>Book Service / Consultation</span>
              </button>

              <a
                href={COMPANY_INFO.socials.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-slate-800 text-emerald-400 border border-slate-700 text-sm font-medium py-2.5 rounded-lg flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
