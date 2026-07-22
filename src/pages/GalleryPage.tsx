import React, { useState } from 'react';
import { GALLERY_ITEMS, COMPANY_INFO } from '../data/mockData';
import { GalleryItem } from '../types';
import { X, Calendar, Image as ImageIcon } from 'lucide-react';

interface GalleryPageProps {
  onOpenBooking: (initialCategory?: string) => void;
}

export const GalleryPage: React.FC<GalleryPageProps> = ({ onOpenBooking }) => {
  const [filter, setFilter] = useState<string>('All');
  const [activeLightbox, setActiveLightbox] = useState<GalleryItem | null>(null);

  const categories = ['All', 'Care Home', 'Academy Training', 'Mobile Visits'];

  const filteredItems = filter === 'All' 
    ? GALLERY_ITEMS 
    : GALLERY_ITEMS.filter(item => item.category === filter);

  return (
    <div className="space-y-12 pb-12">
      
      {/* Header */}
      <section className="bg-gradient-to-r from-emerald-900 via-teal-900 to-slate-900 text-white py-16 px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <span className="text-xs font-bold text-emerald-300 uppercase tracking-widest bg-emerald-800/60 px-3.5 py-1.5 rounded-full border border-emerald-600/40">
          PHOTO GALLERY & FACILITIES
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
          Life & Clinical Training at Healthopedia Akure
        </h1>
        <p className="text-xs sm:text-base text-slate-200 max-w-2xl mx-auto leading-relaxed">
          Take a visual tour of our residential care home, caregiving academy practical sessions, and mobile healthcare visits in Ondo State.
        </p>
      </section>

      {/* Filter Tabs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                filter === cat
                  ? 'bg-emerald-600 text-white shadow-md'
                  : 'bg-slate-900 text-slate-300 border border-slate-800 hover:bg-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-8">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setActiveLightbox(item)}
              className="bg-slate-900 rounded-3xl overflow-hidden border border-slate-800 shadow-sm hover:shadow-xl hover:border-emerald-500/50 transition-all cursor-pointer group text-slate-100"
            >
              <div className="relative h-72 overflow-hidden bg-slate-950">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="text-[10px] font-bold uppercase bg-emerald-600 text-white px-2 py-0.5 rounded">
                    {item.category}
                  </span>
                  <h3 className="font-bold text-lg mt-1 text-white">{item.title}</h3>
                </div>
              </div>

              <div className="p-5">
                <p className="text-xs text-slate-300 leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      {activeLightbox && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-sm">
          <div className="relative w-full max-w-3xl bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl animate-in zoom-in-95 text-slate-100">
            <button
              onClick={() => setActiveLightbox(null)}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-slate-950/80 text-slate-300 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <img
              src={activeLightbox.image}
              alt={activeLightbox.title}
              className="w-full h-96 object-cover opacity-90"
              referrerPolicy="no-referrer"
            />

            <div className="p-6 bg-slate-900 space-y-2">
              <span className="text-[10px] font-bold text-emerald-300 bg-emerald-950 px-2.5 py-0.5 rounded uppercase border border-emerald-800">
                {activeLightbox.category}
              </span>
              <h3 className="text-xl font-bold text-white">{activeLightbox.title}</h3>
              <p className="text-xs text-slate-300 leading-relaxed">{activeLightbox.description}</p>
              
              <div className="pt-4 flex justify-end">
                <button
                  onClick={() => {
                    setActiveLightbox(null);
                    onOpenBooking();
                  }}
                  className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs px-5 py-2.5 rounded-xl"
                >
                  Book Care Assessment
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
