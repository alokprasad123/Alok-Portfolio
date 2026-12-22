export type ProjectCategory = 'Full Stack' | 'AI / ML';

export interface SkillGroup {
  category: string;
  icon: 'terminal' | 'web' | 'dns' | 'database' | 'neurology' | 'build';
  items: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  status: string;
  image: string;
  summary: string;
  highlights: string[];
  tech: string[];
  tags: string[];
  githubUrl: string;
  liveUrl: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  university: string;
  score: string;
  graduation: string;
}

export interface AchievementItem {
  title: string;
  badge: string;
  description: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
  credentialUrl: string;
}

export interface EmailConfig {
  serviceId: string;
  templateId: string;
  publicKey: string;
}

export interface PortfolioData {
  name: string;
  initials: string;
  headline: string;
  institutionShort: string;
  degreeShort: string;
  focusLabel: string;
  availability: string;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
  avatarImage: string;
  resumePdfUrl: string;
  emailConfig: EmailConfig;
  roles: string[];
  aboutLead: string;
  aboutBody: string;
  pillars: Array<{
    title: string;
    description: string;
    icon: 'layers' | 'neurology' | 'trophy';
    tone: 'primary' | 'secondary' | 'tertiary';
  }>;
  skills: SkillGroup[];
  projects: ProjectItem[];
  education: EducationItem[];
  achievements: AchievementItem[];
  certifications: CertificationItem[];
}

export const PROJECT_CATEGORIES: ReadonlyArray<'All' | ProjectCategory> = [
  'All',
  'Full Stack',
  'AI / ML',
];

export const PROJECT_TECH_FILTERS: ReadonlyArray<string> = [
  'All Tech',
  'React',
  'MERN',
  'JavaScript',
  'Python',
  'AI/ML',
  'MongoDB',
];

export const PORTFOLIO_DATA: PortfolioData = {
  name: 'Alok Prasad',
  initials: 'AP',
  headline: 'AI/ML & Full Stack Developer',
  institutionShort: 'BIET Lucknow',
  degreeShort: 'B.Tech CSE · 3rd Year',
  focusLabel: 'AI/ML + Full Stack',
  availability: 'Open to Internships & SDE Roles',
  email: 'aalokkumar1919@gmail.com',
  githubUrl: 'https://github.com/alokprasad123',
  linkedinUrl: 'https://linkedin.com/in/alok-prasad-3532843a8',
  avatarImage: '/src/assets/images/avatar_alok_1797872347287.jpg',
  resumePdfUrl: '',
  emailConfig: {
    serviceId: 'service_plretto',
    templateId: 'template_2ktldo7',
    publicKey: 'jliLJ_HLYZAhhZukL',
  },
  roles: [
    'AI/ML Enthusiast',
    'Full Stack Developer',
    'CSE Student at BIET Lucknow',
    'Problem Solver',
  ],
  aboutLead:
    'I am Alok Prasad, a 3rd-year B.Tech Computer Science & Engineering student at Bansal Institute of Engineering & Technology (BIET), Lucknow. My engineering focus sits at the intersection of full-stack web development and artificial intelligence.',
  aboutBody:
    'Whether building responsive React interfaces, designing RESTful Node.js and MongoDB backends, or experimenting with PyTorch models and data pipelines, I prioritize clean code structure, measurable problem solving, and real-world usability. I am actively seeking software engineering and AI/ML internship opportunities where I can contribute to production teams.',
  pillars: [
    {
      title: 'Full Stack',
      description: 'React, Node.js, Express, MongoDB & SQL',
      icon: 'layers',
      tone: 'primary',
    },
    {
      title: 'AI & ML',
      description: 'PyTorch, Deep Learning, NumPy & Pandas',
      icon: 'neurology',
      tone: 'secondary',
    },
    {
      title: 'Hackathons',
      description: '2nd Position at CHAKRAVYUH 1.0',
      icon: 'trophy',
      tone: 'tertiary',
    },
  ],
  skills: [
    {
      category: 'Programming Languages',
      icon: 'terminal',
      items: ['Java', 'Python', 'JavaScript', 'C/C++'],
    },
    {
      category: 'Frontend',
      icon: 'web',
      items: ['HTML', 'CSS', 'JavaScript', 'React'],
    },
    {
      category: 'Backend',
      icon: 'dns',
      items: ['Node.js', 'Express.js'],
    },
    {
      category: 'Database',
      icon: 'database',
      items: ['MongoDB', 'SQL'],
    },
    {
      category: 'AI / Machine Learning',
      icon: 'neurology',
      items: ['Machine Learning', 'Deep Learning', 'NumPy', 'Pandas', 'PyTorch'],
    },
    {
      category: 'Tools & Workflow',
      icon: 'build',
      items: ['Git', 'GitHub', 'VS Code', 'Jupyter Notebook'],
    },
  ],
  projects: [
    {
      id: 'lifeline-blood-bank',
      title: 'LifeLine Blood Bank',
      category: 'Full Stack',
      status: 'MERN Stack Platform',
      image: '/src/assets/images/project_lifeline_1797872348783.jpg',
      summary:
        'Full-stack blood bank management platform streamlining donor registration, blood group inventory tracking, and emergency request coordination.',
      highlights: [
        'Role-based donor, hospital, and administrator workflows built with React and Express.js.',
        'Real-time blood unit availability tracking backed by MongoDB schemas.',
        'Clean request triage interface designed for rapid response.',
      ],
      tech: ['MongoDB', 'Express.js', 'React', 'Node.js'],
      tags: ['MERN', 'React', 'JavaScript', 'MongoDB'],
      githubUrl: 'https://github.com/',
      liveUrl: '',
    },
    {
      id: 'greencampus-ai',
      title: 'GreenCampus AI',
      category: 'AI / ML',
      status: 'Concept',
      image: '/src/assets/images/project_greencampus_1797872348949.jpg',
      summary:
        'Smart campus sustainability monitoring concept designed to track energy usage, waste metrics, and actionable carbon reduction insights.',
      highlights: [
        'Proposed telemetry pipeline for campus building energy and water consumption.',
        'Predictive anomaly detection architecture using Python, Pandas, and PyTorch.',
        'Interactive sustainability dashboard concept for campus administrators.',
      ],
      tech: ['Python', 'PyTorch', 'Pandas', 'React'],
      tags: ['Python', 'AI/ML', 'React', 'JavaScript'],
      githubUrl: 'https://github.com/',
      liveUrl: '',
    },
    {
      id: 'roommate-ai',
      title: 'RoomMate AI',
      category: 'AI / ML',
      status: 'In Development',
      image: '/src/assets/images/project_roommate_1797872351426.jpg',
      summary:
        'AI-powered roommate expense-sharing platform that simplifies shared bills, receipt categorization, and transparent settlement balances.',
      highlights: [
        'Automated expense categorization and fair split calculation engine.',
        'Clean balance ledger with per-member settlement summaries.',
        'Modular REST API architecture built for multi-roommate groups.',
      ],
      tech: ['React', 'Node.js', 'MongoDB', 'Python'],
      tags: ['React', 'JavaScript', 'MongoDB', 'Python', 'AI/ML'],
      githubUrl: 'https://github.com/',
      liveUrl: '',
    },
  ],
 
education: [
  {
    degree: 'Bachelor of Technology (B.Tech)',
    institution: 'Bansal Institute of Engineering & Technology, Lucknow',
    period: '2024 – 2028',
    university: 'Dr. A.P.J. Abdul Kalam Technical University (AKTU)',
    score: 'Currently Pursuing',
    graduation: 'Expected 2028',
  },
  {
    degree: 'Senior Secondary (Class XII)',
    institution: 'Shri Bapu Intermediate High School, Deoria',
    period: '2024',
    university: 'Uttar Pradesh Board (UPMSP)',
    score: 'Mathematics: 100/100',
    graduation: 'Completed',
  },
],

  achievements: [
    {
      title: 'CHAKRAVYUH 1.0 Hackathon — 2nd Position',
      badge: '2nd Place',
      description:
        'Secured 2nd position in the CHAKRAVYUH 1.0 Hackathon by designing and presenting a working technical solution under competitive time constraints.',
    },
    {
      title: 'College Debate Competition — 2nd Position',
      badge: '2nd Place',
      description:
        'Secured 2nd position in the inter-college debate competition, demonstrating communication and presentation skills.',
    },
    {
      title: 'Class 12 Mathematics — 100/100 Marks',
      badge: 'Perfect Score',
      description:
        'Achieved a perfect score of 100 out of 100 in Mathematics in Class 12 (UP Board).',
    },
  ],
  certifications: [
    {
      title: 'Codegrip Full Stack Development',
      issuer: 'Codegrip, Lucknow',
      date: '2025–26 | 45 Hours',
      credentialUrl: '',
    },
    {
      title: 'Introduction to Generative AI',
      issuer: 'Google Claud',
      date: '4th February 2026',
      credentialUrl: '',
    },
        {
  title: 'Data Analytics Basics',
  issuer: 'PW Skills',
  date: '3rd May 2026',
  credentialUrl: '',
},
    {
      title: 'Be10x AI Tools & ChatGPT Workshop',
      issuer: 'Be10x',
      date: '10th May 2026',
      credentialUrl: '',
    },
     {
      title: 'Introduction to AI',
      issuer: 'IBM SkillsBuild',
      date: '8th Sep 2026',
      credentialUrl: '',
    },
  ],
};
