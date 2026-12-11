export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  tagline: string;
  description: string;
  purpose: string;
  image: string;
  imageAlt: string;
  technologies: string[];
  category: 'AI & Accessibility' | 'Computer Vision & Mobile' | 'Campus Systems' | 'AgriTech' | 'Web Application';
  isTeamProject?: boolean;
  teamRole?: string;
  contributions?: string[];
  features: string[];
  githubUrl: string;
  liveDemoUrl?: string;
  demoType: 'interactive-preview' | 'architecture';
}

export interface SkillItem {
  name: string;
  category: 'Programming' | 'Web' | 'Database & Tools' | 'Additional Interests';
  iconKey:
    | 'c'
    | 'python'
    | 'java'
    | 'javascript'
    | 'html'
    | 'css'
    | 'mysql'
    | 'firebase'
    | 'github'
    | 'ai'
    | 'ml'
    | 'data'
    | 'software';
  subtitle: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  highlights: { label: string; value: string }[];
  details: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  focus: string;
}

export interface UniverseTechItem {
  id: string;
  name: string;
  category: string;
  color: string;
  summary: string;
  relatedProjects: string[];
}

export const PROFILE = {
  name: 'Jeevan Gowda',
  initials: 'JG',
  tagline: 'BUILDING IDEAS INTO INTELLIGENT EXPERIENCES.',
  portraitImage: '/assets/aistudio/image_76fec261.png',
  introTitle: 'FULL-STACK DEVELOPER | AI & ML ENTHUSIAST',
  introSubtitle: 'Building ideas into intelligent experiences.',
  heroGreeting: "Hello, I'm",
  heroRoles: [
    'Computer Science Engineering Student',
    'Artificial Intelligence & Machine Learning Enthusiast',
    'Aspiring Software Developer',
  ],
  heroDescription:
    'I build technology-driven solutions that combine software development, artificial intelligence, and real-world problem solving.',
  aboutHeading: 'Behind the Code',
  aboutParagraphs: [
    "I'm Jeevan Gowda, a Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning.",
    "I'm passionate about software development, artificial intelligence, problem-solving, and building practical applications.",
    'I enjoy exploring new technologies and transforming ideas into meaningful digital experiences.',
  ],
  tickerItems: [
    'PYTHON',
    'JAVA',
    'JAVASCRIPT',
    'FLUTTER',
    'HTML',
    'CSS',
    'MYSQL',
    'FIREBASE',
    'AI & ML',
  ],
  contact: {
    email: 'jeevangowdajeevan763@gmail.com',
    phone: '9980511614',
    phoneHref: 'tel:+919980511614',
    github: 'https://github.com/jeevangowdajeevan763-git',
    linkedin: 'https://www.linkedin.com/in/jeevan-gowda-7b41573a7/',
  },
};

export const UNIVERSE_TECHS: UniverseTechItem[] = [
  {
    id: 'python',
    name: 'Python',
    category: 'Programming & Data Science',
    color: '#00E5FF',
    summary: 'Core language for AI/ML workflows, IBM Data Science coursework, and DSA.',
    relatedProjects: ['SafeDose AI'],
  },
  {
    id: 'java',
    name: 'Java',
    category: 'Programming',
    color: '#60A5FA',
    summary: 'Object-oriented engineering, problem solving, and structured algorithms.',
    relatedProjects: ['Coursework & Core Engineering'],
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'Programming & Web',
    color: '#A78BFA',
    summary: 'Interactive web interfaces, campus map logic, and dynamic client experiences.',
    relatedProjects: ['REVA Verse', 'PKL Ticket Booking', 'Farmer Connect'],
  },
  {
    id: 'html',
    name: 'HTML',
    category: 'Web',
    color: '#60A5FA',
    summary: 'Semantic markup and accessible document structure for modern web apps.',
    relatedProjects: ['Farmer Connect', 'PKL Ticket Booking'],
  },
  {
    id: 'css',
    name: 'CSS',
    category: 'Web',
    color: '#00E5FF',
    summary: 'Responsive layouts, dark-mode interfaces, and fluid motion styling.',
    relatedProjects: ['Farmer Connect', 'PKL Ticket Booking'],
  },
  {
    id: 'flutter',
    name: 'Flutter',
    category: 'Mobile & Cross-Platform',
    color: '#38BDF8',
    summary: 'Cross-platform mobile interface powering live gesture-to-speech translation.',
    relatedProjects: ['Sign Speak'],
  },
  {
    id: 'firebase',
    name: 'Firebase',
    category: 'Database & Tools',
    color: '#8B5CF6',
    summary: 'Cloud authentication and realtime backend sync for mobile applications.',
    relatedProjects: ['Sign Speak'],
  },
  {
    id: 'mysql',
    name: 'MySQL',
    category: 'Database & Tools',
    color: '#60A5FA',
    summary: 'Relational schema design and structured SQL querying.',
    relatedProjects: ['Backend & Database Engineering'],
  },
  {
    id: 'ai',
    name: 'AI',
    category: 'Additional Interests',
    color: '#00E5FF',
    summary: 'Assistive intelligence combining OCR, NLP, and voice accessibility.',
    relatedProjects: ['SafeDose AI', 'Sign Speak'],
  },
  {
    id: 'ml',
    name: 'Machine Learning',
    category: 'Additional Interests',
    color: '#A78BFA',
    summary: 'On-device gesture classification with TensorFlow Lite & MediaPipe.',
    relatedProjects: ['Sign Speak', 'Data Analysis with Python'],
  },
];

export const ABOUT_METRICS = [
  {
    id: 'sgpa-1',
    value: '9.45',
    label: 'Semester 1 SGPA',
    detail: 'B.Tech CSE (AI & ML) at REVA University — Strong foundation in programming & mathematics.',
  },
  {
    id: 'sgpa-2',
    value: '9.29',
    label: 'Semester 2 SGPA',
    detail: 'Continued academic consistency in core computer science and engineering coursework.',
  },
  {
    id: 'puc',
    value: '94%',
    label: 'Pre-University Score',
    detail: 'Completed Pre-University Course at STG Pre University College with distinction.',
  },
  {
    id: 'projects',
    value: '05',
    label: 'Featured Projects',
    detail: 'Practical builds spanning OCR healthcare, gesture recognition, campus routing, agritech, and web booking.',
  },
  {
    id: 'certs',
    value: '03',
    label: 'Certifications',
    detail: 'Verified courses in Python for Data Science, Data Analysis with Python, and DSA in Python.',
  },
];

export const SKILLS: SkillItem[] = [
  {
    name: 'C',
    category: 'Programming',
    iconKey: 'c',
    subtitle: 'Foundational systems & memory logic',
  },
  {
    name: 'Python',
    category: 'Programming',
    iconKey: 'python',
    subtitle: 'AI, ML, scripting & data structures',
  },
  {
    name: 'Java',
    category: 'Programming',
    iconKey: 'java',
    subtitle: 'Object-oriented architecture & algorithms',
  },
  {
    name: 'JavaScript',
    category: 'Programming',
    iconKey: 'javascript',
    subtitle: 'Interactive web applications & logic',
  },
  {
    name: 'HTML',
    category: 'Web',
    iconKey: 'html',
    subtitle: 'Semantic accessible document structure',
  },
  {
    name: 'CSS',
    category: 'Web',
    iconKey: 'css',
    subtitle: 'Responsive layouts & modern styling',
  },
  {
    name: 'MySQL',
    category: 'Database & Tools',
    iconKey: 'mysql',
    subtitle: 'Relational schemas & structured queries',
  },
  {
    name: 'Firebase',
    category: 'Database & Tools',
    iconKey: 'firebase',
    subtitle: 'Cloud backend, auth & realtime sync',
  },
  {
    name: 'GitHub',
    category: 'Database & Tools',
    iconKey: 'github',
    subtitle: 'Version control & team collaboration',
  },
  {
    name: 'Artificial Intelligence',
    category: 'Additional Interests',
    iconKey: 'ai',
    subtitle: 'Intelligent assistive workflows',
  },
  {
    name: 'Machine Learning',
    category: 'Additional Interests',
    iconKey: 'ml',
    subtitle: 'Pattern recognition & edge inference',
  },
  {
    name: 'Data Analysis',
    category: 'Additional Interests',
    iconKey: 'data',
    subtitle: 'Python-driven exploratory insights',
  },
  {
    name: 'Software Development',
    category: 'Additional Interests',
    iconKey: 'software',
    subtitle: 'End-to-end problem solving',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'safedose-ai',
    number: '01',
    title: 'SafeDose AI',
    tagline: 'AI-Assisted Medicine & Prescription Guidance',
    description:
      'An AI-assisted medicine and prescription guidance platform using OCR, NLP, and voice assistance.',
    purpose:
      'Built to make medicine-related information clear and accessible, particularly for elderly users and people who prefer local-language voice guidance over dense medical labels.',
    image: '/src/assets/images/project_safedose_ai_1797002333974.jpg',
    imageAlt: 'SafeDose AI prescription OCR extraction and multilingual voice guidance interface',
    technologies: ['OCR', 'NLP', 'Voice Assistance', 'Python', 'Web Interface'],
    category: 'AI & Accessibility',
    features: [
      'Extracts medicine names, dosage, and instructions from prescription labels via OCR.',
      'Structures medical text with NLP into plain, easy-to-follow daily schedules.',
      'Provides spoken voice guidance tailored for elderly users and regional language preferences.',
      'Highlights key safety reminders and timing clarity to reduce dosage confusion.',
    ],
    githubUrl: 'https://github.com/jeevangowdajeevan763-git',
    demoType: 'interactive-preview',
  },
  {
    id: 'sign-speak',
    number: '02',
    title: 'Sign Speak',
    tagline: 'Real-Time Sign Language to Text & Speech',
    description:
      'A sign language recognition application designed to recognize hand gestures and convert them into understandable text and speech.',
    purpose:
      'Bridges everyday communication gaps by translating live hand gestures on mobile devices into clear readable captions and audible speech output.',
    image: '/src/assets/images/project_sign_speak_1797002333677.jpg',
    imageAlt: 'Sign Speak mobile app showing hand landmark skeleton tracking and live speech output',
    technologies: ['Flutter', 'Dart', 'Firebase', 'TensorFlow Lite', 'MediaPipe'],
    category: 'Computer Vision & Mobile',
    features: [
      'On-device hand landmark detection powered by MediaPipe.',
      'Lightweight gesture classification using TensorFlow Lite for responsive mobile inference.',
      'Converts recognized gestures into live readable text and synthesized speech.',
      'Cross-platform mobile experience built with Flutter, Dart, and Firebase integration.',
    ],
    githubUrl: 'https://github.com/jeevangowdajeevan763-git',
    demoType: 'interactive-preview',
  },
  {
    id: 'reva-verse',
    number: '03',
    title: 'REVA Verse',
    tagline: 'Collaborative University Campus Navigation System',
    description:
      'A campus navigation and route-finding team project developed to help students and visitors navigate the REVA University campus.',
    purpose:
      'Simplifies moving across campus buildings and facilities by modeling the campus walkways as a weighted graph and computing reliable shortest walking paths.',
    image: '/src/assets/images/project_reva_verse_1797002334716.jpg',
    imageAlt: 'REVA Verse interactive campus map highlighting shortest path route between buildings',
    technologies: ['Dijkstra Algorithm', 'Haversine Formula', 'Graph Data Structures', 'Interactive Map'],
    category: 'Campus Systems',
    isTeamProject: true,
    teamRole: 'Team Project — Campus Network Data, Data Structures & Map Components',
    contributions: [
      'Structured campus network graph data representing campus nodes, pathways, and building connections.',
      'Defined clean data structures and TypeScript/data types for locations, edges, and route entities.',
      'Implemented Haversine distance calculation utilities to compute accurate geographic edge weights.',
      'Contributed to campus map-related UI components for inspecting buildings and visualizing paths.',
    ],
    features: [
      'Interactive campus map displaying university buildings and key location details.',
      'Structured campus network graph connecting walkways and intersections.',
      'Shortest-path route planning powered by Dijkstra’s algorithm.',
      'Geographic distance calculation using the Haversine formula with visual route rendering.',
    ],
    githubUrl: 'https://github.com/jeevangowdajeevan763-git',
    demoType: 'interactive-preview',
  },
  {
    id: 'farmer-connect',
    number: '04',
    title: 'Farmer Connect',
    tagline: 'Agricultural Information & Support Concept',
    description:
      'An agriculture-focused concept designed to provide useful information and practical support for farmers.',
    purpose:
      'Centralizes accessible agricultural guidance, crop resources, and essential updates in a straightforward interface tailored for farming communities.',
    image: '/src/assets/images/project_farmer_connect_1797002334895.jpg',
    imageAlt: 'Farmer Connect agricultural guidance and regional support dashboard mockup',
    technologies: ['Web Platform', 'HTML', 'CSS', 'JavaScript', 'Information Architecture'],
    category: 'AgriTech',
    features: [
      'Organized crop guidance and seasonal agricultural reference cards.',
      'Accessible layout designed for quick scanning of farming resources.',
      'Structured information flow connecting farmers with essential support details.',
    ],
    githubUrl: 'https://github.com/jeevangowdajeevan763-git',
    demoType: 'architecture',
  },
  {
    id: 'pkl-ticket-booking',
    number: '05',
    title: 'PKL Ticket Booking',
    tagline: 'Pro Kabaddi Match Ticket Booking Web App',
    description:
      'A ticket-booking web application built for browsing fixtures, selecting seats, and reserving match passes.',
    purpose:
      'Delivers a clean, responsive web booking flow where sports fans can explore match schedules, pick stadium tiers, and generate booking summaries.',
    image: '/src/assets/images/project_pkl_booking_1797002335056.jpg',
    imageAlt: 'PKL Ticket Booking web application displaying stadium seat tiers and match pass',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Responsive UI'],
    category: 'Web Application',
    features: [
      'Interactive match selection and stadium tier seat browsing.',
      'Responsive ticket booking workflow from pass selection to confirmation summary.',
      'High-contrast sports event visual presentation across desktop and mobile.',
    ],
    githubUrl: 'https://github.com/jeevangowdajeevan763-git',
    demoType: 'interactive-preview',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'B.Tech — Computer Science and Engineering (AI & ML)',
    institution: 'REVA University',
    period: 'Expected Graduation: 2029',
    highlights: [
      { label: 'Semester 1 SGPA', value: '9.45' },
      { label: 'Semester 2 SGPA', value: '9.29' },
    ],
    details:
      'Pursuing undergraduate studies with a specialization in Artificial Intelligence and Machine Learning, focusing on core computer science, data structures, and applied software engineering.',
  },
  {
    degree: 'Pre-University Course (PUC)',
    institution: 'STG Pre University College',
    period: 'Completed Pre-University Studies',
    highlights: [{ label: 'Aggregate Percentage', value: '94%' }],
    details:
      'Completed pre-university education with strong academic performance in science and mathematics foundations.',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'ibm-data-analysis',
    title: 'Data Analysis with Python',
    issuer: 'IBM',
    focus: 'Data cleaning, exploratory analysis, statistical summaries, and Python visualization workflows.',
  },
  {
    id: 'ibm-python-ds',
    title: 'Python for Data Science',
    issuer: 'IBM',
    focus: 'Core Python data structures, NumPy/Pandas manipulation, and foundational data science pipelines.',
  },
  {
    id: 'udemy-dsa-python',
    title: 'Complete Data Structures and Algorithms Course in Python',
    issuer: 'Udemy',
    focus: 'Algorithmic problem solving, trees, graphs, recursion, sorting, and complexity analysis in Python.',
  },
];
