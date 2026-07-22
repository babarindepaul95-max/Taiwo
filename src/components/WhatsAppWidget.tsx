import React, { useState } from 'react';
import { COMPANY_INFO } from '../data/mockData';
import { MessageCircle, X, ChevronRight, Heart, GraduationCap, Stethoscope, Home } from 'lucide-react';

export const WhatsAppWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const whatsappTemplates = [
    {
      title: "Inquire About Elderly Care Home",
      desc: "Residential care & 24/7 nursing stay in Akure",
      icon: Home,
      text: "Hello Healthopedia Home Care LTD! I would like to inquire about admission, pricing, and care plans for your Elderly Nursing Care Home in Akure."
    },
    {
      title: "Request In-Home Caregiver",
      desc: "Live-in or day shift caregiver for parents in Akure",
      icon: Heart,
      text: "Hello Healthopedia! I am looking for a certified in-home caregiver for my loved one in Akure / Ondo State. Please send me details on available caregiving plans."
    },
    {
      title: "Caregiving Academy Admission",
      desc: "Courses, tuition fees, and intake cohorts",
      icon: GraduationCap,
      text: "Hello Healthopedia Academy! I want to register for the Caregiver Certification training in Akure. Please send me course details and admission requirements."
    },
    {
      title: "Mobile Lab Test or Drug Delivery",
      desc: "Sample collection or medication to doorstep",
      icon: Stethoscope,
      text: "Hello Healthopedia Mobile Health! I want to book a mobile lab test / prescription drug delivery at my home address in Akure."
    }
  ];

  const handleOpenWhatsApp = (customText: string) => {
    const encodedText = encodeURIComponent(customText);
    const url = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodedText}`;
    window.open(url, '_blank');
    setIsOpen(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Popover Card */}
      {isOpen && (
        <div className="mb-3 w-80 sm:w-96 bg-slate-900 rounded-2xl shadow-2xl border border-slate-800 overflow-hidden animate-in fade-in slide-in-from-bottom-5 duration-200 text-slate-100">
          
          {/* Header */}
          <div className="bg-slate-950 p-4 text-white flex items-center justify-between border-b border-slate-800">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-emerald-950 flex items-center justify-center border border-emerald-800">
                  <MessageCircle className="w-6 h-6 text-emerald-400" />
                </div>
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-400 rounded-full border-2 border-slate-950"></span>
              </div>
              <div>
                <h4 className="font-bold text-sm text-white">Healthopedia Akure Care Desk</h4>
                <p className="text-[11px] text-emerald-400">Typically replies within 5 minutes</p>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body Options */}
          <div className="p-3 bg-slate-950 space-y-2 max-h-80 overflow-y-auto">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider px-2 pt-1">
              Select your inquiry topic:
            </p>

            {whatsappTemplates.map((template, idx) => {
              const IconComp = template.icon;
              return (
                <button
                  key={idx}
                  onClick={() => handleOpenWhatsApp(template.text)}
                  className="w-full text-left p-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-emerald-500/50 transition-all group flex items-center gap-3 shadow-2xs"
                >
                  <div className="w-9 h-9 rounded-lg bg-emerald-950 text-emerald-400 flex items-center justify-center shrink-0 group-hover:bg-emerald-600 group-hover:text-white transition-colors border border-emerald-800">
                    <IconComp className="w-5 h-5" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-white group-hover:text-emerald-300 truncate">
                      {template.title}
                    </p>
                    <p className="text-[11px] text-slate-400 truncate">
                      {template.desc}
                    </p>
                  </div>

                  <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-emerald-400 shrink-0" />
                </button>
              );
            })}
          </div>

          {/* Direct Custom Chat Footer */}
          <div className="p-3 bg-slate-900 border-t border-slate-800 text-center">
            <button
              onClick={() => handleOpenWhatsApp("Hello Healthopedia Home Care LTD Akure, I have a custom inquiry regarding your services.")}
              className="w-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold py-2.5 rounded-xl transition-colors shadow-xs flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Start Custom WhatsApp Chat</span>
            </button>
          </div>

        </div>
      )}

      {/* Floating Launcher Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative group bg-emerald-600 hover:bg-emerald-500 text-white p-3.5 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 flex items-center gap-2.5 border-2 border-white"
        aria-label="Chat on WhatsApp with Healthopedia Care Desk"
      >
        <div className="relative">
          <MessageCircle className="w-6 h-6 fill-white text-emerald-600" />
          <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-emerald-600 animate-ping"></span>
        </div>
        <span className="hidden sm:inline-block font-semibold text-xs pr-1">
          WhatsApp Desk
        </span>
      </button>
    </div>
  );
};
