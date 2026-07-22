import React, { useState } from 'react';
import { FAQS } from '../data/mockData';
import { Search, ChevronDown, ChevronUp, HelpCircle, Phone, Calendar } from 'lucide-react';

interface FaqPageProps {
  onOpenBooking: (initialCategory?: string) => void;
}

export const FaqPage: React.FC<FaqPageProps> = ({ onOpenBooking }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [expandedId, setExpandedId] = useState<string | null>('faq-1');

  const categories = ['All', 'Care Home & Nursing', 'Caregiving Services', 'Caregiving Academy', 'Mobile Healthcare'];

  const filteredFaqs = FAQS.filter(faq => {
    const matchesCategory = activeCategory === 'All' || faq.category === activeCategory;
    const matchesSearch = faq.question.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          faq.answer.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-12 pb-12">
      
      {/* Header */}
      <section className="bg-gradient-to-r from-emerald-900 via-teal-900 to-slate-900 text-white py-16 px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <span className="text-xs font-bold text-emerald-300 uppercase tracking-widest bg-emerald-800/60 px-3.5 py-1.5 rounded-full border border-emerald-600/40">
          FREQUENTLY ASKED QUESTIONS
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
          Everything You Need to Know About Healthopedia
        </h1>
        <p className="text-xs sm:text-base text-slate-200 max-w-2xl mx-auto leading-relaxed">
          Clear answers regarding our Akure elderly care home, in-home caregivers, academy tuition, and mobile health services.
        </p>

        {/* Search Bar */}
        <div className="max-w-xl mx-auto pt-4">
          <div className="relative">
            <Search className="w-5 h-5 text-slate-400 absolute left-4 top-3.5" />
            <input
              type="text"
              placeholder="Search questions (e.g. live-in caregiver, location, academy requirements)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-2xl bg-slate-900 border border-slate-800 text-slate-100 text-xs sm:text-sm shadow-lg focus:ring-2 focus:ring-emerald-500 outline-hidden placeholder-slate-400"
            />
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeCategory === cat
                  ? 'bg-emerald-600 text-white shadow-md'
                  : 'bg-slate-900 text-slate-300 border border-slate-800 hover:bg-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* FAQ Accordion List */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
        {filteredFaqs.length === 0 ? (
          <div className="bg-slate-900 p-8 rounded-3xl text-center text-slate-400 space-y-2 border border-slate-800">
            <HelpCircle className="w-8 h-8 mx-auto text-slate-500" />
            <p className="font-bold text-sm text-slate-200">No matching questions found.</p>
            <p className="text-xs">Try adjusting your search term or contact our Akure team directly.</p>
          </div>
        ) : (
          filteredFaqs.map((faq) => {
            const isExpanded = expandedId === faq.id;
            return (
              <div
                key={faq.id}
                className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden shadow-2xs transition-all text-slate-100"
              >
                <button
                  onClick={() => setExpandedId(isExpanded ? null : faq.id)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 font-bold text-white text-sm sm:text-base hover:bg-slate-800/60 transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <span className="text-[10px] uppercase font-extrabold bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-0.5 rounded">
                      {faq.category}
                    </span>
                    <span>{faq.question}</span>
                  </span>
                  {isExpanded ? (
                    <ChevronUp className="w-5 h-5 text-emerald-400 shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />
                  )}
                </button>

                {isExpanded && (
                  <div className="p-5 pt-0 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-slate-800 bg-slate-950/60">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })
        )}
      </section>

    </div>
  );
};
