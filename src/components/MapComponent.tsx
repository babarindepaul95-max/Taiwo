import React, { useState } from 'react';
import { MapPin, Navigation, Phone, ExternalLink, ShieldCheck, Clock, Home, Building2 } from 'lucide-react';
import { COMPANY_INFO } from '../data/mockData';

export const MapComponent: React.FC = () => {
  const [selectedLandmark, setSelectedLandmark] = useState<string>('hq');

  const landmarks = [
    {
      id: 'hq',
      name: 'Healthopedia Home Care HQ & Elderly Residential Care Home',
      location: 'Plot 12, Careline Avenue, Off Oba Ile Road / Alagbaka Extension, Akure',
      description: 'Main clinical facility, 24/7 senior residential rooms, nursing station, and administrative care desk.',
      phone: COMPANY_INFO.primaryPhone
    },
    {
      id: 'academy',
      name: 'Healthopedia Caregiving Academy Training Center',
      location: 'Plot 14, Careline Avenue, Akure, Ondo State',
      description: 'Modern clinical simulation lab, lecture auditoriums, and practical training center for caregiving students.',
      phone: COMPANY_INFO.secondaryPhone
    },
    {
      id: 'mobile-coverage',
      name: 'Mobile Healthcare Dispatch Zone (Akure & Ondo State)',
      location: 'Covering Akure South, Akure North, Oba Ile, Alagbaka, Ijapo, Oda, Ondo Town, Owo, Idanre',
      description: 'Phlebotomy team, mobile lab sample pickup, and doorstep medication delivery routes.',
      phone: COMPANY_INFO.primaryPhone
    }
  ];

  const akureMapIframeSrc = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3957.514691456574!2d5.193188574999083!3d7.250553792755866!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x10478f658a5fdfeb%3A0x2897dd60fbf8d8e5!2sAkure%2C%20Ondo%20State%2C%20Nigeria!5e0!3m2!1sen!2sng!4v1700000000000!5m2!1sen!2sng";

  return (
    <div className="bg-slate-900 rounded-3xl shadow-xl border border-slate-800 overflow-hidden text-slate-100">
      
      {/* Header */}
      <div className="bg-slate-950 p-6 text-white flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
            Interactive Google Maps Location
          </span>
          <h3 className="text-xl md:text-2xl font-bold">
            Visit Our Care Facility in Akure, Ondo State
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            {COMPANY_INFO.address}
          </p>
        </div>

        <a
          href="https://maps.google.com/?q=Akure+Ondo+State+Nigeria"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs px-4 py-2.5 rounded-xl transition-all shadow-md flex items-center justify-center gap-2 shrink-0"
        >
          <ExternalLink className="w-4 h-4" />
          <span>Open in Google Maps</span>
        </a>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3">
        
        {/* Left Side: Interactive Location Tabs */}
        <div className="p-6 bg-slate-950/80 border-r border-slate-800 space-y-4">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">
            Healthopedia Akure Hubs:
          </p>

          <div className="space-y-3">
            {landmarks.map((lm) => {
              const isSelected = selectedLandmark === lm.id;
              return (
                <button
                  key={lm.id}
                  onClick={() => setSelectedLandmark(lm.id)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all ${
                    isSelected
                      ? 'bg-emerald-950/80 border-emerald-500 shadow-md ring-2 ring-emerald-500/30'
                      : 'bg-slate-900/80 border-slate-800 hover:border-emerald-500/40'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className={`p-2 rounded-xl shrink-0 ${isSelected ? 'bg-emerald-600 text-white' : 'bg-slate-800 text-slate-400'}`}>
                      <MapPin className="w-5 h-5" />
                    </div>

                    <div>
                      <h4 className={`text-xs font-bold ${isSelected ? 'text-emerald-300' : 'text-slate-200'}`}>
                        {lm.name}
                      </h4>
                      <p className="text-[11px] text-slate-400 mt-1">
                        {lm.location}
                      </p>
                      <p className="text-[11px] text-slate-300 mt-1.5 leading-snug">
                        {lm.description}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="p-4 rounded-2xl bg-emerald-950/70 border border-emerald-800/80 text-xs space-y-2">
            <div className="flex items-center gap-2 text-emerald-300 font-bold">
              <Navigation className="w-4 h-4 text-emerald-400" />
              <span>Direction Assistance</span>
            </div>
            <p className="text-emerald-200/90 text-[11px]">
              Coming from Akure City Center (Post Office) or Oba Ile? Follow Oba Ile Express Road to Alagbaka Extension turnoff. Look for Healthopedia Home Care directional signs.
            </p>
          </div>
        </div>

        {/* Right Side: Map Canvas Embed */}
        <div className="lg:col-span-2 relative min-h-[380px] bg-slate-900">
          <iframe
            title="Healthopedia Home Care LTD Akure Google Maps"
            src={akureMapIframeSrc}
            width="100%"
            height="100%"
            style={{ border: 0, minHeight: '380px' }}
            allowFullScreen={false}
            loading="lazy"
            referrerPolicy="no-referrer"
            className="w-full h-full min-h-[380px] opacity-90"
          ></iframe>

          {/* Floating Location Overlay Card */}
          <div className="absolute bottom-4 left-4 right-4 sm:right-auto bg-slate-900/95 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-slate-800 text-xs max-w-sm space-y-1 text-slate-100">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping"></span>
              <span className="font-bold text-white">{COMPANY_INFO.name}</span>
            </div>
            <p className="text-slate-300 text-[11px]">{COMPANY_INFO.address}</p>
            <p className="text-emerald-400 font-semibold text-[11px]">Call: {COMPANY_INFO.primaryPhone}</p>
          </div>
        </div>

      </div>
    </div>
  );
};
