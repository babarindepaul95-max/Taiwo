import React, { useState } from 'react';
import { NavPage, ServiceCategory } from '../types';
import { CORE_SERVICES, COMPANY_INFO } from '../data/mockData';
import { 
  CheckCircle2, 
  Calendar, 
  ArrowRight, 
  ShieldCheck, 
  Heart, 
  Home as HomeIcon, 
  GraduationCap, 
  Stethoscope, 
  Phone, 
  Clock, 
  Users 
} from 'lucide-react';

interface ServicesPageProps {
  onNavigate: (page: NavPage) => void;
  onOpenBooking: (initialCategory?: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ onNavigate, onOpenBooking }) => {
  const [activeTab, setActiveTab] = useState<ServiceCategory>('elderly-care');

  const selectedService = CORE_SERVICES.find(s => s.category === activeTab) || CORE_SERVICES[0];

  return (
    <div className="space-y-12 pb-12">
      
      {/* Header */}
      <section className="bg-gradient-to-r from-emerald-900 via-teal-900 to-slate-900 text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center space-y-4">
          <span className="text-xs font-bold text-emerald-300 uppercase tracking-widest bg-emerald-800/60 px-3.5 py-1.5 rounded-full border border-emerald-600/40">
            OUR COMPREHENSIVE CARE SERVICES
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Tailored Healthcare & Caregiving Plans in Akure
          </h1>
          <p className="text-xs sm:text-base text-slate-200 max-w-2xl mx-auto leading-relaxed">
            Explore our specialized elderly nursing care home, in-home professional caregivers, caregiving academy, and mobile healthcare diagnostics.
          </p>
        </div>
      </section>

      {/* Services Tabs Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex overflow-x-auto gap-2 p-2 bg-slate-900 rounded-2xl border border-slate-800 scrollbar-none">
          {CORE_SERVICES.map((srv) => {
            const isActive = activeTab === srv.category;
            return (
              <button
                key={srv.id}
                onClick={() => setActiveTab(srv.category)}
                className={`flex-1 min-w-[200px] py-3.5 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all text-center flex items-center justify-center gap-2 ${
                  isActive
                    ? 'bg-emerald-600 text-white shadow-md'
                    : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                <span>{srv.title}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Active Service Detailed View */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 rounded-3xl border border-slate-800 p-8 md:p-12 shadow-lg space-y-8 text-slate-100">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            <div className="lg:col-span-7 space-y-5">
              <span className="text-xs font-bold text-emerald-300 uppercase tracking-widest bg-emerald-950 px-3 py-1 rounded-full border border-emerald-800">
                {selectedService.tagline}
              </span>

              <h2 className="text-2xl sm:text-4xl font-extrabold text-white leading-tight">
                {selectedService.title}
              </h2>

              <p className="text-sm text-slate-300 leading-relaxed">
                {selectedService.fullDescription}
              </p>

              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-1 text-xs text-slate-300">
                <span className="font-bold text-white block">Who is this service best suited for?</span>
                <p>{selectedService.targetAudience}</p>
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <button
                  onClick={() => onOpenBooking(selectedService.category)}
                  className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm px-6 py-3.5 rounded-xl transition-all shadow-md flex items-center gap-2"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book This Service in Akure</span>
                </button>

                {selectedService.category === 'academy' && (
                  <button
                    onClick={() => onNavigate('academy')}
                    className="bg-slate-800 hover:bg-slate-700 text-emerald-300 font-bold text-xs sm:text-sm px-5 py-3.5 rounded-xl border border-slate-700 transition-all flex items-center gap-2"
                  >
                    <GraduationCap className="w-4 h-4 text-emerald-400" />
                    <span>View Academy Syllabus</span>
                  </button>
                )}

                {selectedService.category === 'mobile-healthcare' && (
                  <button
                    onClick={() => onNavigate('mobile-health')}
                    className="bg-slate-800 hover:bg-slate-700 text-emerald-300 font-bold text-xs sm:text-sm px-5 py-3.5 rounded-xl border border-slate-700 transition-all flex items-center gap-2"
                  >
                    <Stethoscope className="w-4 h-4 text-emerald-400" />
                    <span>View Mobile Lab Tests</span>
                  </button>
                )}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative rounded-3xl overflow-hidden shadow-xl border border-slate-800">
                <img
                  src={selectedService.image}
                  alt={selectedService.title}
                  className="w-full h-80 sm:h-96 object-cover opacity-90"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4 text-white text-xs space-y-1">
                  <span className="font-bold text-emerald-400">Akure Clinical Team</span>
                  <p className="text-slate-300 text-[11px]">{COMPANY_INFO.address}</p>
                </div>
              </div>
            </div>

          </div>

          {/* Highlights & Features Breakdown */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-slate-800">
            
            <div className="space-y-3">
              <h4 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Key Service Highlights</span>
              </h4>
              <div className="space-y-2">
                {selectedService.highlights.map((hl, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs text-slate-300 bg-slate-950 p-3 rounded-xl border border-slate-800">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{hl}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <Heart className="w-4 h-4 text-emerald-400" />
                <span>Included Care Features</span>
              </h4>
              <div className="space-y-2">
                {selectedService.features.map((ft, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs text-slate-300 bg-emerald-950/60 p-3 rounded-xl border border-emerald-900/80">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{ft}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ALL 4 SERVICES GRID COMPARISON */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto space-y-2 mb-8">
          <h2 className="text-2xl font-bold text-white">Summary of All 4 Major Pillars</h2>
          <p className="text-xs text-slate-400">Select any pillar to book an immediate assessment in Akure.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {CORE_SERVICES.map((srv) => (
            <div key={srv.id} className="bg-slate-900 rounded-2xl p-6 border border-slate-800 shadow-2xs space-y-3 hover:border-emerald-500/50 transition-colors text-slate-100">
              <span className="text-[10px] font-bold text-emerald-300 bg-emerald-950 px-2 py-0.5 rounded uppercase border border-emerald-800">
                {srv.category}
              </span>
              <h3 className="font-bold text-base text-white">{srv.title}</h3>
              <p className="text-xs text-slate-300 line-clamp-3">{srv.shortDescription}</p>
              
              <button
                onClick={() => onOpenBooking(srv.category)}
                className="w-full mt-2 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs py-2 rounded-lg transition-colors"
              >
                Book {srv.title.split(' ')[0]} Care
              </button>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};
