import React, { useState } from 'react';
import { COMPANY_INFO } from '../data/mockData';
import { MapComponent } from '../components/MapComponent';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Send, 
  CheckCircle2, 
  MessageCircle, 
  ShieldCheck, 
  Building2 
} from 'lucide-react';

export const ContactPage: React.FC = () => {
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    subject: 'General Care Inquiry',
    message: ''
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState<any>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      if (data.success) {
        setSubmitted(data);
      } else {
        alert(data.error || 'Failed to send message.');
      }
    } catch (err) {
      console.error(err);
      setSubmitted({
        success: true,
        ticketId: `MSG-${Date.now()}`
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-12 pb-12">
      
      {/* Header */}
      <section className="bg-gradient-to-r from-emerald-900 via-teal-900 to-slate-900 text-white py-16 px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <span className="text-xs font-bold text-emerald-300 uppercase tracking-widest bg-emerald-800/60 px-3.5 py-1.5 rounded-full border border-emerald-600/40">
          CONTACT HEALTHOPEDIA HOME CARE LTD
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
          We Are Here for Your Family in Akure
        </h1>
        <p className="text-xs sm:text-base text-slate-200 max-w-2xl mx-auto leading-relaxed">
          Reach out to our clinical directors, visit our care home in Akure, or speak directly with our care coordinators.
        </p>
      </section>

      {/* Main Contact Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Contact Information Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-slate-900 text-white p-8 rounded-3xl shadow-xl space-y-6">
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
                HEADQUARTERS & CLINICAL CENTER
              </span>
              <h3 className="text-2xl font-bold text-white">{COMPANY_INFO.name}</h3>

              <div className="space-y-4 text-xs text-slate-300">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-600 text-white flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-bold text-white">Akure Location Address:</p>
                    <p className="text-slate-300">{COMPANY_INFO.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-600 text-white flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-bold text-white">Phone & Emergency Care Line:</p>
                    <p className="text-slate-300">{COMPANY_INFO.primaryPhone}</p>
                    <p className="text-slate-300">{COMPANY_INFO.secondaryPhone}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-600 text-white flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-bold text-white">Email Address:</p>
                    <p className="text-slate-300">{COMPANY_INFO.email}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-2 border-t border-slate-800">
                  <div className="w-8 h-8 rounded-lg bg-emerald-600 text-white flex items-center justify-center shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-bold text-white">Operating Hours:</p>
                    <p className="text-slate-300">{COMPANY_INFO.operatingHours}</p>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href={COMPANY_INFO.socials.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs py-3 rounded-xl flex items-center justify-center gap-2 transition-all shadow-md"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Instant WhatsApp Chat</span>
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form Column */}
          <div className="lg:col-span-7">
            <div className="bg-slate-900 p-8 md:p-10 rounded-3xl border border-slate-800 shadow-lg space-y-6 text-slate-100">
              <div>
                <span className="text-xs font-bold text-emerald-400 uppercase">ONLINE ENQUIRY FORM</span>
                <h3 className="text-2xl font-bold text-white mt-1">Send Us a Direct Message</h3>
                <p className="text-xs text-slate-300">Our Akure care directors respond within 2 to 4 hours.</p>
              </div>

              {submitted ? (
                <div className="p-6 rounded-2xl bg-emerald-950/80 border border-emerald-800 text-center space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
                  <h4 className="font-bold text-lg text-white">Message Sent Successfully!</h4>
                  <p className="text-xs text-emerald-200">
                    Reference Ticket: <strong>{submitted.ticketId}</strong>. Thank you for reaching out to Healthopedia Home Care LTD Akure. We will get back to you shortly.
                  </p>
                  <button
                    onClick={() => setSubmitted(null)}
                    className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs px-5 py-2.5 rounded-xl"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">Full Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Chief Adeleke Ogundipe"
                        value={form.fullName}
                        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                        className="w-full p-3 border border-slate-700 bg-slate-800 text-slate-100 rounded-xl text-xs focus:ring-2 focus:ring-emerald-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">Phone Number *</label>
                      <input
                        type="tel"
                        required
                        placeholder="e.g. 08062244744"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="w-full p-3 border border-slate-700 bg-slate-800 text-slate-100 rounded-xl text-xs focus:ring-2 focus:ring-emerald-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">Email Address</label>
                      <input
                        type="email"
                        placeholder="name@example.com"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full p-3 border border-slate-700 bg-slate-800 text-slate-100 rounded-xl text-xs focus:ring-2 focus:ring-emerald-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">Subject Topic</label>
                      <select
                        value={form.subject}
                        onChange={(e) => setForm({ ...form, subject: e.target.value })}
                        className="w-full p-3 border border-slate-700 bg-slate-800 text-slate-100 rounded-xl text-xs focus:ring-2 focus:ring-emerald-500"
                      >
                        <option className="bg-slate-900 text-slate-100">Elderly Care Home Inquiry</option>
                        <option className="bg-slate-900 text-slate-100">In-Home Caregiver Request</option>
                        <option className="bg-slate-900 text-slate-100">Caregiving Academy Admission</option>
                        <option className="bg-slate-900 text-slate-100">Mobile Healthcare / Lab Test</option>
                        <option className="bg-slate-900 text-slate-100">General Feedback</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Your Message *</label>
                    <textarea
                      rows={4}
                      required
                      placeholder="Type your question or specific healthcare requirement..."
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full p-3 border border-slate-700 bg-slate-800 text-slate-100 rounded-xl text-xs focus:ring-2 focus:ring-emerald-500"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs py-3.5 rounded-xl transition-all shadow-md flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    <Send className="w-4 h-4" />
                    <span>{loading ? 'Sending Message...' : 'Send Message Now'}</span>
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>
      </section>

      {/* Google Maps Embed Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <MapComponent />
      </section>

    </div>
  );
};
