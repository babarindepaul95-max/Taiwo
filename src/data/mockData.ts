import { 
  ServiceItem, 
  AcademyCourse, 
  MobileServiceItem, 
  BlogPost, 
  Testimonial, 
  FaqItem, 
  GalleryItem 
} from '../types';

import heroImg from '../assets/images/healthopedia_hero_1784736358768.jpg';
import careHomeImg from '../assets/images/elderly_care_home_1784736371660.jpg';
import academyImg from '../assets/images/caregiver_academy_1784736385091.jpg';
import mobileHealthImg from '../assets/images/mobile_healthcare_1784736398003.jpg';

export const COMPANY_INFO = {
  name: "Healthopedia Home Care LTD",
  tagline: "CARE HOME • CAREGIVING • CAREGIVING ACADEMY • MOBILE HEALTHCARE | AKURE",
  shortAbout: "Healthopedia Home Care LTD is Ondo State's premier caregiving and healthcare organization, dedicated to delivering dignified elderly residential care, in-home caregiving, professional caregiver certification, and mobile clinical services right to your doorstep.",
  location: "Akure, Ondo State, Nigeria",
  address: "Plot 12, Careline Avenue, Off Oba Ile Road / Alagbaka Extension, Akure, Ondo State, Nigeria",
  primaryPhone: "08062244744",
  secondaryPhone: "08062244744",
  whatsappNumber: "+2348062244744",
  email: "info@healthopediahomecare.com",
  operatingHours: "24/7 Nursing & Care Services | Office: Mon - Sat 8:00 AM - 6:00 PM",
  heroImage: heroImg,
  emergencyLine: "08062244744 (24/7 Akure Care Helpline)",
  socials: {
    facebook: "https://facebook.com/healthopediahomecare",
    instagram: "https://instagram.com/healthopedia_akure",
    linkedin: "https://linkedin.com/company/healthopedia-home-care-ltd",
    whatsapp: "https://wa.me/2348062244744?text=Hello%20Healthopedia%20Home%20Care%20LTD,%20I%20would%20like%20to%20inquire%20about%20your%20services%20in%20Akure."
  }
};

export const CORE_SERVICES: ServiceItem[] = [
  {
    id: "elderly-care-home",
    category: "elderly-care",
    title: "Elderly & Nursing Care Home",
    tagline: "Dignified, 24/7 Residential Senior Living & Professional Nursing in Akure",
    shortDescription: "A serene, comfortable, and fully equipped residential home in Akure providing 24/7 nursing supervision, nutritious tailored meals, recreational therapy, and dignified elder care.",
    fullDescription: "Our Elderly & Nursing Care Home facility in Akure offers a warm, secure, and family-like sanctuary for seniors requiring continuous medical oversight, assisted living, or specialized dementia care. Supervised round-the-clock by registered nurses and certified caregivers, residents enjoy custom daily routines, medication management, vital signs monitoring, and social engagement.",
    image: careHomeImg,
    icon: "Home",
    highlights: [
      "24/7 Registered Nursing & Emergency Support",
      "Spacious, Air-Conditioned En-suite Rooms",
      "Personalized Nutrition & Dietician-Planned Meals",
      "Physical Therapy & Daily Recreational Activities",
      "Regular Medical Checkups by Visiting Doctors"
    ],
    features: [
      "24/7 Nurse Station & Vital Signs Surveillance",
      "Physiotherapy & Mobility Enhancement Exercises",
      "Dementia & Alzheimer's Compassionate Support",
      "Respite Care & Short-term Recovery Stays",
      "Family Visits & Video Call Assistance for Diaspora Relatives"
    ],
    targetAudience: "Seniors seeking peaceful residential care, elderly recovering from stroke/illness, or families wanting 24/7 supervised professional care for their aging loved ones."
  },
  {
    id: "caregiving-services",
    category: "caregiving",
    title: "In-Home Caregiving Services",
    tagline: "Dedicated Professional Caregivers Delivered directly to Your Home",
    shortDescription: "Personalized home care services for senior citizens, post-surgery patients, and individuals needing daily assistance in Akure and across Ondo State.",
    fullDescription: "We bring compassionate clinical caregiving right into your home. Whether your loved one needs full-time live-in assistance, shift-based support, post-operative nursing, or companion care, our thoroughly vetted and certified caregivers assist with personal hygiene, medication reminders, meal preparation, mobility, and emotional companionship.",
    image: heroImg,
    icon: "HeartHandshake",
    highlights: [
      "Vetted, Background-Checked Certified Caregivers",
      "Live-In or Day/Night Shift Care Plans",
      "Post-Operative & Stroke Recovery Rehabilitation",
      "Companion Care & Daily Living Support",
      "Routine Care Reports Sent to Family Members"
    ],
    features: [
      "Bathing, Grooming & Hygiene Assistance",
      "Medication Administration & Schedule Compliance",
      "Wound Dressing & Catheter Care",
      "Vital Signs Tracking (BP, Blood Glucose, Pulse)",
      "Light Housekeeping & Nutritious Meal Preparation"
    ],
    targetAudience: "Families in Akure looking for trusted in-home caregivers for parents, post-op patients needing recovery help, or individuals managing chronic conditions."
  },
  {
    id: "caregiving-academy",
    category: "academy",
    title: "Healthopedia Caregiving Academy",
    tagline: "Empowering Professional Caregivers with Certified Training & Global Opportunities",
    shortDescription: "A premier health training institute in Akure offering practical and theoretical certification courses for aspiring caregivers and healthcare assistants.",
    fullDescription: "The Healthopedia Caregiving Academy is dedicated to raising world-class healthcare assistants and professional caregivers. Our curriculum combines hands-on clinical simulation, CPR/First Aid training, elderly care ethics, dementia management, and practical internship placements at our care home and partner hospitals in Ondo State.",
    image: academyImg,
    icon: "GraduationCap",
    highlights: [
      "Recognized Certification & Practical Clinical Internship",
      "Experienced Medical Instructors & Modern Skills Lab",
      "Flexible Weekday & Weekend Training Cohorts",
      "Career Guidance & International Caregiving Pathways",
      "Job Placement Opportunities for Top Graduates"
    ],
    features: [
      "Comprehensive Caregiving Fundamentals",
      "Emergency First Aid & Basic Life Support (BLS)",
      "Senior Mental Health & Dementia Care Specialist Modules",
      "Patient Transfer & Ergonomics Training",
      "Caregiver Ethics & Communication Skills"
    ],
    targetAudience: "Aspiring healthcare workers, nursing assistants, youth seeking marketable health skills, or professionals preparing for caregiving roles in Nigeria or abroad."
  },
  {
    id: "mobile-healthcare",
    category: "mobile-healthcare",
    title: "Mobile Healthcare Services",
    tagline: "Clinical Diagnostics, Dental Care & Drug Delivery at Your Doorstep in Akure",
    shortDescription: "Convenient mobile laboratory tests, home dental hygiene, prescription medication delivery, and home doctor visits brought directly to your doorstep.",
    fullDescription: "Skip hospital queues and transportation stress. Healthopedia Mobile Healthcare brings essential medical services directly to homes across Akure and Ondo State. Our mobile medical teams perform phlebotomy and diagnostic tests, deliver prescribed medications with pharmacist consultations, and provide home dental checks for elderly or bedridden patients.",
    image: mobileHealthImg,
    icon: "Stethoscope",
    highlights: [
      "Mobile Lab Blood & Urine Sample Collection",
      "Prescription Refills & Doorstep Drug Delivery",
      "Home Dental Inspection & Preventive Hygiene",
      "Home Doctor Visits & Health Assessments",
      "Fast Digital Results Delivered via Email/WhatsApp"
    ],
    features: [
      "Full Body Health Screening & Diabetes Panels",
      "Malaria, PCV, Typhoid & Lipid Profile Testing",
      "Elderly Oral Hygiene & Denture Maintenance at Home",
      "Temperature-Controlled Medication Transportation",
      "Scheduled Monthly Health Maintenance Visits"
    ],
    targetAudience: "Elderly persons with limited mobility, busy professionals in Akure, patients recovering at home, and families needing regular home health checkups."
  }
];

export const ACADEMY_COURSES: AcademyCourse[] = [
  {
    id: "basic-caregiver-cert",
    title: "Certificate in Professional Caregiving",
    code: "HPA-101",
    level: "Basic",
    duration: "6 Weeks (4 Weeks Theory/Practical + 2 Weeks Hospital Attachment)",
    format: "Full-Time (Weekday) or Part-Time (Weekend)",
    overview: "Designed for individuals seeking foundational skills in home caregiving, basic patient hygiene, communication, and vital signs monitoring.",
    curriculum: [
      "Introduction to Caregiving & Ethical Responsibilities",
      "Anatomy & Physiology Essentials",
      "Personal Hygiene, Bed Bathing & Skin Care",
      "Vital Signs Monitoring (BP, Temperature, Pulse, Blood Glucose)",
      "Feeding Techniques & Nutrition in Caregiving",
      "Practical Clinical Internship at Healthopedia Care Home"
    ],
    careerProspects: [
      "Home Caregiver in Nigeria",
      "Private Nursing Aide",
      "Care Home Assistant",
      "Foundation for Overseas Nursing/Care Opportunities"
    ],
    entryRequirements: [
      "Minimum of SSCE / WASSCE / NECO",
      "Valid ID Card (NIN, Voter Card, or Passport)",
      "Passionate interest in healthcare and patient care"
    ],
    certificationName: "Certificate of Completion in Professional Caregiving (HPA)",
    badgeText: "Most Popular Cohort"
  },
  {
    id: "advanced-elderly-care",
    title: "Professional Diploma in Advanced Elderly & Dementia Care",
    code: "HPA-202",
    level: "Professional Diploma",
    duration: "12 Weeks (8 Weeks Intensive + 4 Weeks Clinical Residency)",
    format: "Full-Time (Weekday)",
    overview: "An in-depth professional program focusing on geriatric care, dementia management, palliative care, and post-stroke rehabilitation skills.",
    curriculum: [
      "Gerontology & Physiology of Aging",
      "Alzheimer's, Dementia & Cognitive Support Strategies",
      "Post-Stroke Rehabilitation & Mobility Exercises",
      "Palliative & End-of-Life Compassionate Care",
      "Infection Prevention & Wound Care Assist",
      "Emergency First Aid & Basic Life Support (BLS) Certification",
      "Comprehensive Clinical Practicum"
    ],
    careerProspects: [
      "Senior Geriatric Caregiver",
      "Care Home Supervisor / Shift Lead",
      "Private Senior Care Consultant",
      "Hospital Ward Assistant"
    ],
    entryRequirements: [
      "SSCE with prior caregiving experience OR Diploma/Degree in Health Science/Nursing",
      "Passing entrance interview with Academy Board"
    ],
    certificationName: "Diploma in Advanced Geriatric & Dementia Caregiving",
    badgeText: "Advanced Career Level"
  },
  {
    id: "cpr-first-aid-cert",
    title: "Cardiopulmonary Resuscitation (CPR) & First Aid Specialist",
    code: "HPA-105",
    level: "Certification",
    duration: "1 Week Intensive (Weekend Workshop)",
    format: "Part-Time (Weekend)",
    overview: "Hands-on emergency response training covering CPR, AED usage, choking intervention, burn management, and emergency stabilization.",
    curriculum: [
      "Adult, Child & Infant CPR Simulation",
      "Automated External Defibrillator (AED) Training",
      "Choking Emergency Protocols (Heimlich Maneuver)",
      "Managing Hemorrhage, Fractures & Burns",
      "Basic Medical Triage & Emergency Call Protocols"
    ],
    careerProspects: [
      "Certified First Responder Aide",
      "School / Workplace Safety Caregiver",
      "Enhanced Resume Credential for Overseas Care Workers"
    ],
    entryRequirements: [
      "Open to all healthcare workers, caregivers, teachers, and interested public"
    ],
    certificationName: "Certified First Aid & BLS Provider (Healthopedia Academy)",
    badgeText: "Essential Skill"
  }
];

export const MOBILE_SERVICES: MobileServiceItem[] = [
  {
    id: "mobile-lab",
    title: "Mobile Laboratory Diagnostics",
    description: "Certified medical phlebotomists visit your Akure residence to collect blood, urine, or swab samples with strict sterile protocols and quick digital lab results.",
    icon: "FlaskConical",
    image: mobileHealthImg,
    keyBenefits: [
      "Zero travel or hospital waiting rooms",
      "Pain-free venous blood sampling by experienced lab tech",
      "Fast PDF test report sent via WhatsApp & Email within 24 hours",
      "Confidential & doctor-reviewed test summaries"
    ],
    popularOfferings: [
      "Senior Wellness Screening Panel (CBC, Kidney, Liver, Blood Sugar, Cholesterol)",
      "Fasting Blood Glucose & HbA1c Diabetes Tracking",
      "Full Lipid Profile (Cholesterol, HDL, LDL, Triglycerides)",
      "Urinalysis, MP (Malaria), PCV & Genotype Tests",
      "Prostate Specific Antigen (PSA) Test for Senior Men"
    ],
    processSteps: [
      "Book your preferred test online or via WhatsApp",
      "Our mobile lab technologist confirms your location in Akure",
      "Painless sample collection in the comfort of your home",
      "Receive certified digital test report and clinical recommendations"
    ]
  },
  {
    id: "home-dental",
    title: "Home Dental Hygiene & Oral Care",
    description: "Gentle oral healthcare for seniors, bedridden patients, and individuals needing routine dental inspections, denture cleaning, and oral hygiene education at home.",
    icon: "Smile",
    image: careHomeImg,
    keyBenefits: [
      "Tailored for elderly patients who find clinic visits painful",
      "Painless oral mucosa inspection & tooth decay screening",
      "Custom denture cleaning, adjustment advice & dry mouth relief",
      "Preventive oral hygiene guidance for caregivers"
    ],
    popularOfferings: [
      "Elderly In-Home Oral Health Assessment",
      "Denture Inspection, Cleaning & Comfort Fitting Advice",
      "Periodontal Health Check & Dry Mouth Care Protocol",
      "Caregiver Instruction on Assisted Toothbrushing for Seniors"
    ],
    processSteps: [
      "Schedule home dental assessment",
      "Mobile dental hygienist visits with portable dental kit",
      "Comprehensive oral exam & gentle cleaning",
      "Personalized oral care plan provided"
    ]
  },
  {
    id: "drug-delivery",
    title: "Prescription Medication & Refill Delivery",
    description: "Never run out of essential blood pressure, diabetes, or arthritis medications. We source authentic drugs from certified pharmacies and deliver them directly to your home in Akure.",
    icon: "Pill",
    image: heroImg,
    keyBenefits: [
      "100% Genuine NAFDAC-approved medications guaranteed",
      "Automatic monthly refill reminders for chronic conditions",
      "Pharmacist medication counseling and pill organizer filling",
      "Doorstep delivery across Akure, Ondo, and neighboring areas"
    ],
    popularOfferings: [
      "Monthly Hypertension & Diabetes Medication Refills",
      "Pill Dispenser Organizer & Dosage Chart Setup",
      "Supplements & Elderly Clinical Nutrition Drinks (Ensure, Glucerna)",
      "Wound Care Supplies & Medical Consumables Delivery"
    ],
    processSteps: [
      "Upload doctor's prescription or send drug name",
      "Licensed pharmacist verifies dosage & authenticity",
      "Prompt delivery to your home in Akure",
      "Clear usage counseling provided by delivery clinician"
    ]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test-1",
    clientName: "Engr. Olabode & Family",
    relationship: "Son of Resident (Resident in UK, Parent in Akure)",
    location: "London, UK / Akure, Ondo State",
    quote: "Healthopedia Home Care gave my 82-year-old mother a second home in Akure. Living abroad used to keep me awake with worry, but their weekly video updates and 24/7 nursing care give me total peace of mind.",
    fullStory: "When my father passed away, my mother lived alone in Oba Ile, Akure. Managing her hypertension and arthritis remotely was nearly impossible. After researching top home care providers, we enrolled her in Healthopedia Elderly Care Home. The nursing staff treated her with royal dignity. Her blood pressure is stable, she has made wonderful friends, and the facility is sparkling clean!",
    rating: 5,
    serviceCategory: "Elderly & Nursing Care Home",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
    date: "June 2026"
  },
  {
    id: "test-2",
    clientName: "Mrs. Folashade Akintoye",
    relationship: "Daughter of Post-Op Patient",
    location: "Alagbaka, Akure",
    quote: "The in-home caregiver sent by Healthopedia after my mother's hip replacement surgery was an absolute angel. Highly professional, compassionate, and punctual.",
    fullStory: "My mother required round-the-clock post-surgery support after her hip operation. Healthopedia dispatched Sister Blessing, a certified caregiver, to our home in Alagbaka. She managed wound dressing, assisted with physio exercises, and kept my mother's spirits high. In just 6 weeks, mama was walking comfortably with a frame again!",
    rating: 5,
    serviceCategory: "Caregiving Services",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80",
    date: "May 2026"
  },
  {
    id: "test-3",
    clientName: "Emmanuel Adeyemi",
    relationship: "Academy Graduate (Cohort 14)",
    location: "Akure, Ondo State",
    quote: "The training at Healthopedia Caregiving Academy was top-notch. The practical hands-on clinical experience enabled me to secure a care assistant role immediately after graduation!",
    fullStory: "I enrolled in the Certificate in Professional Caregiving program after secondary school. The instructors were patient, well-experienced, and taught us modern caregiving standards. The clinical internship at Healthopedia's Care Home gave me real confidence in managing vital signs, dementia patients, and first aid. I am now happily employed!",
    rating: 5,
    serviceCategory: "Caregiving Academy",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
    date: "April 2026"
  },
  {
    id: "test-4",
    clientName: "Chief Dr. A. Ogunleye",
    relationship: "Retiree & Mobile Lab Client",
    location: "Ijadualo Area, Akure",
    quote: "Getting my blood sugar and cholesterol tested at home without standing in hospital queues in Akure is a blessing. Their mobile healthcare team is fast and gentle.",
    fullStory: "As an 76-year-old retiree with knee pain, visiting diagnostic centers in Akure was always exhausting. Healthopedia's mobile laboratory team visits my residence monthly. The phlebotomist is extremely skilled, and I get my detailed PDF test reports on WhatsApp the next day. Excellent service!",
    rating: 5,
    serviceCategory: "Mobile Healthcare",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80",
    date: "March 2026"
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "blog-1",
    title: "5 Essential Care Tips for Aging Parents in Akure: A Guide for Families",
    slug: "essential-care-tips-aging-parents-akure",
    excerpt: "Discover practical strategies for managing nutrition, mobility, blood pressure, and mental wellbeing for elderly loved ones at home in Ondo State.",
    content: [
      "Caring for aging parents is one of the most sacred responsibilities in Nigerian culture, yet modern work schedules and distance can make continuous care challenging.",
      "1. Prioritize Hydration and Balanced Local Diets: Seniors often lose their sense of thirst. Ensure easy access to clean water, vegetable-rich soups (like efo riro prepared with low sodium), and easily digestible grains.",
      "2. Prevent Fall Hazards at Home: Inspect living spaces for loose rugs, dim lighting, or slippery bathroom tiles. Installing sturdy grab bars in bathrooms significantly reduces fall risks.",
      "3. Establish a Consistent Medication Schedule: Use labeled pill organizers and set smartphone alarms to prevent missed hypertension or diabetes medication dosages.",
      "4. Encourage Social Interaction: Isolation accelerates cognitive decline. Ensure elderly relatives engage in church activities, community gatherings, or supervised daily walks in the neighborhood.",
      "5. Partner with Professional Caregivers: When full-time home support is needed, engaging certified caregivers from Healthopedia Home Care ensures proper vital sign monitoring and compassionate companion care."
    ],
    category: "Elderly Care",
    author: {
      name: "Dr. O. Babalola",
      role: "Medical Director, Healthopedia Care",
      avatar: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=200&q=80"
    },
    date: "July 12, 2026",
    readTime: "4 min read",
    image: heroImg,
    tags: ["Elderly Care", "Health Tips", "Akure", "Senior Health"]
  },
  {
    id: "blog-2",
    title: "Why Caregiving is Becoming One of the Most In-Demand Careers Globally",
    slug: "why-caregiving-in-demand-career-globally",
    excerpt: "Learn how professional caregiver certification opens doors in healthcare, private nursing, and international health sector opportunities.",
    content: [
      "Global demographic shifts show an increasing aging population across Europe, North America, and urban Africa, making professional caregiving one of the fastest-growing sectors.",
      "At Healthopedia Caregiving Academy in Akure, our students receive training aligned with international care standards—covering vital signs, dementia care, first aid, and patient ergonomics.",
      "Whether you aim to serve in private healthcare homes in Nigeria or pursue international health pathways, certified caregiving equips you with practical skills that save lives and build rewarding careers.",
      "Key competencies gained at the Academy include CPR/BLS certification, infection prevention, bed-side nursing care, and empathetic patient communication."
    ],
    category: "Academy News",
    author: {
      name: "Mrs. Grace Oladipo",
      role: "Head of Training, Caregiving Academy",
      avatar: "https://images.unsplash.com/photo-1594824813566-7885a3977336?auto=format&fit=crop&w=200&q=80"
    },
    date: "June 28, 2026",
    readTime: "5 min read",
    image: academyImg,
    tags: ["Caregiving Academy", "Career Opportunities", "Healthcare Training"]
  },
  {
    id: "blog-3",
    title: "Mobile Lab Testing vs Hospital Visits: Convenience for Seniors in Ondo State",
    slug: "mobile-lab-testing-vs-hospital-visits",
    excerpt: "How home blood collection and mobile diagnostics protect vulnerable seniors from hospital stress and infectious exposure.",
    content: [
      "For elderly individuals with arthritis, stroke history, or mobility limitations, travelling to diagnostic clinics and enduring long queues can worsen health conditions.",
      "Healthopedia Mobile Healthcare delivers sterile, professional phlebotomy services right to your home in Akure. Our certified technologists collect blood and urine samples gently and deliver accurate digital reports directly to your doctor or phone.",
      "Benefits include zero waiting room exposure, customized testing panels (lipid profiles, fasting glucose, kidney/liver function), and stress-free sample collection in familiar home comfort."
    ],
    category: "Nutrition & Health",
    author: {
      name: "Pharmacist K. Adeleke",
      role: "Mobile Health Coordinator",
      avatar: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=200&q=80"
    },
    date: "June 15, 2026",
    readTime: "3 min read",
    image: mobileHealthImg,
    tags: ["Mobile Healthcare", "Lab Tests", "Akure", "Diagnostics"]
  }
];

export const FAQS: FaqItem[] = [
  {
    id: "faq-1",
    category: "Care Home & Nursing",
    question: "Where is the Healthopedia Elderly Care Home located in Akure?",
    answer: "Our Care Home facility is located in a quiet, secure, and accessible area in Akure, Ondo State (Off Oba Ile Road / Alagbaka Extension). Families are welcome to schedule a facility tour before enrollment."
  },
  {
    id: "faq-2",
    category: "Care Home & Nursing",
    question: "What items and services are included in the Care Home residential fee?",
    answer: "The residential fee covers 24/7 nursing supervision, furnished en-suite accommodation, 3 dietician-planned meals plus snacks daily, laundry services, vital signs monitoring, physical therapy sessions, and routine medical checkups."
  },
  {
    id: "faq-3",
    category: "Caregiving Services",
    question: "Can I get a live-in caregiver for my parent at our home in Akure or Ondo State?",
    answer: "Yes! We offer flexible in-home caregiver options including 24/7 live-in care, day shift care (8 AM - 5 PM), night shift care, and weekend relief care. All caregivers undergo thorough background checks and clinical vetting."
  },
  {
    id: "faq-4",
    category: "Caregiving Services",
    question: "How do relatives living in the UK, US, or Lagos monitor care for parents in Akure?",
    answer: "We provide weekly care logs, vital signs trend reports, and scheduled video calls. Families receive real-time updates regarding medication compliance, doctor visits, and overall wellbeing."
  },
  {
    id: "faq-5",
    category: "Caregiving Academy",
    question: "What are the requirements to register at the Healthopedia Caregiving Academy?",
    answer: "Applicants require a minimum of SSCE/NECO, a valid identity card, 2 passport photographs, and a passion for caregiving. No prior medical background is required for the Basic Certificate course."
  },
  {
    id: "faq-6",
    category: "Caregiving Academy",
    question: "Do Academy students get practical clinical training?",
    answer: "Yes, every course includes mandatory hands-on clinical simulation in our skills lab and a 2-4 week practical attachment at Healthopedia Care Home and partner medical facilities in Ondo State."
  },
  {
    id: "faq-7",
    category: "Mobile Healthcare",
    question: "How quickly can I get mobile laboratory test results in Akure?",
    answer: "Routine tests (fasting blood sugar, malaria, PCV, lipid profile) are delivered within 12 to 24 hours via WhatsApp PDF and email. Specialized lab panels may take 24-48 hours."
  },
  {
    id: "faq-8",
    category: "Mobile Healthcare",
    question: "How do I order prescription drug delivery to my house in Akure?",
    answer: "Simply send us your doctor's prescription via our website form or WhatsApp line (08062244744). Our licensed pharmacist will verify the medications and coordinate swift doorstep delivery."
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Compassionate Elder Care in Akure",
    category: "Care Home",
    image: careHomeImg,
    description: "Our comfortable, air-conditioned nursing home living area designed for senior safety and relaxation."
  },
  {
    id: "gal-2",
    title: "Caregiving Academy Practical Class",
    category: "Academy Training",
    image: academyImg,
    description: "Academy students practicing patient transfer techniques and vital signs monitoring under instructor supervision."
  },
  {
    id: "gal-3",
    title: "Mobile Laboratory Home Visit",
    category: "Mobile Visits",
    image: mobileHealthImg,
    description: "Our certified mobile health clinician collecting a blood sample gently at a client's home in Akure."
  },
  {
    id: "gal-4",
    title: "In-Home Senior Companion Care",
    category: "Care Home",
    image: heroImg,
    description: "Dedicated Healthopedia caregiver assisting an elderly client during daily exercise and conversation."
  }
];

export const WHY_CHOOSE_US = [
  {
    icon: "ShieldCheck",
    title: "100% Certified & Vetted Staff",
    description: "Every caregiver, nurse, and clinician undergoes stringent background verification, medical screening, and ongoing clinical evaluation."
  },
  {
    icon: "Clock",
    title: "24/7 Nursing Supervision",
    description: "Around-the-clock emergency medical response and nursing care so your loved ones are never left unattended."
  },
  {
    icon: "Heart",
    title: "Person-Centered Compassion",
    description: "We treat every resident and home client as family—respecting their personal preferences, cultural dignity, and independence."
  },
  {
    icon: "Globe",
    title: "Diaspora Family Portal",
    description: "Seamless digital reporting, video updates, and direct lines for children living abroad or in other states managing parents' care in Akure."
  }
];
