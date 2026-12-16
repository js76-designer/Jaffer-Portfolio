export const personalInfo = {
  name: 'Mohammed Jaffer Sadique M I',
  shortName: 'Jaffer Sadique',
  monogram: 'MJ',
  role: 'AI/ML Engineer | Full Stack Developer',
  animatedTitles: [
    'AI/ML Engineer',
    'Full Stack Developer',
    'CSE (AI & ML) Undergraduate',
    'National Hackathon Winner',
  ],
  location: 'Chennai, India',
  postalCode: '600056',
  email: 'jaffersadiquebn@gmail.com',
  phone: '+91 7604937862',
  phoneHref: 'tel:+917604937862',
  linkedin: 'https://www.linkedin.com/in/mohammed-jaffer-sadique-m-i-500ab0290',
  githubUsername: 'js76-designer',
  githubUrl: 'https://github.com/js76-designer',
  resumeUrl: `${import.meta.env.BASE_URL}JAFFER_Resume.pdf`,
  resumeDownloadName: 'JAFFER Resume.pdf',
  summary:
    'Computer Science undergraduate specializing in AI/ML (CGPA: 8.03), with strong foundations in Python, databases, and core ML concepts. Experienced in building end-to-end AI/ML solutions and full-stack web apps, with a 1st-place finish at a national-level hackathon.',
}

export const education = {
  institution: 'DMI College of Engineering',
  degree: 'BE Computer Science Engineering (AI & ML)',
  cgpa: '8.03',
  location: 'Chennai, India',
  duration: '2023 – 2027',
}

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Recognition', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
]

export const skillCategories = [
  {
    id: 'programming',
    title: 'Programming Languages',
    accent: 'from-blue-500 to-cyan-400',
    description: 'Core languages for algorithmic problem solving and web interfaces.',
    items: ['Python', 'C', 'HTML', 'CSS'],
  },
  {
    id: 'frameworks',
    title: 'Frameworks',
    accent: 'from-indigo-500 to-purple-500',
    description: 'Production-ready backend architectures and deep learning frameworks.',
    items: ['Spring Boot', 'Django', 'TensorFlow'],
  },
  {
    id: 'libraries',
    title: 'Libraries & UI',
    accent: 'from-violet-500 to-fuchsia-500',
    description: 'Data science, computer vision, visualization, and modern frontend UI.',
    items: ['React', 'Scikit-learn', 'Pandas', 'NumPy', 'OpenCV', 'Matplotlib'],
  },
  {
    id: 'database',
    title: 'Database',
    accent: 'from-sky-500 to-blue-600',
    description: 'Relational data modeling, querying, and persistence.',
    items: ['MySQL'],
  },
  {
    id: 'concepts',
    title: 'Core Concepts',
    accent: 'from-purple-500 to-indigo-400',
    description: 'Machine learning fundamentals, distributed architecture, and web internals.',
    items: [
      'Regression',
      'Classification',
      'Data Preprocessing',
      'Load Balancing',
      'Auto-scaling',
      'WebSockets',
      'Virtual DOM',
      'MCP',
      'Diffing Algorithm',
    ],
  },
  {
    id: 'devtools',
    title: 'Developer Tools',
    accent: 'from-cyan-500 to-indigo-500',
    description: 'Version control, experimentation, UI design, and build automation.',
    items: ['Git', 'GitHub', 'Jupyter Notebook', 'VS Code', 'Figma', 'Gradle'],
  },
]

export const experiences = [
  {
    id: 'lt-construction',
    company: 'L&T Construction',
    role: 'Project Intern',
    period: 'Oct 2026 – Present',
    status: 'Current',
    highlights: [
      'Developing Excel automation to consolidate onboarding data, update master spreadsheets, and streamline ID card printing workflows.',
      'Designing an AI-powered photo validation system to verify uploaded photos against size, format, and passport-photo guidelines.',
    ],
    tags: ['Python', 'Automation', 'AI Photo Validation', 'OpenCV'],
  },
  {
    id: 'scaleup',
    company: 'Scaleup Technologies',
    role: 'Software Engineer Intern',
    period: 'June 2026 – July 2026',
    status: 'Completed',
    highlights: [
      'Worked on software development using Spring Boot framework in Backend and React as a library for Frontend.',
      'Gained hands-on experience in understanding errors, debugging, and resolving issues across the stack.',
    ],
    tags: ['Spring Boot', 'React', 'Debugging', 'Full Stack'],
  },
  {
    id: 'staxtech',
    company: 'StaxTech',
    role: 'AI / ML Intern',
    period: 'Jul 2025 – Aug 2025',
    status: 'Completed',
    highlights: [
      'Completed two AI/ML projects as part of a batch-based internship program.',
      'Gained practical exposure to end-to-end AI/ML workflows and team collaboration.',
    ],
    tags: ['Python', 'Machine Learning', 'End-to-End Workflows'],
  },
]

export const projects = [
  {
    id: 'skillbuilder',
    title: 'SkillBuilder',
    subtitle: 'Full Stack Skill Gap Analyzer',
    category: 'Full Stack · Analytics',
    description:
      'A full-stack web application built with Django for career-based skill analysis and structured progress tracking, featuring interactive dashboards and readiness score visualization.',
    highlights: [
      'Career-based skill gap analysis & progress tracking engine',
      'Interactive dashboards with readiness score visualization',
    ],
    tech: ['Django', 'Python', 'HTML', 'CSS', 'JavaScript'],
    accent: 'from-blue-500/20 via-indigo-500/10 to-transparent',
  },
  {
    id: 'stadium-concierge',
    title: 'Stadium Concierge',
    subtitle: 'AI-Powered RAG Chatbot for Event Navigation',
    category: 'GenAI · RAG',
    description:
      "A full-stack GenAI chatbot built with React, Node.js, and Express for real-time stadium navigation and assistance, integrating Google's Gemini API with a Retrieval-Augmented Generation pipeline.",
    highlights: [
      'Real-time stadium navigation and event assistance',
      'Gemini API + RAG pipeline achieving 97%+ test coverage',
    ],
    tech: ['React', 'Node.js', 'Express', 'Google Gemini API', 'RAG'],
    accent: 'from-purple-500/20 via-violet-500/10 to-transparent',
  },
  {
    id: 'ride360',
    title: 'Ride360',
    subtitle: 'Full Stack Carpooling & Ride-Sharing Platform',
    category: 'Full Stack · Mobility',
    description:
      'A scalable carpooling platform engineered with React, Spring Boot, and REST APIs, delivering a mobile-responsive booking experience from route discovery to real-time confirmation.',
    highlights: [
      'Route mapping and interactive seat selection',
      'Multi-modal checkout with real-time booking confirmation',
    ],
    tech: ['React', 'Spring Boot', 'REST APIs'],
    accent: 'from-cyan-500/20 via-blue-500/10 to-transparent',
  },
]

export const achievements = [
  {
    id: 'arttifai-2025',
    title: '1st Place – Arttifai Tech Hackathon 2025',
    badge: 'Winner · National Level',
    scope: 'Online, National Level',
    description:
      'Awarded 1st Place for delivering an innovative, high-impact technical solution at a national-level competition.',
    featured: true,
  },
  {
    id: 'national-hackathons',
    title: 'National-Level Hackathon Participant',
    badge: 'Finalist / Participant',
    scope: 'SSN College of Engineering & SRM Institute of Technology',
    description:
      'Competed in premier national-level engineering hackathons hosted at SSN College of Engineering and SRM Institute of Technology.',
    featured: false,
  },
]

export const certifications = [
  {
    id: 'ey-microsoft',
    title: 'AI Skills Passport',
    issuer: 'EY & Microsoft',
    description:
      'Developed foundational artificial intelligence and professional employability skills.',
  },
  {
    id: 'aws-cloud-quest',
    title: 'AWS Cloud Quest: Cloud Practitioner',
    issuer: 'Amazon Web Services (AWS)',
    description:
      'Gained hands-on practical experience with core AWS cloud services and cloud fundamentals.',
  },
  {
    id: 'edunet-aicte',
    title: 'Full Stack Web Development with AI Tools',
    issuer: 'Edunet Foundation & AICTE',
    description:
      'Learned modern full-stack web development workflows integrated with AI tooling.',
  },
]
