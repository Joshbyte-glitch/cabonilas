import ojtNetwork from '../assets/OJT PICTURES/1d4b0632-297a-4113-8b28-55c5b0f63134.jpg';
import ojtDesktop from '../assets/OJT PICTURES/bb1579e4-f5d3-4da3-a932-2957b801a20a.jpg';
import ojtHardware from '../assets/OJT PICTURES/12a61566-c2d2-4cd8-a073-0d8902509a76.jpg';
import ojtPrinter from '../assets/OJT PICTURES/fad6e0e3-f4df-43b2-ac80-c5f29eb8d91f.jpg';
import ojtOffice from '../assets/OJT PICTURES/03321ae5-0e87-4424-ad89-9d59153420bc.jpg';
import ojtRack from '../assets/OJT PICTURES/6eeb1f65-2c9b-418b-889f-da45fde9b8f7.jpg';
import ojtWorkspace from '../assets/OJT PICTURES/c83cc5e8-84d2-4e57-860c-387afe1ef995.jpg';
import ojtToyota from '../assets/OJT PICTURES/1b4312c9-577c-444a-a98c-47a206fa6f73.jpg';
import kioskonnektHome from '../assets/kiosk/kioskonnekt.png';
import kioskonnektProfile from '../assets/kiosk/kioskonnekt1.png';
import kioskonnektDocuments from '../assets/kiosk/kioskonnekt3.png';
import kioskonnektInterview from '../assets/kiosk/kioskonnekt4.png';
import kioskonnektSummary from '../assets/kiosk/kioskonnekt5.png';
import sabaySayawImage from '../assets/Sabay Sayaw/642664000_940621118350075_4105495081760495632_n.jpg';

export type SocialLink = { label: string; href: string; icon: 'github' | 'linkedin' | 'twitter' | 'email' };
export type Project = {
  slug: string; title: string; eyebrow: string; summary: string; description: string; problem: string; solution: string;
  image: string; gallery: string[]; tags: string[]; stack: string[]; liveUrl: string; githubUrl: string; featured: boolean;
};
export type Skill = { name: string; level: number; category: 'Development' | 'Design' | 'Tools' };
export type TimelineItem = { period: string; title: string; organization: string; description: string };
export type Note = { slug: string; title: string; date: string; excerpt: string; readTime: string; content: string[] };

export const site = {
  name: 'Josh Brandon J. Cabonilas', role: 'Networking & IT Support Professional',
  email: 'joshbrandoncabonilas@gmail.com', location: 'Valenzuela City, Metro Manila, Philippines',
  pitch: 'BSIT graduate focused on computer networking, LAN and IP configuration, Linux fundamentals, IT support, troubleshooting, and cybersecurity principles.',
  availability: 'Seeking an entry-level networking, IT support, or cybersecurity opportunity',
  resumeUrl: '/resume',
  social: [
    { label: 'GitHub', href: 'https://github.com/joshbyte-glitch', icon: 'github' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/josh-brandon-cabonilas-5267b2411/', icon: 'linkedin' },
    { label: 'X / Twitter', href: 'https://x.com/', icon: 'twitter' },
    { label: 'Email', href: 'mailto:joshbrandoncabonilas@gmail.com', icon: 'email' },
  ] satisfies SocialLink[],
};

export const projects: Project[] = [
  {
    slug: 'petcare-ecommerce', title: 'Petcare E-Commerce Website', eyebrow: 'Academic project',
    summary: 'An e-commerce platform for pet food, supplies, accessories, and grooming products.',
    description: 'A web-based shopping experience designed to help pet owners browse and purchase pet care products with clear product categories and pet care recommendations.',
    problem: 'Pet owners needed a convenient, organized online destination for food, supplies, accessories, and grooming products.',
    solution: 'I created a responsive storefront with product discovery features, an organized catalog, and practical pet care recommendation content.',
    image: 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?auto=format&fit=crop&w=1200&q=85',
    gallery: ['https://images.unsplash.com/photo-1601758228041-f3b2795255f1?auto=format&fit=crop&w=1600&q=85','https://images.unsplash.com/photo-1450778869180-41d0601e046e?auto=format&fit=crop&w=1600&q=85','https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=1600&q=85'],
    tags: ['E-Commerce','React','Web'], stack: ['HTML','CSS','JavaScript','React','Supabase'], liveUrl: 'https://example.com', githubUrl: 'https://github.com/joshbyte-glitch', featured: true,
  },
  {
    slug: 'sabay-sayaw-rhythm', title: 'Sabay Sayaw', eyebrow: 'Academic rhythm game',
    summary: 'A rhythm game where players match arrow-key prompts to the beat.',
    description: 'An interactive browser game that challenges players to follow timed arrow-key prompts and build a strong sense of rhythm.',
    problem: 'Players needed an engaging way to practice timing and coordination through a simple, responsive rhythm game.',
    solution: 'I built keyboard-based gameplay with visual prompts and timing feedback in a focused, easy-to-play interface.',
    image: sabaySayawImage,
    gallery: [sabaySayawImage],
    tags: ['Game','JavaScript','Interaction'], stack: ['HTML','CSS','JavaScript'], liveUrl: 'https://example.com', githubUrl: 'https://github.com/joshbyte-glitch', featured: true,
  },
  {
    slug: 'toyota-ojt-it-support', title: 'Toyota OJT — IT & Networking Support', eyebrow: 'On-the-job training',
    summary: 'Hands-on workplace experience in network equipment, desktop hardware, office devices, and IT support activities.',
    description: 'During my BSIT on-the-job training at Toyota Quezon Avenue, Inc., I assisted around workplace IT operations involving network cabinets, desktop hardware, office equipment, cabling, and technical support areas.',
    problem: 'The workplace needed dependable handling of computers, peripherals, network connections, and office technology while maintaining a safe and organized operating environment.',
    solution: 'I supported basic troubleshooting and equipment-handling activities, assisted with cable and network equipment areas, inspected desktop components, and worked with office devices under the guidance of workplace staff.',
    image: ojtNetwork,
    gallery: [ojtNetwork, ojtRack, ojtDesktop, ojtHardware, ojtPrinter, ojtOffice, ojtWorkspace, ojtToyota],
    tags: ['Networking','IT Support','Hardware','Troubleshooting'], stack: ['LAN','IP Configuration','Desktop Hardware','Windows','Linux'], liveUrl: '', githubUrl: '', featured: true,
  },
  {
    slug: 'kioskonnekt', title: 'KiosKonnekt', eyebrow: 'AI admissions kiosk',
    summary: 'An AI-powered university admissions kiosk that guides incoming freshmen through a structured interview process.',
    description: 'KiosKonnekt is an interactive admissions system that collects applicant information, supports document scanning, conducts AI-guided interview questions, and provides a final review and submission flow.',
    problem: 'University admissions applicants needed a clear, guided, and accessible process for completing interviews and submitting required information without becoming overwhelmed.',
    solution: 'I created a touch-friendly kiosk experience with four focused stages: profile entry, document scanning, AI interview, and final review and confirmation.',
    image: kioskonnektHome,
    gallery: [kioskonnektHome, kioskonnektProfile, kioskonnektDocuments, kioskonnektInterview, kioskonnektSummary],
    tags: ['AI','Admissions','Kiosk','React'], stack: ['React','JavaScript','AI Interview','Document Scanning'], liveUrl: 'https://kioskonnekt-react.onrender.com/', githubUrl: 'https://github.com/joshbyte-glitch', featured: true,
  },
];

export const skills: Skill[] = [
  { name: 'LAN & IP Configuration', level: 86, category: 'Tools' }, { name: 'Network Troubleshooting', level: 88, category: 'Tools' },
  { name: 'Cabling & Connectivity', level: 82, category: 'Tools' }, { name: 'IT Support', level: 88, category: 'Tools' },
  { name: 'Hardware Troubleshooting', level: 86, category: 'Tools' }, { name: 'Linux (LF101)', level: 78, category: 'Tools' },
  { name: 'Windows', level: 90, category: 'Tools' }, { name: 'Microsoft Office', level: 86, category: 'Tools' },
  { name: 'Computer Networks', level: 84, category: 'Development' }, { name: 'Information Security', level: 80, category: 'Development' },
  { name: 'Systems Analysis & Design', level: 78, category: 'Development' }, { name: 'Database Management', level: 76, category: 'Development' },
  { name: 'HTML & CSS', level: 80, category: 'Development' }, { name: 'JavaScript', level: 78, category: 'Development' },
  { name: 'Git & GitHub', level: 82, category: 'Tools' }, { name: 'VS Code', level: 84, category: 'Tools' },
  { name: 'Figma', level: 78, category: 'Design' }, { name: 'UI/UX Design', level: 74, category: 'Design' },
];

export const timeline: TimelineItem[] = [
  { period: 'On-the-Job Training', title: 'IT & Networking Trainee', organization: 'Toyota Quezon Avenue, Inc.', description: 'Assisted with desktop and laptop workstation areas, inspected desktop internal components, handled network cabinets and patch cabling, supported office equipment, and participated in workplace IT and technical support activities.' },
  { period: 'Bachelor’s Degree', title: 'Bachelor of Science in Information Technology', organization: 'Pamantasan ng Lungsod ng Valenzuela', description: 'Built a foundation in computer networks, information security, network-connected systems, data structures and algorithms, database management, systems analysis and design, and application development.' },
];

export const interests = ['Computer networking','Cybersecurity fundamentals','Linux systems','LAN and IP configuration','Network troubleshooting','Information security'];

export const notes: Note[] = [{ slug: 'network-troubleshooting-basics', title: 'A practical approach to network troubleshooting', date: '2026-12-11', excerpt: 'A structured method for diagnosing connectivity problems, identifying faults, and restoring reliable network access.', readTime: '4 min', content: ['Effective network troubleshooting begins with identifying the scope of the problem: determine whether one device, one cable, one subnet, or the entire network is affected.','Use a clear layer-by-layer process. Verify physical connections, IP configuration, gateway and DNS settings, switch or router status, and service availability before changing configurations.','Document observations and changes as you troubleshoot. This reduces repeated work, helps prevent configuration mistakes, and provides useful context for future incidents.','Security should remain part of every troubleshooting step. Avoid exposing credentials, verify authorized access, and ensure that temporary fixes do not create unnecessary network vulnerabilities.'] }];
