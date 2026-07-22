import React from 'react';
import { NavPage } from '../types';
import { COMPANY_INFO, WHY_CHOOSE_US } from '../data/mockData';
import { ShieldCheck, Heart, Award, Users, CheckCircle2, MapPin, Phone, Calendar, ArrowRight, Clock, Star } from 'lucide-react';

interface AboutPageProps {
  onNavigate: (page: NavPage) => void;
  onOpenBooking: (initialCategory?: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate, onOpenBooking }) => {
  const leadershipTeam = [
    {
      name: "Dr. O. Babalola, MD",
      role: "Medical Director & Co-Founder",
      bio: "Over 18 years of clinical experience in geriatrics and family medicine in Nigeria and West Africa.",
      avatar: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=300&q=80"
    },
    {
      name: "Mrs. Grace Oladipo, RN",
      role: "Head of Nursing & Care Services",
      bio: "Registered Nurse specializing in elderly residential care, stroke rehabilitation, and infection control.",
      avatar: "https://images.unsplash.com/photo-1594824813566-7885a3977336?auto=format&fit=crop&w=300&q=80"
    },
    {
      name: "Pharmacist K. Adeleke",
      role: "Head of Mobile Healthcare & Quality Control",
      bio: "Oversees mobile phlebotomy, authentic medication supply chain, and in-home diagnostic operations.",
      avatar: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=300&q=80"
    }
  ];

  return (
    <div className="space-y-12 pb-12">
      
      {/* Page Header */}
      <section className="bg-gradient-to-r from-emerald-900 via-teal-900 to-slate-900 text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center space-y-4">
          <span className="text-xs font-bold text-emerald-300 uppercase tracking-widest bg-emerald-800/60 px-3.5 py-1.5 rounded-full border border-emerald-600/40">
            ABOUT HEALTHOPEDIA HOME CARE LTD
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Pioneering Compassionate Elderly Care & Health Training in Ondo State
          </h1>
          <p className="text-xs sm:text-base text-slate-200 max-w-2xl mx-auto leading-relaxed">
            Delivering dignified residential care, professional in-home caregiving, accredited caregiver education, and mobile healthcare directly to families across Akure.
          </p>
        </div>
      </section>

      {/* Main Story & Values */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 rounded-3xl p-8 md:p-12 border border-slate-800 shadow-xl text-slate-100">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            <div className="lg:col-span-6 space-y-5">
              <span className="text-xs font-bold text-emerald-300 uppercase tracking-widest bg-emerald-950 px-3 py-1 rounded-full border border-emerald-800">
                OUR FOUNDING VISION
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                Restoring Dignity, Comfort & Peace of Mind for Aged Loved Ones
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                Healthopedia Home Care LTD was founded in Akure, Ondo State with a singular mission: to ensure senior citizens, recovering patients, and individuals needing specialized care receive royal treatment in a safe, hygienic, and warm environment.
              </p>
              <p className="text-sm text-slate-300 leading-relaxed">
                We recognize that families in Akure and children living abroad (in the UK, US, Canada, Lagos, etc.) often face anxiety managing aged parents' health from afar. Our transparent digital care updates, 24/7 nursing supervision, and mobile health services provide absolute reassurance.
              </p>

              <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-2">
                <h4 className="font-bold text-xs text-emerald-400 uppercase tracking-wider">Our Core Values:</h4>
                <div className="grid grid-cols-2 gap-2 text-xs font-semibold text-slate-200">
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>Compassion & Empathy</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>Clinical Excellence</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>Integrity & Respect</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>Continuous Training</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative rounded-3xl overflow-hidden shadow-xl border border-slate-800">
                <img
                  src={COMPANY_INFO.heroImage}
                  alt="Healthopedia Nursing Team in Akure"
                  className="w-full h-80 sm:h-96 object-cover opacity-90"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4 text-white text-xs space-y-1">
                  <p className="font-bold text-sm text-emerald-400">Akure Care & Training Center</p>
                  <p className="text-slate-300 text-[11px]">{COMPANY_INFO.address}</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* LEADERSHIP & CLINICAL DIRECTORS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto space-y-2 mb-10">
          <span className="text-xs font-bold text-emerald-300 uppercase tracking-widest bg-emerald-950 px-3 py-1 rounded-full border border-emerald-800">
            CLINICAL LEADERSHIP
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            Guided by Experienced Healthcare Professionals
          </h2>
          <p className="text-xs sm:text-sm text-slate-300">
            Our medical director, registered nurses, and academy trainers bring decades of clinical excellence to Akure.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {leadershipTeam.map((leader, idx) => (
            <div key={idx} className="bg-slate-900 rounded-3xl border border-slate-800 p-6 shadow-xs hover:shadow-md transition-all text-center space-y-3 text-slate-100">
              <img
                src={leader.avatar}
                alt={leader.name}
                className="w-24 h-24 rounded-full mx-auto object-cover border-2 border-emerald-500 shadow-md"
                referrerPolicy="no-referrer"
              />
              <div>
                <h3 className="font-bold text-base text-white">{leader.name}</h3>
                <p className="text-xs text-emerald-400 font-semibold">{leader.role}</p>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                {leader.bio}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* WHY CHOOSE US GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 text-white rounded-3xl p-8 md:p-12 shadow-xl space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              Why Choose Healthopedia Home Care LTD in Akure?
            </h2>
            <p className="text-xs sm:text-sm text-slate-300">
              We stand apart through rigorous staff vetting, 24/7 nursing supervision, and genuine African hospitality.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_CHOOSE_US.map((item, idx) => (
              <div key={idx} className="p-5 rounded-2xl bg-slate-800 border border-slate-700 space-y-2">
                <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-bold">
                  ✓
                </div>
                <h4 className="font-bold text-sm text-white">{item.title}</h4>
                <p className="text-xs text-slate-300 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>

          <div className="text-center pt-4">
            <button
              onClick={() => onOpenBooking()}
              className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs sm:text-sm px-6 py-3 rounded-xl transition-all shadow-md inline-flex items-center gap-2"
            >
              <Calendar className="w-4 h-4" />
              <span>Schedule a Tour or In-Home Consultation</span>
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
