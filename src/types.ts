export type NavPage = 
  | 'home'
  | 'about'
  | 'services'
  | 'academy'
  | 'mobile-health'
  | 'gallery'
  | 'testimonials'
  | 'blog'
  | 'faq'
  | 'contact';

export type ServiceCategory = 
  | 'elderly-care'
  | 'caregiving'
  | 'academy'
  | 'mobile-healthcare';

export interface ServiceItem {
  id: string;
  category: ServiceCategory;
  title: string;
  tagline: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  icon: string;
  highlights: string[];
  features: string[];
  targetAudience: string;
}

export interface AcademyCourse {
  id: string;
  title: string;
  code: string;
  level: 'Basic' | 'Intermediate' | 'Professional Diploma' | 'Certification';
  duration: string;
  format: 'Full-Time (Weekday)' | 'Part-Time (Weekend)' | 'Flexible Clinical' | 'Full-Time (Weekday) or Part-Time (Weekend)';
  overview: string;
  curriculum: string[];
  careerProspects: string[];
  entryRequirements: string[];
  certificationName: string;
  badgeText: string;
}

export interface MobileServiceItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  image: string;
  keyBenefits: string[];
  popularOfferings: string[];
  processSteps: string[];
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string[];
  category: 'Elderly Care' | 'Post-Op Recovery' | 'Nutrition & Health' | 'Caregiver Tips' | 'Academy News';
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  date: string;
  readTime: string;
  image: string;
  tags: string[];
}

export interface Testimonial {
  id: string;
  clientName: string;
  relationship: string;
  location: string;
  quote: string;
  fullStory: string;
  rating: number;
  serviceCategory: string;
  avatar: string;
  date: string;
}

export interface FaqItem {
  id: string;
  category: 'Care Home & Nursing' | 'Caregiving Services' | 'Caregiving Academy' | 'Mobile Healthcare' | 'Pricing & Booking';
  question: string;
  answer: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Care Home' | 'Academy Training' | 'Mobile Visits' | 'Community Care' | 'Facilities';
  image: string;
  description: string;
}

export interface BookingFormData {
  serviceCategory: string;
  subService: string;
  fullName: string;
  phone: string;
  email: string;
  address: string;
  preferredDate: string;
  preferredTime: string;
  notes: string;
}

export interface AcademyApplicationData {
  fullName: string;
  phone: string;
  email: string;
  qualification: string;
  courseName: string;
  preferredSchedule: string;
}
