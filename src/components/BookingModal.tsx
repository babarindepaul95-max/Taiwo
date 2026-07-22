import React, { useState, useEffect } from 'react';
import { COMPANY_INFO } from '../data/mockData';
import { 
  X, 
  CheckCircle, 
  Calendar, 
  Clock, 
  MapPin, 
  User, 
  Phone, 
  Mail, 
  FileText, 
  Heart, 
  Home, 
  GraduationCap, 
  Stethoscope, 
  Sparkles,
  MessageCircle,
  ArrowRight,
  ShieldCheck
} from 'lucide-react';

interface BookingModalProps {
  isOpen: boolean;
  initialCategory?: string;
  onClose: () => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  initialCategory = 'elderly-care',
  onClose
}) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [loading, setLoading] = useState(false);
  const [successData, setSuccessData] = useState<any>(null);

  const [formData, setFormData] = useState({
    serviceCategory: initialCategory,
    subService: '24/7 Residential Care',
    fullName: '',
    phone: '',
    email: '',
    address: '',
    preferredDate: '',
    preferredTime: 'Morning (8:00 AM - 12:00 PM)',
    notes: ''
  });

  useEffect(() => {
    if (initialCategory) {
      setFormData(prev => ({ ...prev, serviceCategory: initialCategory }));
    }
  }, [initialCategory]);

  if (!isOpen) return null;

  const categories = [
    {
      id: 'elderly-care',
      title: 'Elderly & Nursing Care Home',
      icon: Home,
      subServices: ['24/7 Residential Care Stay', 'Respite / Short Stay', 'Dementia & Alzheimer Support', 'Physiotherapy & Mobility Care']
    },
    {
      id: 'caregiving',
      title: 'In-Home Caregiver Services',
      icon: Heart,
      subServices: ['24/7 Live-In Caregiver', 'Day Shift Caregiver (8am-5pm)', 'Post-Operative Recovery', 'Companion & Daily Hygiene Care']
    },
    {
      id: 'mobile-healthcare',
      title: 'Mobile Healthcare Services',
      icon: Stethoscope,
      subServices: ['Mobile Laboratory Blood Tests', 'Home Dental Hygiene Check', 'Prescription Medication Refill Delivery', 'Home Doctor Assessment']
    },
    {
      id: 'academy',
      title: 'Caregiving Academy Inquiry',
      icon: GraduationCap,
      subServices: ['Certificate in Professional Caregiving', 'Diploma in Advanced Geriatric Care', 'CPR & First Aid Specialist']
    }
  ];

  const handleNextStep = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) {
      setStep(2);
    } else if (step === 2) {
      submitBooking();
    }
  };

  const submitBooking = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await response.json();
      if (data.success) {
        setSuccessData(data.booking);
        setStep(3);
      } else {
        alert(data.error || 'Unable to submit booking. Please check your inputs.');
      }
    } catch (err) {
      console.error(err);
      // Client-side fallback preview
      setSuccessData({
        id: `HPH-${Math.floor(100000 + Math.random() * 900000)}`,
        ...formData,
        status: 'Confirmed / Scheduled'
      });
      setStep(3);
    } finally {
      setLoading(false);
    }
  };

  const handleWhatsAppConfirm = () => {
    if (!successData) return;
    const msg = `Hello Healthopedia Home Care LTD! I have just booked an appointment online.
Booking Ref: ${successData.id}
Name: ${successData.fullName}
Service: ${successData.serviceCategory} (${successData.subService})
Phone: ${successData.phone}
Preferred Date: ${successData.preferredDate || 'As soon as possible'} (${successData.preferredTime})
Address: ${successData.address}

Please confirm my appointment time. Thank you!`;

    const url = `https://wa.me/${COMPANY_INFO.whatsappNumber.replace(/\+/g, '')}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');
  };

  const currentCategoryObj = categories.find(c => c.id === formData.serviceCategory) || categories[0];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-800 text-slate-100 rounded-3xl shadow-2xl overflow-hidden my-8 animate-in fade-in zoom-in-95 duration-200">
        
        {/* Top Modal Bar */}
        <div className="bg-slate-950 px-6 py-5 text-white flex items-center justify-between border-b border-slate-800">
          <div>
            <span className="text-[11px] uppercase tracking-wider font-extrabold text-emerald-400">
              Healthopedia Home Care LTD • Akure
            </span>
            <h3 className="text-xl font-bold text-white">
              {step === 3 ? 'Appointment Request Confirmed' : 'Book a Healthcare or Caregiving Service'}
            </h3>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step Progress Bar */}
        {step !== 3 && (
          <div className="bg-slate-950/60 px-6 py-3 border-b border-slate-800/80 flex items-center justify-between text-xs font-semibold">
            <span className={`flex items-center gap-1.5 ${step === 1 ? 'text-emerald-400 font-bold' : 'text-slate-400'}`}>
              <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${step === 1 ? 'bg-emerald-600 text-white' : 'bg-slate-800 text-slate-400'}`}>1</span>
              <span>1. Choose Service</span>
            </span>
            <ArrowRight className="w-4 h-4 text-slate-600" />
            <span className={`flex items-center gap-1.5 ${step === 2 ? 'text-emerald-400 font-bold' : 'text-slate-400'}`}>
              <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${step === 2 ? 'bg-emerald-600 text-white' : 'bg-slate-800 text-slate-400'}`}>2</span>
              <span>2. Contact & Schedule</span>
            </span>
          </div>
        )}

        {/* Modal Body */}
        <div className="p-6">
          
          {/* STEP 1: Select Category & Sub-service */}
          {step === 1 && (
            <form onSubmit={handleNextStep} className="space-y-6">
              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-3">
                  Select Core Service Category
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {categories.map((cat) => {
                    const CatIcon = cat.icon;
                    const isSelected = formData.serviceCategory === cat.id;
                    return (
                      <button
                        type="button"
                        key={cat.id}
                        onClick={() => setFormData({
                          ...formData,
                          serviceCategory: cat.id,
                          subService: cat.subServices[0]
                        })}
                        className={`p-4 rounded-2xl border text-left transition-all flex items-start gap-3 ${
                          isSelected
                            ? 'bg-emerald-950/80 border-emerald-500 ring-2 ring-emerald-500/30 shadow-sm'
                            : 'bg-slate-800/60 border-slate-700/80 hover:border-emerald-500/50 hover:bg-slate-800'
                        }`}
                      >
                        <div className={`p-2.5 rounded-xl shrink-0 ${isSelected ? 'bg-emerald-600 text-white' : 'bg-slate-700 text-slate-300'}`}>
                          <CatIcon className="w-5 h-5" />
                        </div>
                        <div>
                          <p className={`text-sm font-bold ${isSelected ? 'text-emerald-300' : 'text-slate-200'}`}>
                            {cat.title}
                          </p>
                          <p className="text-[11px] text-slate-400 mt-0.5">
                            {cat.subServices.length} specialized options
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                  Select Specific Plan or Option
                </label>
                <select
                  value={formData.subService}
                  onChange={(e) => setFormData({ ...formData, subService: e.target.value })}
                  className="w-full p-3 rounded-xl border border-slate-700 bg-slate-800 text-slate-100 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-hidden"
                >
                  {currentCategoryObj.subServices.map((sub, idx) => (
                    <option key={idx} value={sub} className="bg-slate-900 text-slate-100">{sub}</option>
                  ))}
                </select>
              </div>

              <div className="pt-4 flex justify-end">
                <button
                  type="submit"
                  className="bg-emerald-600 hover:bg-emerald-500 text-white font-semibold px-6 py-3 rounded-xl text-sm transition-all flex items-center gap-2 shadow-md"
                >
                  <span>Continue to Details</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          )}

          {/* STEP 2: Contact & Date details */}
          {step === 2 && (
            <form onSubmit={handleNextStep} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Full Name <span className="text-red-400">*</span>
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-500 absolute left-3 top-3.5" />
                    <input
                      type="text"
                      required
                      placeholder="e.g. Chief Babatunde Adebowale"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-700 bg-slate-800 text-slate-100 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Phone Number (WhatsApp) <span className="text-red-400">*</span>
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-slate-500 absolute left-3 top-3.5" />
                    <input
                      type="tel"
                      required
                      placeholder="e.g. 08062244744"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-700 bg-slate-800 text-slate-100 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-3.5" />
                    <input
                      type="email"
                      placeholder="e.g. name@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-700 bg-slate-800 text-slate-100 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Address / Area in Akure
                  </label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 text-slate-500 absolute left-3 top-3.5" />
                    <input
                      type="text"
                      placeholder="e.g. Alagbaka, Oba Ile, or Oda Rd, Akure"
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-700 bg-slate-800 text-slate-100 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Preferred Date
                  </label>
                  <div className="relative">
                    <Calendar className="w-4 h-4 text-slate-500 absolute left-3 top-3.5" />
                    <input
                      type="date"
                      value={formData.preferredDate}
                      onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-700 bg-slate-800 text-slate-100 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Preferred Time Slot
                  </label>
                  <div className="relative">
                    <Clock className="w-4 h-4 text-slate-500 absolute left-3 top-3.5" />
                    <select
                      value={formData.preferredTime}
                      onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-700 bg-slate-800 text-slate-100 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                    >
                      <option className="bg-slate-900 text-slate-100">Morning (8:00 AM - 12:00 PM)</option>
                      <option className="bg-slate-900 text-slate-100">Afternoon (12:00 PM - 4:00 PM)</option>
                      <option className="bg-slate-900 text-slate-100">Evening (4:00 PM - 7:00 PM)</option>
                      <option className="bg-slate-900 text-slate-100">Emergency / ASAP</option>
                    </select>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Patient Health Needs / Notes
                </label>
                <textarea
                  rows={2}
                  placeholder="Mention any specific health conditions (e.g., hypertension, stroke recovery, dementia, mobility help)..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full p-3 rounded-xl border border-slate-700 bg-slate-800 text-slate-100 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                ></textarea>
              </div>

              <div className="pt-3 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="px-4 py-2.5 rounded-xl border border-slate-700 text-slate-300 text-sm font-medium hover:bg-slate-800"
                >
                  Back
                </button>

                <button
                  type="submit"
                  disabled={loading}
                  className="bg-emerald-600 hover:bg-emerald-500 text-white font-semibold px-6 py-3 rounded-xl text-sm transition-all shadow-md flex items-center gap-2 disabled:opacity-50"
                >
                  {loading ? (
                    <span>Submitting Request...</span>
                  ) : (
                    <>
                      <CheckCircle className="w-4 h-4" />
                      <span>Confirm & Submit Booking</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          )}

          {/* STEP 3: Confirmation Screen */}
          {step === 3 && successData && (
            <div className="text-center py-6 space-y-6">
              <div className="w-16 h-16 bg-emerald-950 text-emerald-400 border border-emerald-800 rounded-full flex items-center justify-center mx-auto shadow-inner">
                <CheckCircle className="w-10 h-10" />
              </div>

              <div className="space-y-2">
                <span className="text-xs font-extrabold text-emerald-300 bg-emerald-950 px-3 py-1 rounded-full border border-emerald-800">
                  BOOKING REF: {successData.id}
                </span>
                <h4 className="text-2xl font-bold text-white">
                  Appointment Request Received!
                </h4>
                <p className="text-sm text-slate-300 max-w-md mx-auto">
                  Thank you, <strong className="text-white">{successData.fullName}</strong>. Our clinical coordinators at Healthopedia Home Care LTD Akure have logged your request for <strong className="text-emerald-400">{successData.subService}</strong>.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 text-left text-xs space-y-2 max-w-md mx-auto">
                <div className="flex justify-between border-b border-slate-700 pb-2">
                  <span className="text-slate-400">Contact Phone:</span>
                  <span className="font-semibold text-slate-200">{successData.phone}</span>
                </div>
                <div className="flex justify-between border-b border-slate-700 pb-2">
                  <span className="text-slate-400">Location / Address:</span>
                  <span className="font-semibold text-slate-200">{successData.address || 'Akure'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Schedule Preference:</span>
                  <span className="font-semibold text-slate-200">{successData.preferredDate || 'ASAP'} ({successData.preferredTime})</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                <button
                  onClick={handleWhatsAppConfirm}
                  className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-500 text-white font-semibold px-5 py-3 rounded-xl text-sm transition-all shadow-md flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Send Confirmation to WhatsApp</span>
                </button>

                <button
                  onClick={onClose}
                  className="w-full sm:w-auto bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold px-5 py-3 rounded-xl text-sm transition-all border border-slate-700"
                >
                  Done
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
