import React from 'react';
import { NavPage } from '../types';
import { COMPANY_INFO } from '../data/mockData';
import { 
  Heart, 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  ShieldCheck, 
  MessageCircle, 
  Facebook, 
  Instagram, 
  Linkedin,
  ArrowUp,
  Calendar,
  GraduationCap
} from 'lucide-react';

interface FooterProps {
  onNavigate: (page: NavPage) => void;
  onOpenBooking: (initialCategory?: string) => void;
  onOpenAiAssistant: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onOpenBooking,
  onOpenAiAssistant
}) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Emergency CTA Box */}
        <div className="mb-12 bg-gradient-to-r from-emerald-900 via-teal-900 to-slate-900 rounded-2xl p-6 md:p-8 border border-emerald-700/50 shadow-xl flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-semibold border border-emerald-500/30">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>24/7 Akure Care Response Line</span>
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-white">
              Need Urgent In-Home Caregiver or Elderly Support in Akure?
            </h3>
            <p className="text-sm text-emerald-100/80 max-w-2xl">
              Our clinical care directors and registered nurses are standing by to organize home assessments, post-op care, or mobile healthcare visits.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={`tel:${COMPANY_INFO.primaryPhone.replace(/\s+/g, '')}`}
              className="bg-emerald-500 hover:bg-emerald-400 text-white font-semibold px-5 py-3 rounded-xl text-sm transition-all shadow-md flex items-center gap-2"
            >
              <Phone className="w-4 h-4" />
              <span>Call {COMPANY_INFO.primaryPhone}</span>
            </a>

            <button
              onClick={() => onOpenBooking()}
              className="bg-white hover:bg-emerald-50 text-slate-900 font-semibold px-5 py-3 rounded-xl text-sm transition-all shadow-md flex items-center gap-2"
            >
              <Calendar className="w-4 h-4 text-emerald-700" />
              <span>Book Appointment</span>
            </button>
          </div>
        </div>

        {/* Footer Navigation Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          
          {/* Col 1: About & Logo */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center text-white font-bold text-xl shadow-md">
                <Heart className="w-6 h-6 fill-white/20" />
              </div>
              <div>
                <span className="font-bold text-lg text-white block leading-tight">
                  Healthopedia <span className="text-emerald-400">Home Care</span>
                </span>
                <span className="text-[10px] font-semibold text-emerald-400 uppercase tracking-widest">
                  LTD • Akure, Ondo State
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              {COMPANY_INFO.shortAbout}
            </p>

            <div className="pt-2">
              <p className="text-xs font-semibold text-white uppercase tracking-wider mb-2">Connect With Us</p>
              <div className="flex items-center gap-2">
                <a
                  href={COMPANY_INFO.socials.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-emerald-600 text-slate-300 hover:text-white flex items-center justify-center transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook className="w-4 h-4" />
                </a>
                <a
                  href={COMPANY_INFO.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-emerald-600 text-slate-300 hover:text-white flex items-center justify-center transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href={COMPANY_INFO.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-emerald-600 text-slate-300 hover:text-white flex items-center justify-center transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href={COMPANY_INFO.socials.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-lg bg-emerald-700 hover:bg-emerald-600 text-white flex items-center justify-center transition-colors"
                  aria-label="WhatsApp"
                >
                  <MessageCircle className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Col 2: Core Services */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider border-b border-slate-800 pb-2">
              Core Services
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <button 
                  onClick={() => { onNavigate('services'); onOpenBooking('elderly-care'); }} 
                  className="hover:text-emerald-400 transition-colors text-left"
                >
                  Elderly & Nursing Care Home
                </button>
              </li>
              <li>
                <button 
                  onClick={() => { onNavigate('services'); onOpenBooking('caregiving'); }} 
                  className="hover:text-emerald-400 transition-colors text-left"
                >
                  In-Home Caregiving & Companion Care
                </button>
              </li>
              <li>
                <button 
                  onClick={() => { onNavigate('services'); onOpenBooking('caregiving'); }} 
                  className="hover:text-emerald-400 transition-colors text-left"
                >
                  Post-Operative & Stroke Recovery
                </button>
              </li>
              <li>
                <button 
                  onClick={() => { onNavigate('academy'); }} 
                  className="hover:text-emerald-400 transition-colors text-left"
                >
                  Caregiver Certification Academy
                </button>
              </li>
              <li>
                <button 
                  onClick={() => { onNavigate('mobile-health'); }} 
                  className="hover:text-emerald-400 transition-colors text-left"
                >
                  Mobile Lab Diagnostics
                </button>
              </li>
              <li>
                <button 
                  onClick={() => { onNavigate('mobile-health'); }} 
                  className="hover:text-emerald-400 transition-colors text-left"
                >
                  Home Dental Hygiene & Drug Delivery
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Quick Navigation */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider border-b border-slate-800 pb-2">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><button onClick={() => onNavigate('home')} className="hover:text-emerald-400 transition-colors">Home</button></li>
              <li><button onClick={() => onNavigate('about')} className="hover:text-emerald-400 transition-colors">About Us</button></li>
              <li><button onClick={() => onNavigate('academy')} className="hover:text-emerald-400 transition-colors">Caregiving Academy</button></li>
              <li><button onClick={() => onNavigate('gallery')} className="hover:text-emerald-400 transition-colors">Photo Gallery</button></li>
              <li><button onClick={() => onNavigate('testimonials')} className="hover:text-emerald-400 transition-colors">Client Testimonials</button></li>
              <li><button onClick={() => onNavigate('blog')} className="hover:text-emerald-400 transition-colors">Health Tips & Blog</button></li>
              <li><button onClick={() => onNavigate('faq')} className="hover:text-emerald-400 transition-colors">Frequently Asked Questions</button></li>
              <li><button onClick={() => onNavigate('contact')} className="hover:text-emerald-400 transition-colors">Contact Us</button></li>
            </ul>
          </div>

          {/* Col 4: Akure Address & Contact */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider border-b border-slate-800 pb-2">
              Akure Office & Contact
            </h4>
            <ul className="space-y-3 text-xs text-slate-400">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>{COMPANY_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <a href={`tel:${COMPANY_INFO.primaryPhone}`} className="hover:text-white">
                  {COMPANY_INFO.primaryPhone}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
                <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-white">
                  {COMPANY_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-2 pt-1 border-t border-slate-800">
                <Clock className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>{COMPANY_INFO.operatingHours}</span>
              </li>
            </ul>

            <button
              onClick={onOpenAiAssistant}
              className="w-full mt-3 bg-slate-800 hover:bg-slate-700 text-emerald-400 text-xs font-semibold py-2 px-3 rounded-lg border border-slate-700 flex items-center justify-center gap-2 transition-colors"
            >
              <span>Consult AI Healthcare Assistant</span>
            </button>
          </div>

        </div>

        {/* Bottom Bar & Copyright */}
        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p className="text-center md:text-left">
            © {new Date().getFullYear()} {COMPANY_INFO.name}. All Rights Reserved. Akure, Ondo State, Nigeria.
          </p>

          <p className="text-center text-[11px] text-slate-500 max-w-md">
            Disclaimer: Healthopedia Home Care LTD provides certified caregiving, residential elder care, and mobile health services.
          </p>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-slate-400 hover:text-emerald-400 transition-colors"
          >
            <span>Back to top</span>
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

      </div>
    </footer>
  );
};
