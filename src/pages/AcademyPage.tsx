import React, { useState } from 'react';
import { ACADEMY_COURSES, COMPANY_INFO } from '../data/mockData';
import { AcademyCourse, AcademyApplicationData } from '../types';
import { 
  GraduationCap, 
  Award, 
  CheckCircle2, 
  BookOpen, 
  Users, 
  Clock, 
  Briefcase, 
  Calendar, 
  Send, 
  Sparkles, 
  X,
  FileCheck,
  ChevronRight
} from 'lucide-react';

interface AcademyPageProps {
  onOpenBooking: (initialCategory?: string) => void;
}

export const AcademyPage: React.FC<AcademyPageProps> = ({ onOpenBooking }) => {
  const [selectedCourse, setSelectedCourse] = useState<AcademyCourse>(ACADEMY_COURSES[0]);
  const [applyModalOpen, setApplyModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [appliedData, setAppliedData] = useState<any>(null);

  const [form, setForm] = useState<AcademyApplicationData>({
    fullName: '',
    phone: '',
    email: '',
    qualification: 'SSCE / WASSCE',
    courseName: selectedCourse.title,
    preferredSchedule: 'Full-Time (Weekday)'
  });

  const handleApplySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch('/api/academy-apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      if (data.success) {
        setAppliedData(data.application);
      } else {
        alert(data.error || 'Failed to submit application.');
      }
    } catch (err) {
      console.error(err);
      setAppliedData({
        id: `HPA-${Math.floor(10000 + Math.random() * 90000)}`,
        ...form
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-12 pb-12">
      
      {/* Hero Banner */}
      <section className="bg-gradient-to-r from-emerald-900 via-teal-900 to-slate-900 text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center space-y-4">
          <span className="text-xs font-bold text-emerald-300 uppercase tracking-widest bg-emerald-800/60 px-3.5 py-1.5 rounded-full border border-emerald-600/40">
            HEALTHOPEDIA CAREGIVING ACADEMY • AKURE
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Launch Your Career as a Certified Caregiver
          </h1>
          <p className="text-xs sm:text-base text-slate-200 max-w-2xl mx-auto leading-relaxed">
            Theoretical lectures, hands-on clinical simulation skills lab, emergency CPR/First Aid training, and practical hospital attachment in Akure.
          </p>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={() => setApplyModalOpen(true)}
              className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs sm:text-sm px-6 py-3.5 rounded-xl shadow-lg transition-all flex items-center gap-2"
            >
              <Send className="w-4 h-4" />
              <span>Apply Online for Next Cohort</span>
            </button>
          </div>
        </div>
      </section>

      {/* Course Highlights Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto space-y-2 mb-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            Featured Certification Programs
          </h2>
          <p className="text-xs sm:text-sm text-slate-300">
            Select a course to view detailed syllabus, duration, and career prospects.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ACADEMY_COURSES.map((course) => {
            const isSelected = selectedCourse.id === course.id;
            return (
              <div
                key={course.id}
                onClick={() => setSelectedCourse(course)}
                className={`bg-slate-900 rounded-3xl p-6 border transition-all cursor-pointer flex flex-col justify-between space-y-4 text-slate-100 ${
                  isSelected
                    ? 'border-emerald-500 shadow-xl ring-2 ring-emerald-500/30 bg-emerald-950/40'
                    : 'border-slate-800 hover:border-emerald-500/50 shadow-sm'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-extrabold uppercase bg-emerald-950 text-emerald-300 px-2.5 py-0.5 rounded border border-emerald-800">
                      {course.badgeText}
                    </span>
                    <span className="text-xs font-bold text-slate-400">{course.code}</span>
                  </div>

                  <h3 className="font-bold text-lg text-white">{course.title}</h3>
                  <p className="text-xs text-slate-300 leading-relaxed line-clamp-3">{course.overview}</p>

                  <div className="space-y-1.5 text-xs text-slate-300 pt-2 border-t border-slate-800">
                    <p className="flex items-center gap-1.5 font-semibold text-emerald-400">
                      <Clock className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Duration: {course.duration}</span>
                    </p>
                    <p className="flex items-center gap-1.5 text-slate-400">
                      <Calendar className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Format: {course.format}</span>
                    </p>
                  </div>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedCourse(course);
                    setForm({ ...form, courseName: course.title });
                    setApplyModalOpen(true);
                  }}
                  className="w-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold py-2.5 rounded-xl transition-colors flex items-center justify-center gap-1"
                >
                  <span>Apply For {course.code}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Course Detailed Curriculum Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 rounded-3xl border border-slate-800 p-8 md:p-12 shadow-lg space-y-8 text-slate-100">
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
            <div>
              <span className="text-xs font-extrabold text-emerald-300 uppercase tracking-widest bg-emerald-950 px-3 py-1 rounded-full border border-emerald-800">
                COURSE SYLLABUS BREAKDOWN
              </span>
              <h2 className="text-2xl font-bold text-white mt-2">{selectedCourse.title} ({selectedCourse.code})</h2>
              <p className="text-xs text-slate-400 mt-1">Level: {selectedCourse.level} | Certification: {selectedCourse.certificationName}</p>
            </div>

            <button
              onClick={() => {
                setForm({ ...form, courseName: selectedCourse.title });
                setApplyModalOpen(true);
              }}
              className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm px-6 py-3 rounded-xl transition-all shadow-md shrink-0"
            >
              Enroll in {selectedCourse.code}
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Curriculum Modules */}
            <div className="lg:col-span-7 space-y-4">
              <h4 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-emerald-400" />
                <span>Modules & Practical Topics</span>
              </h4>

              <div className="space-y-2">
                {selectedCourse.curriculum.map((topic, i) => (
                  <div key={i} className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-300">
                    <span className="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-[10px] shrink-0">
                      {i + 1}
                    </span>
                    <span className="font-medium">{topic}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Requirements & Career Prospects */}
            <div className="lg:col-span-5 space-y-6">
              
              <div className="p-5 rounded-2xl bg-emerald-950/70 border border-emerald-800/80 space-y-3 text-slate-100">
                <h4 className="text-xs font-bold text-emerald-300 uppercase tracking-wider flex items-center gap-2">
                  <FileCheck className="w-4 h-4 text-emerald-400" />
                  <span>Entry Requirements</span>
                </h4>
                <ul className="space-y-1.5 text-xs text-emerald-200/90">
                  {selectedCourse.entryRequirements.map((req, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 text-white space-y-3 shadow-md">
                <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-emerald-400" />
                  <span>Career Opportunities</span>
                </h4>
                <ul className="space-y-1.5 text-xs text-slate-300">
                  {selectedCourse.careerProspects.map((cp, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <span className="text-emerald-400 font-bold">✓</span>
                      <span>{cp}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* APPLICATION MODAL */}
      {applyModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
          <div className="relative w-full max-w-lg bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden my-8 animate-in fade-in zoom-in-95 duration-200 text-slate-100">
            
            <div className="bg-slate-950 px-6 py-4 text-white flex items-center justify-between border-b border-slate-800">
              <div>
                <span className="text-[10px] font-bold text-emerald-400 uppercase">Caregiving Academy Akure</span>
                <h3 className="text-lg font-bold">Online Admission Application</h3>
              </div>
              <button
                onClick={() => {
                  setApplyModalOpen(false);
                  setAppliedData(null);
                }}
                className="p-1 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6">
              {appliedData ? (
                <div className="text-center py-6 space-y-4">
                  <div className="w-14 h-14 bg-emerald-950 border border-emerald-700/60 text-emerald-400 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="text-xl font-bold text-white">Application Submitted!</h4>
                  <p className="text-xs text-slate-300">
                    Application ID: <strong className="text-emerald-400">{appliedData.id}</strong>
                  </p>
                  <p className="text-xs text-slate-300">
                    Thank you, {appliedData.fullName}. Our Academy Board will contact you at <strong>{appliedData.phone}</strong> regarding interview dates and registration fee details.
                  </p>
                  <button
                    onClick={() => {
                      setApplyModalOpen(false);
                      setAppliedData(null);
                    }}
                    className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs px-6 py-2.5 rounded-xl"
                  >
                    Close
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplySubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Mary Temitope Adebayo"
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      className="w-full p-2.5 border border-slate-700 bg-slate-800 text-slate-100 rounded-xl text-xs focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">Phone Number *</label>
                      <input
                        type="tel"
                        required
                        placeholder="e.g. 08062244744"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="w-full p-2.5 border border-slate-700 bg-slate-800 text-slate-100 rounded-xl text-xs focus:ring-2 focus:ring-emerald-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">Email Address</label>
                      <input
                        type="email"
                        placeholder="name@example.com"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full p-2.5 border border-slate-700 bg-slate-800 text-slate-100 rounded-xl text-xs focus:ring-2 focus:ring-emerald-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Course Selection *</label>
                    <select
                      value={form.courseName}
                      onChange={(e) => setForm({ ...form, courseName: e.target.value })}
                      className="w-full p-2.5 border border-slate-700 bg-slate-800 text-slate-100 rounded-xl text-xs focus:ring-2 focus:ring-emerald-500"
                    >
                      {ACADEMY_COURSES.map((c) => (
                        <option key={c.id} value={c.title} className="bg-slate-900 text-slate-100">{c.title} ({c.code})</option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">Highest Qualification</label>
                      <select
                        value={form.qualification}
                        onChange={(e) => setForm({ ...form, qualification: e.target.value })}
                        className="w-full p-2.5 border border-slate-700 bg-slate-800 text-slate-100 rounded-xl text-xs focus:ring-2 focus:ring-emerald-500"
                      >
                        <option className="bg-slate-900 text-slate-100">SSCE / WASSCE / NECO</option>
                        <option className="bg-slate-900 text-slate-100">OND / NCE</option>
                        <option className="bg-slate-900 text-slate-100">HND / BSc Degree</option>
                        <option className="bg-slate-900 text-slate-100">Nursing / Health Assistant</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">Cohort Preference</label>
                      <select
                        value={form.preferredSchedule}
                        onChange={(e) => setForm({ ...form, preferredSchedule: e.target.value })}
                        className="w-full p-2.5 border border-slate-700 bg-slate-800 text-slate-100 rounded-xl text-xs focus:ring-2 focus:ring-emerald-500"
                      >
                        <option className="bg-slate-900 text-slate-100">Full-Time (Weekday)</option>
                        <option className="bg-slate-900 text-slate-100">Part-Time (Weekend)</option>
                      </select>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full mt-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs py-3 rounded-xl transition-all shadow-md disabled:opacity-50"
                  >
                    {loading ? 'Submitting Application...' : 'Submit Application Form'}
                  </button>
                </form>
              )}
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
