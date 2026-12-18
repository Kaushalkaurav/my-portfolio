// Edit this single file whenever your profile, project links, or résumé change.
export type Project = {
  name: string;
  category: string;
  description: string;
  stack: string[];
  repo: string;
  demo?: string;
  status: string;
  visual: 'vote' | 'recruitment' | 'chai';
  highlights: string[];
};
export const profile = {
  name: 'Kaushal Kaurav',
  role: 'Full Stack Developer Intern',
  company: 'Gravit InfoSystems',
  education: 'B.Tech in Computer Science',
  college: 'MITS-DU, Gwalior',
  semester: '5th semester',
  headline: 'Building useful web experiences, one project at a time.',
  about: 'I am a B.Tech Computer Science student at MITS-DU and a Full Stack Developer Intern at Gravit InfoSystems. My interests include designing responsive interfaces, building full-stack applications, and developing practical software through hands-on projects.',
  github: 'https://github.com/Kaushalkaurav',
  linkedin: '', // Add your real public LinkedIn URL.
  email: '', // Add your professional email.
  resumeUrl: '', // Put resume.pdf in public/ and set this to 'resume.pdf'.
  portrait: 'character.jpg',
  skills: [
    { name: 'Frontend', tools: ['HTML', 'CSS', 'JavaScript', 'Responsive web design'], description: 'Building accessible and responsive web interfaces.' },
    { name: 'Full-stack development', tools: ['React', 'Node.js', 'Express', 'MongoDB'], description: 'Frameworks and tools documented in the VoteSecure repository; proficiency level not specified.' },
    { name: 'Development tools', tools: ['Git', 'GitHub', 'Vite'], description: 'Version control and modern frontend development workflows.' },
    { name: 'Currently learning', tools: ['Full-stack web development'], description: 'Deepening practical skills through internship work and personal projects.' },
  ],
  experience: [
    { role: 'Full Stack Developer Intern', organization: 'Gravit InfoSystems', period: 'Accepted Oct 2026 · Six-month term', description: 'Full-stack web development internship. Specific responsibilities and outcomes can be added after confirmation.' },
  ],
  achievements: [
    { title: 'IEEE HackSynapse 2026', detail: 'Participation recognition', year: '2026' },
    { title: 'Tata Imagination Challenge 2025', detail: 'Participation recognition', year: '2025' },
  ],
  projects: [
    {
      name: 'VoteSecure',
      category: 'Academic voting system',
      description: 'A full-stack academic voting prototype with election management, student verification, candidate applications, voting and results workflows.',
      stack: ['React', 'Vite', 'Node.js', 'Express', 'MongoDB'],
      repo: 'https://github.com/Kaushalkaurav/votesecure',
      status: 'Academic prototype',
      visual: 'vote',
      highlights: ['Role-based dashboards and candidate workflows', 'MongoDB transaction-based vote workflow', 'Repository documents security and deployment requirements; not production-certified'],
    },
    {
      name: 'Talent Bridge',
      category: 'Recruitment platform',
      description: 'A recruitment web application with employer hiring enquiries, candidate profiles, applications and administrative workflows.',
      stack: ['Python', 'FastAPI', 'SQLite'],
      repo: 'https://github.com/Kaushalkaurav/talentbridge-recruitment-platform',
      status: 'Development project',
      visual: 'recruitment',
      highlights: ['Employer and candidate portals', 'Role-restricted admin tools and CSV export', 'Document storage and deployment considerations documented in the repository'],
    },
    {
      name: 'Royal Chai',
      category: 'Landing page',
      description: 'A web landing page for an upcoming Royal Chai store, presented in the public GitHub repository.',
      stack: ['Web development'],
      repo: 'https://github.com/Kaushalkaurav/royal-chai',
      status: 'Landing page',
      visual: 'chai',
      highlights: ['Coming-soon store website', 'Publicly available repository'],
    },
  ] satisfies Project[],
};
export const asset = (path: string) => /^(https?:|mailto:)/i.test(path) ? path : `${import.meta.env.BASE_URL}${path}`;
