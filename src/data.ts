export const profile = {
  name: 'Gowtham D',
  title: 'Software Developer | AI Enthusiast | Computer Science Student',
  intro:
    'I am a Computer Science Engineering student passionate about building software that solves real-world problems. I enjoy combining Full Stack Development, Artificial Intelligence, and problem-solving skills to create impactful applications.',
  goal:
    'To secure Software Development internships and full-time opportunities while building a strong professional brand and showcasing technical projects.',
  education: {
    college: 'Bannari Amman Institute of Technology',
    degree: 'B.E. in Computer Science and Engineering',
    year: '2023 - 2027',
    cgpa: '8.14',
    location: 'Sathyamangalam, Tamil Nadu',
  },
  contact: {
    email: 'dgowtham2706@gmail.com',
    linkedin: 'https://www.linkedin.com/in/gowthamd07/',
    github: 'https://github.com/GOWTHAMD-7/',
    leetcode: 'https://leetcode.com/u/GowthamD27/',
    resume: '/resume/Gowtham-D-Resume.pdf',
  },
  stats: [
    { label: 'Coding Problems', value: '500+' },
    { label: 'CGPA', value: '8.14' },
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
    items: ['PostgreSQL', 'MongoDB', 'Firebase'],
  },
  {
    title: 'AI & Machine Learning',
    items: ['OpenCV', 'MediaPipe', 'Whisper AI', 'Gemini AI', 'TensorFlow'],
  },
  {
    title: 'Tools',
    items: ['Git', 'GitHub', 'Postman', 'VS Code', 'Android Studio', 'AWS', 'GCP', 'Kubernetes', 'Jenkins'],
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
  'Solved 500+ coding problems across multiple platforms.',
  'Built multiple full-stack and AI-powered applications.',
  'Participated in coding assessments and placement drives.',
  'Google Gen AI Hackathon 2025 - IDoKnow shortlisted for Round 2.',
  'Hack the Horizon 2025 - AlzhCare finalist.',
];
