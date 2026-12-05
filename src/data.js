export const profile = {
  name: 'Abul Hasan',
  role: 'JAVA BACKEND & FULL-STACK DEVELOPER',
  location: 'Tamil Nadu, India',
  email: 'abulhasan04.cse@gmail.com', // Replace with your real email before publishing.
  intro:
    'I build practical web applications with Java, Spring Boot and modern JavaScript tools. I enjoy turning clear requirements into reliable backend services and clean user experiences.',
  linkedin: 'https://www.linkedin.com/in/abul-hasan-147768362/',
  github: 'https://github.com/sparrowhasan8',
  portfolio: 'https://sparrowhasan8.github.io/my-portfolio',
}

export const projects = [
  {
    number: '01',
    title: 'SmartPayGuard',
    category: 'JAVA · SPRING BOOT · MYSQL',
    description:
      'A team-built payment security project exploring deterministic fraud checks, behavioural heuristics and adaptive multi-factor authentication.',
    tags: ['Java', 'Spring Boot', 'MySQL', 'REST API'],
    status: 'Team project',
    visual: 'payment',
    link: 'https://github.com/sparrowhasan8',
  },
  {
    number: '02',
    title: 'JobRadar AI',
    category: 'REACT · NODE.JS · AI INTEGRATION',
    description:
      'A job discovery workflow concept designed to help graduates track relevant fresher opportunities and reduce repetitive searching.',
    tags: ['React', 'Node.js', 'AI tools', 'Automation'],
    status: 'Personal project',
    visual: 'radar',
    link: 'https://github.com/sparrowhasan8',
  },
  {
    number: '03',
    title: 'Resume Analyzer',
    category: 'MERN · AUTHENTICATION · PDF',
    description:
      'A resume analysis application concept with an Express API, MongoDB persistence, JWT authentication and PDF text extraction.',
    tags: ['React', 'Express', 'MongoDB', 'JWT'],
    status: 'In development',
    visual: 'resume',
    link: 'https://github.com/sparrowhasan8',
  },
]

export const experience = [
  {
    date: '2022 — 2026',
    title: 'B.E. Computer Science & Engineering',
    company: 'Undergraduate education',
    description:
      'Built a foundation in programming, databases and software development, with project work focused on web applications.',
    type: 'education',
  },
  {
    date: 'PROJECT EXPERIENCE',
    title: 'Java & Full-Stack Development',
    company: 'Academic and personal projects',
    description:
      'Practised backend development with Java and Spring Boot, relational database integration, REST APIs and modern JavaScript stacks.',
    type: 'project',
  },
  {
    date: 'CONTINUOUS LEARNING',
    title: 'Backend, Linux & Cloud Fundamentals',
    company: 'Hands-on labs and self-learning',
    description:
      'Working through Linux administration fundamentals, command-line workflows, Git and introductory AWS concepts.',
    type: 'learning',
  },
]

export const toolGroups = [
  { label: 'BACKEND', items: ['Java', 'Spring Boot', 'REST APIs', 'JDBC'] },
  { label: 'FRONTEND', items: ['JavaScript', 'React', 'HTML', 'CSS', 'Tailwind CSS'] },
  { label: 'DATABASE & TOOLS', items: ['MySQL', 'MongoDB', 'Git', 'GitHub', 'Postman'] },
  { label: 'FOUNDATIONS', items: ['Linux', 'Bash basics', 'AWS fundamentals', 'Problem solving'] },
]

export const notes = [
  {
    date: 'LEARNING NOTE 01',
    title: 'What I am learning about clean REST API design',
    description: 'Thinking through resource naming, validation, status codes and predictable error responses.',
    read: 'Backend development',
  },
  {
    date: 'LEARNING NOTE 02',
    title: 'Getting comfortable with Java collections',
    description: 'Practising when to use lists, sets and maps, and how those choices affect application logic.',
    read: 'Java',
  },
  {
    date: 'LEARNING NOTE 03',
    title: 'Linux fundamentals through hands-on labs',
    description: 'Learning users, groups, permissions, services and storage by working directly in a Linux environment.',
    read: 'Linux',
  },
]
