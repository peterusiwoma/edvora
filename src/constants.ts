import { 
  Globe, 
  School, 
  User, 
  Briefcase, 
  BookOpen, 
  Settings, 
  Cpu, 
  Zap, 
  Shield 
} from 'lucide-react';

export const BRAND = {
  name: 'EDVORA',
  tagline: 'At EDVORA, we design and develop high-quality websites that help businesses, schools, and individuals establish a strong digital presence. From custom websites to school portals and portfolios, we deliver solutions that are fast, responsive, and built for growth.',
  email: 'edvora.ng@gmail.com',
  phones: ['+234 913 777 2630', '+234 916 335 7393'],
  locations: {
    main: 'Wukari, Taraba State',
    headOffice: 'Jalingo, Taraba State'
  },
  socials: {
    twitter: '#',
    linkedin: '#',
    github: '#',
    instagram: '#'
  }
};

export const SERVICES = [
  {
    id: 'web-design',
    title: 'Website Design & Development',
    description: 'Custom, high-performance websites tailored to your brand identity and business goals.',
    icon: Globe,
    benefits: ['Responsive Design', 'SEO Optimized', 'Fast Loading']
  },
  {
    id: 'school-portal',
    title: 'School Portal Development',
    description: 'Comprehensive educational management systems for schools, teachers, and students.',
    icon: School,
    benefits: ['Student Tracking', 'Result Management', 'Secure Access']
  },
  {
    id: 'portfolio',
    title: 'Portfolio Websites',
    description: 'Showcase your personal brand or creative work with a stunning, professional portfolio.',
    icon: User,
    benefits: ['Personal Branding', 'Project Gallery', 'Contact Integration']
  },
  {
    id: 'business',
    title: 'Business Websites',
    description: 'Professional web presence for companies to build trust and attract new clients.',
    icon: Briefcase,
    benefits: ['Lead Generation', 'Brand Credibility', 'Service Showcasing']
  },
  {
    id: 'edtech',
    title: 'Educational Platforms',
    description: 'E-learning solutions and platforms designed to facilitate modern digital learning.',
    icon: BookOpen,
    benefits: ['Course Management', 'Interactive Content', 'User Analytics']
  },
  {
    id: 'maintenance',
    title: 'Maintenance & Optimization',
    description: 'Keeping your digital assets secure, up-to-date, and performing at their best.',
    icon: Settings,
    benefits: ['Regular Updates', 'Security Audits', 'Performance Tuning']
  }
];

export const PORTFOLIO = [
  {
    id: 1,
    title: 'EduStream Portal',
    category: 'School Portal',
    description: 'A full-scale management system for a leading secondary school.',
    image: 'https://picsum.photos/seed/edustream/800/600',
    tech: ['React', 'Firebase', 'Tailwind'],
  },
  {
    id: 2,
    title: 'TechNova Solutions',
    category: 'Business Website',
    description: 'Corporate website for a fintech startup with interactive elements.',
    image: 'https://picsum.photos/seed/technova/800/600',
    tech: ['Next.js', 'Framer Motion', 'PostgreSQL'],
  },
  {
    id: 3,
    title: 'Creative Lens',
    category: 'Portfolio',
    description: 'Minimalist portfolio for a professional photographer.',
    image: 'https://picsum.photos/seed/creative/800/600',
    tech: ['React', 'Three.js', 'GSAP'],
  },
  {
    id: 4,
    title: 'LearnHub LMS',
    category: 'Educational Platform',
    description: 'Online learning platform with video courses and quizzes.',
    image: 'https://picsum.photos/seed/learnhub/800/600',
    tech: ['React', 'Node.js', 'MongoDB'],
  }
];

export const TESTIMONIALS = [
  {
    name: 'Sarah Johnson',
    role: 'School Principal',
    content: 'EDVORA transformed our manual processes into a seamless digital experience. Our parents love the new portal!',
    avatar: 'https://i.pravatar.cc/150?u=sarah'
  },
  {
    name: 'Michael Chen',
    role: 'Startup Founder',
    content: 'The team at EDVORA is exceptional. They delivered a high-converting website that exceeded our expectations.',
    avatar: 'https://i.pravatar.cc/150?u=michael'
  },
  {
    name: 'Amina Bello',
    role: 'Creative Director',
    content: 'Professional, creative, and technically sound. EDVORA is our go-to for all things digital.',
    avatar: 'https://i.pravatar.cc/150?u=amina'
  }
];

export const STATS = [
  { label: 'Projects Completed', value: '50+', icon: Zap },
  { label: 'Happy Clients', value: '30+', icon: User },
  { label: 'Years Experience', value: '5+', icon: Cpu },
  { label: 'Secure Solutions', value: '100%', icon: Shield },
];
