import React, { useState } from 'react';
import { NavPage } from '../types';
import { COMPANY_INFO, CORE_SERVICES, TESTIMONIALS, WHY_CHOOSE_US } from '../data/mockData';
import { 
  Heart, 
  ShieldCheck, 
  Clock, 
  Award, 
  Users, 
  Calendar, 
  ArrowRight, 
  CheckCircle2, 
  Star, 
  MessageCircle, 
  Phone, 
  GraduationCap, 
  Stethoscope, 
  Home as HomeIcon, 
  ChevronRight,
  Sparkles,
  Search,
  MapPin,
  Mic
} from 'lucide-react';
import { MapComponent } from '../components/MapComponent';

interface HomePageProps {
  onNavigate: (page: NavPage) => void;
  onOpenBooking: (initialCategory?: string) => void;
  onOpenAiAssistant: () => void;
  onOpenVoiceAgent?: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onOpenBooking,
  onOpenAiAssistant,
  onOpenVoiceAgent
}) => {
  // Interactive Care Estimator State
  const [selectedNeed, setSelectedNeed] = useState<string>('elderly-residential');
  const [needDuration, setNeedDuration] = useState<string>('fulltime');

  const getRecommendedPlan = () => {
    if (selectedNeed === 'elderly-residential') {
      return {
        title: "24/7 Elderly Nursing Care Home Stay in Akure",
        desc: "Full residential care stay with 24/7 registered nursing supervision, customized meals, physical therapy, and emergency monitoring.",
        category: "elderly-care"
      };
    } else if (selectedNeed === 'in-home-caregiver') {
      return {
        title: "In-Home Professional Caregiver (Live-In or Shift)",
        desc: "Certified caregiver assigned to your residence in Akure for daily hygiene, meal prep, medication schedule compliance, and companion care.",
        category: "caregiving"
      };
    } else if (selectedNeed === 'post-op') {
      return {
        title: "Post-Operative & Rehabilitation Nursing Care",
        desc: "Specialized wound care, physio assistance, and vital signs surveillance for surgical recovery at home or in our care facility.",
        category: "caregiving"
      };
    } else if (selectedNeed === 'mobile-lab') {
      return {
        title: "Mobile Lab Diagnostics & In-Home Dental Check",
        desc: "Painless doorstep phlebotomy and dental inspection at your home in Akure with quick digital results.",
        category: "mobile-healthcare"
      };
    } else {
      return {
        title: "Healthopedia Caregiver Certification Academy",
        desc: "Practical and theoretical training courses for aspiring professional caregivers and nursing assistants.",
        category: "academy"
      };
    }
  };

  const recPlan = getRecommendedPlan();

  return (
    <div className="space-y-16 pb-12">
      
      {/* HERO SECTION */}
      <section className="relative bg-gradient-to-br from-emerald-900 via-teal-900 to-slate-900 text-white overflow-hidden py-16 md:py-24">
        {/* Background glow effects */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Hero Text */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-500/30 shadow-xs">
                <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                <span>AKURE, ONDO STATE PREMIER HEALTHCARE PROVIDER</span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-tight text-white">
                Compassionate Care, <span className="text-emerald-400">Dignified Living</span> & Professional Healthcare in Akure
              </h1>

              <div className="p-3 bg-emerald-950/60 rounded-xl border border-emerald-700/50 text-xs sm:text-sm text-emerald-200 font-medium tracking-wide">
                {COMPANY_INFO.tagline}
              </div>

              <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Healthopedia Home Care LTD provides compassionate 24/7 elderly nursing home care, certified in-home caregivers, professional caregiver academy training, and doorstep mobile healthcare across Akure and Ondo State.
              </p>

              {/* Action buttons */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
                <button
                  onClick={() => onOpenBooking('elderly-care')}
                  className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm px-5 py-3 rounded-xl transition-all shadow-lg hover:shadow-emerald-500/25 flex items-center gap-2"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book Care Services</span>
                </button>

                {onOpenVoiceAgent && (
                  <button
                    onClick={onOpenVoiceAgent}
                    className="bg-rose-600 hover:bg-rose-500 text-white font-bold text-sm px-5 py-3 rounded-xl transition-all shadow-lg hover:shadow-rose-600/30 flex items-center gap-2 animate-bounce"
                  >
                    <Mic className="w-4 h-4 text-white" />
                    <span>Talk to Voice Nurse</span>
                  </button>
                )}

                <button
                  onClick={() => onNavigate('academy')}
                  className="bg-white/10 hover:bg-white/20 text-white font-semibold text-sm px-4 py-3 rounded-xl border border-white/20 transition-all flex items-center gap-2"
                >
                  <GraduationCap className="w-4 h-4 text-emerald-300" />
                  <span>Caregiving Academy</span>
                </button>
              </div>

              {/* Quick Trust Highlights */}
              <div className="pt-6 border-t border-emerald-800/80 grid grid-cols-3 gap-4 text-center lg:text-left">
                <div>
                  <p className="text-xl sm:text-2xl font-extrabold text-emerald-400">100%</p>
                  <p className="text-[11px] text-slate-300 font-medium">Vetted Caregivers</p>
                </div>
                <div>
                  <p className="text-xl sm:text-2xl font-extrabold text-emerald-400">24/7</p>
                  <p className="text-[11px] text-slate-300 font-medium">Nursing & Emergency</p>
                </div>
                <div>
                  <p className="text-xl sm:text-2xl font-extrabold text-emerald-400">500+</p>
                  <p className="text-[11px] text-slate-300 font-medium">Families Supported</p>
                </div>
              </div>

            </div>

            {/* Hero Image Frame */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div className="absolute -inset-1.5 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-3xl blur-md opacity-50"></div>
                
                <div className="relative rounded-3xl overflow-hidden shadow-2xl border-2 border-emerald-500/30 bg-slate-800">
                  <img
                    src={COMPANY_INFO.heroImage}
                    alt="Healthopedia Caregiver assisting elderly client in Akure"
                    className="w-full h-80 sm:h-96 object-cover"
                    referrerPolicy="no-referrer"
                  />

                  {/* Floating Badge */}
                  <div className="absolute bottom-4 left-4 right-4 bg-slate-900/90 backdrop-blur-md p-4 rounded-2xl border border-emerald-500/30 text-white text-xs space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-emerald-400 flex items-center gap-1">
                        <ShieldCheck className="w-4 h-4 text-emerald-400" />
                        Registered Health Provider
                      </span>
                      <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full border border-emerald-500/30">
                        Akure, Ondo State
                      </span>
                    </div>
                    <p className="text-slate-300 text-[11px]">
                      "Promoting dignity, independence, and peace of mind for senior citizens and families."
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* COMPANY INTRODUCTION & MISSION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 rounded-3xl p-8 md:p-12 shadow-xl border border-slate-800 text-slate-100">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            <div className="lg:col-span-6 space-y-5">
              <span className="text-xs font-bold text-emerald-300 uppercase tracking-widest bg-emerald-950 px-3 py-1 rounded-full border border-emerald-800">
                ABOUT HEALTHOPEDIA HOME CARE LTD
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                Dedicated to Improving the Quality of Life for Seniors & Families in Akure
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                Healthopedia Home Care LTD was established in Akure, Ondo State to bridge the critical gap in elderly home care, post-operative rehabilitation, and professional caregiving education.
              </p>
              <p className="text-sm text-slate-300 leading-relaxed">
                Whether you need full-time residential nursing care in our secure Akure facility, an in-home caregiver for aged parents, accredited caregiving training, or mobile laboratory checkups, we deliver compassionate, world-class healthcare right to your family.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="flex items-start gap-2 text-xs font-semibold text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Licensed Clinical Care Staff</span>
                </div>
                <div className="flex items-start gap-2 text-xs font-semibold text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>24/7 Vital Signs Surveillance</span>
                </div>
                <div className="flex items-start gap-2 text-xs font-semibold text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Diaspora Family Care Portal</span>
                </div>
                <div className="flex items-start gap-2 text-xs font-semibold text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Mobile Lab & Drug Delivery</span>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center gap-2 text-emerald-400 font-bold text-sm hover:text-emerald-300 transition-colors"
                >
                  <span>Learn More About Our Mission & Team</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              {WHY_CHOOSE_US.map((item, idx) => (
                <div key={idx} className="p-5 rounded-2xl bg-slate-800/80 border border-slate-700/80 hover:border-emerald-500/50 hover:shadow-md transition-all">
                  <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center mb-3 shadow-xs">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <h4 className="font-bold text-sm text-white mb-1">{item.title}</h4>
                  <p className="text-xs text-slate-300 leading-snug">{item.description}</p>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* CORE SERVICES HIGHLIGHT SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <span className="text-xs font-bold text-emerald-300 uppercase tracking-widest bg-emerald-950 px-3 py-1 rounded-full border border-emerald-800">
            OUR CORE SERVICES
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            Comprehensive Healthcare & Caregiving Solutions in Akure
          </h2>
          <p className="text-sm text-slate-300">
            Four specialized pillars designed to ensure health, dignity, professional training, and convenience for your loved ones.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {CORE_SERVICES.map((service) => (
            <div
              key={service.id}
              className="bg-slate-900 rounded-3xl border border-slate-800 overflow-hidden shadow-sm hover:shadow-xl hover:border-emerald-500/50 transition-all duration-300 flex flex-col group hover:-translate-y-1 text-slate-100"
            >
              <div className="relative h-48 overflow-hidden bg-slate-950">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent"></div>
                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <span className="text-[10px] font-bold uppercase tracking-wider bg-emerald-600 text-white px-2 py-0.5 rounded">
                    Akure Service
                  </span>
                  <h3 className="font-bold text-base mt-1 line-clamp-1">{service.title}</h3>
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <p className="text-xs text-slate-300 leading-relaxed line-clamp-3">
                  {service.shortDescription}
                </p>

                <ul className="space-y-1.5 text-xs text-slate-300 border-t border-slate-800 pt-3">
                  {service.highlights.slice(0, 3).map((hl, i) => (
                    <li key={i} className="flex items-start gap-1.5 text-[11px]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span className="line-clamp-1">{hl}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-2 flex items-center justify-between gap-2 border-t border-slate-800">
                  <button
                    onClick={() => {
                      if (service.category === 'academy') onNavigate('academy');
                      else if (service.category === 'mobile-healthcare') onNavigate('mobile-health');
                      else onNavigate('services');
                    }}
                    className="text-xs font-bold text-emerald-400 hover:text-emerald-300 flex items-center gap-1"
                  >
                    <span>View Details</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => onOpenBooking(service.category)}
                    className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors"
                  >
                    Book
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* INTERACTIVE CAREGIVER MATCHING & QUOTE ASSISTANT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 rounded-3xl p-8 md:p-12 text-white shadow-2xl border border-slate-800">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-5 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950 text-emerald-300 text-xs font-bold border border-emerald-800">
                <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                <span>INTERACTIVE CARE ASSISTANT</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                Find the Right Care Plan for Your Loved One in Akure
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Select your family's specific care requirements below to view instant recommendations tailored to senior citizens, post-op recovery, or mobile health visits in Akure.
              </p>

              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
                <p className="text-xs font-bold text-emerald-400">Why Families Trust Healthopedia:</p>
                <p className="text-xs text-slate-300">
                  Every care recommendation includes personalized medical assessment by registered nurses in Akure before care initiation.
                </p>
              </div>
            </div>

            {/* Selector Widget */}
            <div className="lg:col-span-7 bg-slate-950 text-slate-100 p-6 md:p-8 rounded-3xl border border-slate-800 shadow-xl space-y-5">
              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                  1. What type of support is required?
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  {[
                    { id: 'elderly-residential', label: '24/7 Nursing Care Home Stay' },
                    { id: 'in-home-caregiver', label: 'In-Home Caregiver at Residence' },
                    { id: 'post-op', label: 'Post-Surgery / Stroke Recovery' },
                    { id: 'mobile-lab', label: 'Mobile Lab / Home Dental Visit' },
                    { id: 'academy-train', label: 'Caregiver Certification Course' }
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      onClick={() => setSelectedNeed(opt.id)}
                      className={`p-3 rounded-xl border text-left font-semibold transition-all ${
                        selectedNeed === opt.id
                          ? 'bg-emerald-600 text-white border-emerald-500 shadow-sm'
                          : 'bg-slate-900 text-slate-300 border-slate-800 hover:bg-slate-800'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Recommendation Card */}
              <div className="p-5 rounded-2xl bg-emerald-950/80 border border-emerald-800 space-y-2">
                <span className="text-[10px] font-extrabold uppercase text-emerald-300 bg-emerald-900/80 px-2.5 py-0.5 rounded border border-emerald-700/60">
                  RECOMMENDED CARE MATCH
                </span>
                <h4 className="font-bold text-base text-white">{recPlan.title}</h4>
                <p className="text-xs text-emerald-200/90 leading-relaxed">{recPlan.desc}</p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <button
                  onClick={onOpenAiAssistant}
                  className="text-xs font-bold text-emerald-400 hover:text-emerald-300 flex items-center gap-1"
                >
                  <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Ask AI Assistant for Advice</span>
                </button>

                <button
                  onClick={() => onOpenBooking(recPlan.category)}
                  className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold px-5 py-3 rounded-xl transition-all shadow-md flex items-center gap-2"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book This Recommended Care Plan</span>
                </button>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* CAREGIVING ACADEMY HIGHLIGHT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 rounded-3xl border border-slate-800 overflow-hidden shadow-lg text-slate-100">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            
            <div className="lg:col-span-6 p-8 md:p-12 space-y-5">
              <span className="text-xs font-bold text-emerald-300 uppercase tracking-widest bg-emerald-950 px-3 py-1 rounded-full border border-emerald-800">
                HEALTHOPEDIA ACADEMY • AKURE
              </span>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                Become a Certified Professional Caregiver
              </h2>

              <p className="text-sm text-slate-300 leading-relaxed">
                Gain hands-on clinical skills, emergency CPR certification, dementia care expertise, and practical hospital internship experience at our modern academy in Akure.
              </p>

              <div className="space-y-2.5">
                <div className="flex items-center gap-2.5 text-xs font-semibold text-slate-200">
                  <div className="w-5 h-5 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-800 flex items-center justify-center shrink-0">✓</div>
                  <span>Practical Clinical Simulation Skills Lab in Akure</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs font-semibold text-slate-200">
                  <div className="w-5 h-5 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-800 flex items-center justify-center shrink-0">✓</div>
                  <span>Flexible Weekday & Weekend Cohort Schedules</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs font-semibold text-slate-200">
                  <div className="w-5 h-5 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-800 flex items-center justify-center shrink-0">✓</div>
                  <span>Job Placement Opportunities & International Standards</span>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <button
                  onClick={() => onNavigate('academy')}
                  className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm px-6 py-3 rounded-xl transition-all shadow-md flex items-center gap-2"
                >
                  <GraduationCap className="w-4 h-4" />
                  <span>View Courses & Register Online</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 relative h-72 sm:h-96 lg:h-full bg-slate-950">
              <img
                src={CORE_SERVICES[2].image}
                alt="Caregiver Academy Students in Class"
                className="w-full h-full object-cover opacity-85"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6 text-white text-xs space-y-1">
                <p className="font-bold text-sm text-emerald-400">Enrollment Open for Upcoming Cohort</p>
                <p className="text-slate-300">Classes held at Careline Avenue, Off Oba Ile Road, Akure.</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* TESTIMONIALS SLIDER / GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <span className="text-xs font-bold text-emerald-300 uppercase tracking-widest bg-emerald-950 px-3 py-1 rounded-full border border-emerald-800">
            REAL STORIES FROM FAMILIES
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            Trusted by Families in Akure & Diaspora Relatives
          </h2>
          <p className="text-sm text-slate-300">
            Read how Healthopedia Home Care LTD brings peace of mind, dignity, and recovery to senior citizens and their loved ones.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {TESTIMONIALS.map((test) => (
            <div
              key={test.id}
              className="bg-slate-900 rounded-3xl p-6 md:p-8 border border-slate-800 shadow-sm hover:shadow-lg transition-all space-y-4 flex flex-col justify-between text-slate-100"
            >
              <div className="space-y-3">
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(test.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>

                <p className="text-xs sm:text-sm text-slate-200 italic leading-relaxed">
                  "{test.quote}"
                </p>

                <p className="text-xs text-slate-400 leading-normal line-clamp-3">
                  {test.fullStory}
                </p>
              </div>

              <div className="flex items-center gap-3 pt-3 border-t border-slate-800">
                <img
                  src={test.avatar}
                  alt={test.clientName}
                  className="w-10 h-10 rounded-full object-cover border border-emerald-800"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-bold text-xs text-white">{test.clientName}</h4>
                  <p className="text-[11px] text-emerald-400 font-semibold">{test.relationship}</p>
                  <p className="text-[10px] text-slate-500">{test.location} • {test.serviceCategory}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <button
            onClick={() => onNavigate('testimonials')}
            className="inline-flex items-center gap-2 text-xs font-bold text-emerald-400 hover:text-emerald-300"
          >
            <span>Read More Family Testimonials & Reviews</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* MAP & LOCATION SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <MapComponent />
      </section>

      {/* FINAL QUICK BOOKING CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-emerald-800 via-teal-800 to-cyan-900 rounded-3xl p-8 md:p-12 text-white text-center space-y-6 shadow-xl">
          <h2 className="text-2xl md:text-4xl font-extrabold max-w-2xl mx-auto">
            Ready to Give Your Loved Ones the Exceptional Care They Deserve?
          </h2>
          <p className="text-xs sm:text-sm text-emerald-100 max-w-xl mx-auto">
            Contact our Akure clinical care directors today to schedule a home consultation, book mobile laboratory tests, or enroll in the Caregiving Academy.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <button
              onClick={() => onOpenBooking()}
              className="bg-white hover:bg-emerald-50 text-slate-900 font-bold text-xs sm:text-sm px-6 py-3.5 rounded-xl shadow-lg transition-all flex items-center gap-2"
            >
              <Calendar className="w-4 h-4 text-emerald-700" />
              <span>Book Appointment Now</span>
            </button>

            <a
              href={COMPANY_INFO.socials.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-emerald-500 hover:bg-emerald-400 text-white font-bold text-xs sm:text-sm px-6 py-3.5 rounded-xl shadow-lg transition-all flex items-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

    </div>
  );
};
