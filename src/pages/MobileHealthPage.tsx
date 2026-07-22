import React from 'react';
import { MOBILE_SERVICES, COMPANY_INFO } from '../data/mockData';
import { Stethoscope, CheckCircle2, Calendar, Phone, ArrowRight, ShieldCheck, Pill, Smile, FlaskConical, Clock } from 'lucide-react';

interface MobileHealthPageProps {
  onOpenBooking: (initialCategory?: string) => void;
}

export const MobileHealthPage: React.FC<MobileHealthPageProps> = ({ onOpenBooking }) => {
  return (
    <div className="space-y-12 pb-12">
      
      {/* Hero Header */}
      <section className="bg-gradient-to-r from-emerald-900 via-teal-900 to-slate-900 text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center space-y-4">
          <span className="text-xs font-bold text-emerald-300 uppercase tracking-widest bg-emerald-800/60 px-3.5 py-1.5 rounded-full border border-emerald-600/40">
            MOBILE HEALTHCARE SERVICES • AKURE
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Clinical Care & Diagnostics Brought Directly to Your Home
          </h1>
          <p className="text-xs sm:text-base text-slate-200 max-w-2xl mx-auto leading-relaxed">
            Skip long hospital queues in Akure. Our mobile laboratory technologists, home dental hygienists, and pharmacists deliver clinical care right to your doorstep.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {MOBILE_SERVICES.map((srv) => (
          <div key={srv.id} className="bg-slate-900 rounded-3xl border border-slate-800 p-8 md:p-12 shadow-lg space-y-8 text-slate-100">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              <div className="lg:col-span-7 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950 border border-emerald-800 text-emerald-300 text-xs font-bold">
                  <Stethoscope className="w-4 h-4 text-emerald-400" />
                  <span>DOORSTEP HEALTHCARE IN AKURE</span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-extrabold text-white">{srv.title}</h2>
                <p className="text-sm text-slate-300 leading-relaxed">{srv.description}</p>

                <div className="space-y-2 pt-2">
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">Popular Offerings:</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300">
                    {srv.popularOfferings.map((po, i) => (
                      <div key={i} className="flex items-start gap-1.5 bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{po}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-3">
                  <button
                    onClick={() => onOpenBooking('mobile-healthcare')}
                    className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm px-6 py-3 rounded-xl transition-all shadow-md flex items-center gap-2"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Schedule In-Home Mobile Visit</span>
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-3xl overflow-hidden shadow-xl border border-slate-800">
                  <img
                    src={srv.image}
                    alt={srv.title}
                    className="w-full h-80 object-cover opacity-90"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>

            </div>

            {/* Steps & Benefits */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-slate-800">
              <div className="p-5 rounded-2xl bg-emerald-950/70 border border-emerald-800 space-y-2 text-slate-100">
                <h4 className="text-xs font-bold text-emerald-300 uppercase tracking-wider">Key Benefits:</h4>
                <ul className="space-y-1 text-xs text-emerald-200">
                  {srv.keyBenefits.map((kb, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <span className="text-emerald-400 font-bold">✓</span>
                      <span>{kb}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 text-white space-y-2 shadow-md">
                <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider">How It Works:</h4>
                <ol className="space-y-1.5 text-xs text-slate-300">
                  {srv.processSteps.map((ps, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="w-4 h-4 rounded-full bg-emerald-600 text-white text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                        {i + 1}
                      </span>
                      <span>{ps}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

          </div>
        ))}
      </section>

    </div>
  );
};
