export const profile = {
  name: 'Gowtham D',
  title: 'Software Developer | AI Enthusiast | Computer Science Student',
  intro:
    'Backend-focused Computer Science undergrad with 650+ algorithmic problems solved and hands-on experience shipping Spring Boot, Node.js, and PostgreSQL applications. From multi-variant marketplaces like Sellora to Gemini-powered assistants, I pair clean API architecture with practical AI integrations.',
  education: {
    college: 'Bannari Amman Institute of Technology',
    degree: 'B.E. in Computer Science and Engineering',
    year: '2023 - 2027',
    cgpa: '8.01',
    location: 'Sathyamangalam, Tamil Nadu',
  },
  contact: {
    email: 'dgowtham2706@gmail.com',
    linkedin: 'https://www.linkedin.com/in/gowthamd07/',
    github: 'https://github.com/GOWTHAMD-7/',
    leetcode: 'https://leetcode.com/u/GowthamD27/',
    instagram: 'https://www.instagram.com/gowtham__37/',
    calendly: 'https://calendly.com/dgowtham2706/30min',
    resume: '/resume/Gowtham-D-Resume.pdf',
  },
  stats: [
    { label: 'Coding Problems', value: '650+' },
    { label: 'CGPA', value: '8.01' },
    { label: 'Hackathon Finalist', value: '2x' },
    { label: 'Core Focus', value: 'Backend + AI' },
  ],
};

export const skillGroups = [
  {
    title: 'Programming Languages',
    items: ['Java', 'Python', 'C++', 'JavaScript', 'C'],
  },
  {
    title: 'Frontend',
    items: ['React.js', 'HTML', 'CSS', 'Tailwind CSS'],
  },
  {
    title: 'Backend',
    items: ['Spring Boot', 'Node.js', 'Express.js', 'FastAPI'],
  },
  {
    title: 'Databases',
    items: ['PostgreSQL', 'MongoDB', 'Firebase' , 'NeonDB' , 'MySQL'],
  },
  {
    title: 'AI & Machine Learning',
    items: ['RAG', 'Agentic AI', 'Whisper AI', 'Gemini AI', 'Embeddings' , 'MCP'],
  },
  {
    title: 'Tools',
    items: ['Git', 'GitHub', 'Postman', 'VS Code', 'AWS', 'GCP', 'Docker'],
  },
  {
    title: 'Soft Skills',
    items: ['Problem Solving', 'Quick Learning', 'Team Collaboration', 'Adaptability', 'Communication'],
  },
];

export const projects = [
  {
    name: 'Sellora',
    tag: 'Premium Men’s Fashion Marketplace',
    summary:
      'A full-stack marketplace built to deliver a modern shopping experience with secure authentication, variant-based inventory, and scalable backend design.',
    highlights: [
      'Built JWT auth, Google OAuth login, email verification, and password reset workflows.',
      'Designed size-and-color variant inventory with independent stock tracking and soft deletion.',
      'Integrated Cloudinary media storage, PostgreSQL search optimization, and seller/admin dashboards.',
    ],
    stack: ['React', 'Tailwind CSS', 'TypeScript', 'Spring Boot', 'PostgreSQL', 'JWT', 'Cloudinary', 'Brevo'],
  },
  {
    name: 'CampusConnect',
    tag: 'Academic Activity Monitoring Platform',
    summary:
      'A centralized system for students, faculty, and administrators to manage academic records, activity tracking, dashboards, and role-based workflows.',
    highlights: [
      'Built role-based access for students, faculty, and admins with secure authentication and authorization.',
      'Created dashboards and analytics for activity summaries, performance tracking, and record management.',
      'Implemented search and filtering across departments, semesters, and academic records.',
    ],
    stack: ['React', 'Node.js', 'Express.js', 'PostgreSQL', 'JWT Authentication', 'REST APIs'],
  },
  {
    name: 'VaasthuManai',
    tag: 'AI-Powered Smart House Planning Assistant',
    summary:
      'A web app that helps users evaluate house layouts using Vastu principles and AI-guided recommendations for practical planning decisions.',
    highlights: [
      'Built real-time AI guidance for entrance, kitchen, bedroom, pooja room, and staircase placement.',
      'Designed a responsive interface for structured layout input and immediate recommendation display.',
      'Integrated AI APIs and prompt-driven explanations for contextual Vastu assistance.',
    ],
    stack: ['React', 'Node.js', 'Express.js', 'Gemini API', 'REST APIs'],
  },
];

export const achievements = [
  {
    event: 'Google Gen AI Hackathon 2025',
    project: 'IDoKnow',
    status: 'Round 2 Shortlisted',
    team: 'Team of 4',
    summary:
      'Multi-layered AI security & content analysis engine with a fail-fast Link Validation & Threat Analysis Sandbox using DNS validation, Google Safe Browsing API, VirusTotal, Selenium, and GenAI summarization.',
    tags: ['GenAI', 'Selenium', 'Safe Browsing API', 'VirusTotal'],
  },
  {
    event: 'Hack the Horizon 2025',
    project: 'AlzhCare',
    status: 'Finalist',
    team: 'Team of 3',
    summary:
      'Built AlzhCare with a 3-member team and advanced to the finals at Hack the Horizon 2025.',
    tags: ['Hackathon Finalist', 'Team of 3'],
  },
];
