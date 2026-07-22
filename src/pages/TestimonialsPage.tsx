import React, { useState } from 'react';
import { TESTIMONIALS } from '../data/mockData';
import { Star, MessageSquare, CheckCircle2, Heart, Calendar } from 'lucide-react';

interface TestimonialsPageProps {
  onOpenBooking: (initialCategory?: string) => void;
}

export const TestimonialsPage: React.FC<TestimonialsPageProps> = ({ onOpenBooking }) => {
  const [reviewSubmitted, setReviewSubmitted] = useState(false);
  const [reviewForm, setReviewForm] = useState({
    name: '',
    relation: '',
    rating: 5,
    story: ''
  });

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewForm.name || !reviewForm.story) return;
    setReviewSubmitted(true);
  };

  return (
    <div className="space-y-12 pb-12">
      
      {/* Header */}
      <section className="bg-gradient-to-r from-emerald-900 via-teal-900 to-slate-900 text-white py-16 px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <span className="text-xs font-bold text-emerald-300 uppercase tracking-widest bg-emerald-800/60 px-3.5 py-1.5 rounded-full border border-emerald-600/40">
          TESTIMONIALS & FAMILY REVIEWS
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
          What Families & Alumni Say About Us
        </h1>
        <p className="text-xs sm:text-base text-slate-200 max-w-2xl mx-auto leading-relaxed">
          Heartfelt reviews from children living in the UK/diaspora, local families in Akure, and graduates of our Caregiving Academy.
        </p>
      </section>

      {/* Testimonials List */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {TESTIMONIALS.map((test) => (
            <div key={test.id} className="bg-slate-900 rounded-3xl p-8 border border-slate-800 shadow-sm space-y-4 flex flex-col justify-between text-slate-100">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(test.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <span className="text-[10px] font-bold text-emerald-300 bg-emerald-950 px-2.5 py-0.5 rounded uppercase border border-emerald-800">
                    {test.serviceCategory}
                  </span>
                </div>

                <h3 className="font-bold text-white text-base italic">"{test.quote}"</h3>
                <p className="text-xs text-slate-300 leading-relaxed">{test.fullStory}</p>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-slate-800">
                <img
                  src={test.avatar}
                  alt={test.clientName}
                  className="w-12 h-12 rounded-full object-cover border-2 border-emerald-500"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-bold text-sm text-white">{test.clientName}</h4>
                  <p className="text-xs text-emerald-400 font-semibold">{test.relationship}</p>
                  <p className="text-[10px] text-slate-400">{test.location} • {test.date}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Leave a Review Section */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 rounded-3xl p-8 border border-slate-800 shadow-sm space-y-6 text-slate-100">
          <div className="text-center space-y-1">
            <span className="text-xs font-bold text-emerald-400 uppercase">SHARE YOUR EXPERIENCE</span>
            <h3 className="text-2xl font-bold text-white">Leave a Family Review</h3>
            <p className="text-xs text-slate-300">Have your loved ones used Healthopedia Home Care in Akure? We appreciate your feedback!</p>
          </div>

          {reviewSubmitted ? (
            <div className="bg-emerald-950/80 border border-emerald-800 p-6 rounded-2xl text-center space-y-2">
              <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
              <h4 className="font-bold text-base text-white">Thank you for your review!</h4>
              <p className="text-xs text-emerald-200">Your testimonial has been submitted for review by our Akure administrative team.</p>
            </div>
          ) : (
            <form onSubmit={handleReviewSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Your Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Dr. Folake Olayemi"
                    value={reviewForm.name}
                    onChange={(e) => setReviewForm({ ...reviewForm, name: e.target.value })}
                    className="w-full p-2.5 border border-slate-700 bg-slate-800 text-slate-100 rounded-xl text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Relation / Service Used</label>
                  <input
                    type="text"
                    placeholder="e.g. Daughter of Resident / Mobile Lab Client"
                    value={reviewForm.relation}
                    onChange={(e) => setReviewForm({ ...reviewForm, relation: e.target.value })}
                    className="w-full p-2.5 border border-slate-700 bg-slate-800 text-slate-100 rounded-xl text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Your Story / Feedback *</label>
                <textarea
                  rows={3}
                  required
                  placeholder="Share details about the care received..."
                  value={reviewForm.story}
                  onChange={(e) => setReviewForm({ ...reviewForm, story: e.target.value })}
                  className="w-full p-3 border border-slate-700 bg-slate-800 text-slate-100 rounded-xl text-xs"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs py-3 rounded-xl transition-colors shadow-md"
              >
                Submit Family Review
              </button>
            </form>
          )}
        </div>
      </section>

    </div>
  );
};
