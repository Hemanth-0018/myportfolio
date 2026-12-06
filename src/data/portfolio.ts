export interface NavLink {
  label: string
  href: string
}

export interface ProjectItem {
  index: string
  image:string
  category: string
  year: string
  title: string
  description: string
  tags: string[]
  imageLabel: string
  githubUrl: string
  liveUrl: string
  highlightNote: string
}

export interface SkillGroup {
  index: string
  title: string
  items: string[]
}

export interface SocialLink {
  label: string
  href: string
  handle: string
}

export const SITE_META = {
  initials: 'IH',
  firstName: 'HEMANTH',
  lastName: 'ESWAR',
  fullName: 'Indugula Hemanth Eswar',
  roleLabel: 'FULL-STACK DEVELOPER',
  editionLabel: 'PORTFOLIO / EDITION 2026',
  location: 'Visakhapatnam, India',
  availability: 'Available for selected work',
  availabilityBadge: 'Open to opportunities',
  heroIntro:
    'I am Hemanth, a Full-Stack Developer passionate about building modern, intuitive, and scalable web experiences. I turn ideas into functional digital products through thoughtful engineering and creative problem-solving.',
  heroSecondaryNote:
    'Focused on React, TypeScript, Node.js, and MongoDB — building seamless interfaces, reliable backend systems, and interactive web experiences.',
  email: 'hemanthe83@gmail.com',
  copyrightYear: '2026',
} as const

export const NAV_LINKS: NavLink[] = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]

export const PROJECTS: ProjectItem[] = [
  {
    index: '01',
    
    category: 'FOOD & DISCOVERY PLATFORM',
    year: '2026',
    title: 'Foody',
    description:
      'A modern food discovery application built with React. Focused on seamless API integration, efficient state management using Redux, and optimized user experiences through lazy loading and reusable components.',
    tags: ['React', 'Redux', 'JavaScript', 'API Integration'],
    imageLabel: '[ 01 / FOODY PROJECT PREVIEW ]',
    githubUrl: 'https://github.com/Hemanth-0018/Foody',
    liveUrl: 'https://foody-8e5s.vercel.app/',
    highlightNote: 'Frontend Development & State Management',
    image: '/foody.png',
  },
  {
    index: '02',
    category: 'SOCIAL IMPACT / WEB APPLICATION',
    year: '2025',
    title: 'Smart Blood Donation',
    description:
      'A web-based blood donation platform designed to connect blood donors with people in need. Contributed to frontend development, user experience, and backend API integration to simplify the donation process.',
    tags: ['React', 'JavaScript', 'API Integration', 'CSS'],
    imageLabel: '[ 02 / BLOOD DONATION PROJECT PREVIEW ]',
    githubUrl: 'https://github.com/Hemanth-0018',
    liveUrl: 'https://smart-blood-donation-frontend.vercel.app/',
    highlightNote: 'Frontend Engineering & API Integration',
    image:'./bloodDonation.png',
  },
    {
      index: '03',
      category: 'PRODUCTIVITY / FULL-STACK APPLICATION',
      year: '2026',
      title: 'Notes App',
      description:
        'A full-stack note-taking application designed to help users create, organize, and manage their notes efficiently. Built with React and TypeScript on the frontend, with Node.js, Express.js, and MongoDB powering the backend and data management.',
      tags: ['React', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB'],
      imageLabel: '[ 03 / NOTES APP PROJECT PREVIEW ]',
      githubUrl: 'https://github.com/Hemanth-0018/NoteApp-backend',
      liveUrl: 'https://note-app-frontend-pied.vercel.app/login',
      highlightNote: 'Full-Stack Development & Database Integration',
      image:'./notes.png',
  },
]

export const ABOUT_CONTENT = {
  eyebrow: '02 / ABOUT',
  headingLead: 'A little about',
  headingAccent: 'the person',
  headingTail: 'behind the pixels.',
  visualCaption: '[ HEMANTH / DEVELOPER PORTRAIT ]',
  leadParagraph:
    'I am Indugula Hemanth Eswar, a Computer Science and Engineering student and Full-Stack Developer. I enjoy transforming ideas into meaningful digital experiences by combining creative frontend development with practical backend engineering.',
  secondaryParagraph:
    'My interests include modern web technologies, interactive UI design, Generative AI, and building scalable applications. Beyond coding, I enjoy exploring new technologies, continuously improving my problem-solving skills, and experimenting with creative web animations.',
  details: [
    { label: 'Focus', value: 'Full-Stack & Frontend Engineering' },
    { label: 'Location', value: 'Visakhapatnam, India' },
    { label: 'Currently', value: 'B.Tech CSE / Open to Opportunities' },
  ],
} as const

export const SKILL_GROUPS: SkillGroup[] = [
  {
    index: '01 / FRONTEND',
    title: 'Interface & Experience',
    items: [
      'HTML5',
      'CSS3',
      'JavaScript (ES6+)',
      'React.js',
      'TypeScript',
      'Tailwind CSS',
      'Redux',
    ],
  },
  {
    index: '02 / BACKEND & DATABASE',
    title: 'Systems & Development',
    items: [
      'Node.js',
      'Express.js',
      'REST APIs',
      'MongoDB',
      'MySQL',
      'Python',
      'Java',
    ],
  },
  {
    index: '03 / TOOLS & CREATIVE',
    title: 'Workflow & Motion',
    items: [
      'Git & GitHub',
      'VS Code',
      'Vite',
      'GSAP',
      'Lenis',
      'Figma',
      'Responsive Design',
    ],
  },
]

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: 'GitHub',
    href: 'https://github.com/Hemanth-0018',
    handle: '@Hemanth-0018',
  },
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/indugula-hemanth-eswar-32b2392a2',
    handle: 'in/indugula-hemanth-eswar',
  },
]