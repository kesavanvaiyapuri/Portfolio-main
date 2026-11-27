/**
 * Central portfolio data — generated from Kesavan V's resume (KESAVAN_RS__1_.pdf).
 * Every fact on the site comes from this file. Update it here and the whole site follows.
 * Nothing here should be added unless it appears on the resume.
 */

export type Palette = { from: string; via: string; to: string; accent: string };

export const profile = {
  fullName: 'Kesavan V',
  displayName: 'Kesavan V',
  firstName: 'KESAVAN',
  seriesTag: 'THE SERIES',
  /** Fictional studio card shown at the very start of the opening sequence. */
  originalLabel: 'A KESAVAN ORIGINAL',
  role: 'AI & Data Science Student',
  tagline: ['AI & Data Science', 'Machine Learning', 'Web Development'],
  intro:
    'A B.Tech Artificial Intelligence & Data Science student with a strong foundation in programming, database management, data structures and web technologies — interested in software development, AI and ML, and eager to build practical, real-world applications.',
  location: 'Chennai, Tamil Nadu',
  email: 'kesavanvaiyapuri08@gmail.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/kesavan-v-10313b431',
    github: 'https://github.com/vkesavan6409-star',
  },
  resumePdf: '/assets/Kesavan_V_Resume.pdf',
  portrait: {
    src: '/assets/portrait-720.webp',
    srcSet: '/assets/portrait-420.webp 420w, /assets/portrait-720.webp 720w, /assets/portrait-1100.webp 1100w',
    alt: 'Portrait of Kesavan V',
  },
  interests: ['Software Development', 'Artificial Intelligence', 'Machine Learning'],
};

export const education = [
  {
    school: 'Panimalar Engineering College',
    place: 'Chennai',
    degree: 'Bachelor of Technology — Artificial Intelligence and Data Science',
    period: '2nd Year • Expected Graduation 2029',
    score: 'CGPA 7.66/10',
  },
  {
    school: 'Higher Secondary Certificate (HSC)',
    place: 'Class XII',
    degree: 'Higher Secondary — Class XII',
    period: 'Completed',
    score: '87.3%',
  },
  {
    school: 'Secondary School Leaving Certificate (SSLC)',
    place: 'Class X',
    degree: 'Secondary School — Class X',
    period: 'Completed',
    score: '69.8%',
  },
];

export const experience = [
  {
    company: 'Retech Solution Pvt. Ltd.',
    role: 'Artificial Intelligence Intern',
    place: 'Internship',
    period: 'AI internship training',
    points: [
      'Participated in Artificial Intelligence internship training to gain foundational knowledge of AI concepts and applications.',
    ],
  },
  {
    company: 'CODTECH IT Solutions Private Limited',
    role: 'Machine Learning Virtual Intern',
    place: 'Virtual',
    period: '4 Weeks',
    points: [
      'Completed a virtual internship focused on Machine Learning concepts and practical applications.',
      'Developed an Airline Prediction project by applying Machine Learning concepts learned during the internship.',
      'Applied machine learning techniques to analyze airline-related data and generate predictions.',
    ],
  },
];

export type Metric = { value: string; label: string };

export type Project = {
  id: string;
  title: string;
  year: string;
  genre: string;
  logline: string;
  stack: string[];
  build: string[];
  features: string[];
  metrics: Metric[];
  /** Omit when the repository isn't public — the GitHub button is hidden instead of linking to a 404. */
  github?: string;
  palette: Palette;
  motif: 'shield' | 'flow' | 'tenants';
};

export const projects: Project[] = [
  {
    id: 'skill-connect',
    title: 'Skill Connect',
    year: '—',
    genre: 'Full-Stack • Web • Freelancing',
    logline: 'A web-based freelancing platform that connects clients and freelancers through a centralized application.',
    stack: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Express.js', 'Oracle Database'],
    build: [
      'Developed a web-based freelancing platform that connects clients and freelancers through a centralized application.',
      'Developed the frontend using HTML, CSS, and JavaScript, with Node.js and Express.js for backend development and Oracle Database for data management.',
      'Implemented user authentication, profile management, project creation, freelancer applications, and application status tracking.',
    ],
    features: [
      'User authentication',
      'Profile management',
      'Project creation',
      'Freelancer applications',
      'Application status tracking',
    ],
    metrics: [
      { value: '5', label: 'core features implemented' },
      { value: '6', label: 'technologies in the stack' },
    ],
    // Add `github: 'https://github.com/vkesavan6409-star/<repo-name>',` once the repository is public.
    palette: { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffb547' },
    motif: 'tenants',
  },
  {
    id: 'traffic-doc',
    title: 'Traffic Doc',
    year: '2026',
    genre: 'Ideathon • Innovation • Presentation',
    logline: 'Presented at IDEATHON 4.0, the Institutional Innovation Competition at Panimalar Engineering College.',
    stack: [],
    build: [
      'Presented the Traffic Doc project at the Institutional Innovation Competition organized by Panimalar Engineering College in collaboration with Capgemini.',
    ],
    features: [
      'Presented at IDEATHON 4.0',
      'Institutional Innovation Competition',
      'Organized with Capgemini',
    ],
    metrics: [
      { value: '2026', label: 'year presented' },
      { value: 'IDEATHON 4.0', label: 'competition' },
    ],
    palette: { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' },
    motif: 'flow',
  },
  {
    id: 'arrow-and-roses',
    title: 'Arrow and Roses',
    year: '2026',
    genre: 'Project Contest • College Showcase',
    logline: 'Showcased at PECTEAM ZK26, a college-level project contest at Panimalar Engineering College.',
    stack: [],
    build: [
      'Participated in the PECTEAM ZK26 project contest at Panimalar Engineering College, showcasing the project as part of a college-level competition.',
    ],
    features: [
      'Showcased at PECTEAM ZK26',
      'College-level project contest',
    ],
    metrics: [
      { value: '2026', label: 'year' },
      { value: 'PECTEAM ZK26', label: 'project contest' },
    ],
    palette: { from: '#2a0610', via: '#7a0f24', to: '#0b0710', accent: '#ff3d5a' },
    motif: 'shield',
  },
];

export type Achievement = {
  id: string;
  title: string;
  org: string;
  detail: string;
  laurel: string;
  link?: string;
};

export const achievements: Achievement[] = [
  {
    id: 'ideathon-4',
    title: 'Project Presenter',
    org: 'IDEATHON 4.0',
    detail: 'Presented the "Traffic Doc" project at the Institutional Innovation Competition organized by Panimalar Engineering College with Capgemini (2026).',
    laurel: 'IDEATHON 4.0',
  },
  {
    id: 'pecteam-contest',
    title: 'Project Contest Participant',
    org: 'PECTEAM ZK26',
    detail: 'Participated with "Arrow and Roses" in the college-level project contest at Panimalar Engineering College (2026).',
    laurel: 'Contest Participant',
  },
  {
    id: 'pecteam-volunteer',
    title: 'Student Volunteer',
    org: 'PECTEAM ZK26',
    detail: 'Received a Certificate of Appreciation as a Student Volunteer (2026).',
    laurel: 'Volunteer',
  },
];

/** `link` is optional — hide the "View certificate" button when it is missing. */
export type Certification = { issuer: string; name: string; link?: string };

export const certifications: Certification[] = [
  { issuer: 'PECTEAM ZK26', name: 'Student Volunteer — Certificate of Appreciation (2026)' },
  { issuer: 'IDEATHON 4.0', name: 'Project Presentation — "Traffic Doc" (2026)' },
  { issuer: 'PECTEAM ZK26', name: 'Project Contest Participation — "Arrow and Roses" (2026)' },
];

export type Skill = { name: string; mono: string; note?: string };
export type SkillCategory = { id: string; title: string; subtitle: string; skills: Skill[] };

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    subtitle: 'Python, Java and C',
    skills: [
      { name: 'Python', mono: 'Py' },
      { name: 'Java', mono: 'Jv' },
      { name: 'C', mono: 'C' },
    ],
  },
  {
    id: 'frontend',
    title: 'Web Technologies',
    subtitle: 'Interfaces & the web platform',
    skills: [
      { name: 'HTML', mono: 'Ht' },
      { name: 'CSS', mono: 'Cs' },
      { name: 'JavaScript', mono: 'Js' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    subtitle: 'Used in Skill Connect',
    skills: [
      { name: 'Node.js', mono: 'No' },
      { name: 'Express.js', mono: 'Ex' },
    ],
  },
  {
    id: 'databases',
    title: 'Database Management',
    subtitle: 'SQL & DBMS',
    skills: [
      { name: 'MySQL', mono: 'My' },
      { name: 'SQL', mono: 'Sq' },
      { name: 'DBMS', mono: 'Db' },
      { name: 'Oracle Database', mono: 'Or' },
    ],
  },
  {
    id: 'fundamentals',
    title: 'Core Concepts',
    subtitle: 'The foundations',
    skills: [
      { name: 'DSA', mono: 'Ds' },
      { name: 'OOP', mono: 'Oo' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    subtitle: 'Version control & office',
    skills: [
      { name: 'Git', mono: 'Gt' },
      { name: 'GitHub', mono: 'Gh' },
      { name: 'Microsoft Word', mono: 'Wd' },
      { name: 'Microsoft PowerPoint', mono: 'Pp' },
    ],
  },
  {
    id: 'soft',
    title: 'Soft Skills',
    subtitle: 'Working with people',
    skills: [
      { name: 'Problem Solving', mono: 'Ps' },
      { name: 'Communication', mono: 'Cm' },
      { name: 'Collaboration', mono: 'Cl' },
      { name: 'Adaptability', mono: 'Ad' },
    ],
  },
  {
    id: 'spoken',
    title: 'Languages Spoken',
    subtitle: 'Communication',
    skills: [
      { name: 'English', mono: 'En', note: 'Professional proficiency' },
      { name: 'Tamil', mono: 'Ta', note: 'Native' },
    ],
  },
  {
    id: 'interests',
    title: 'Interests',
    subtitle: 'Coming soon to the series',
    skills: [
      { name: 'Software Development', mono: 'Sw' },
      { name: 'Artificial Intelligence', mono: 'Ai' },
      { name: 'Machine Learning', mono: 'Ml' },
    ],
  },
];

/**
 * Factual cross-references shown when a skill card is hovered/tapped:
 * where the skill appears in the projects, internships or achievements on the resume.
 */
export const skillEvidence: Record<string, string[]> = {
  Python: ['Machine Learning Virtual Internship — CODTECH', 'Airline Prediction project'],
  Java: ['Listed under Technical Languages'],
  C: ['Listed under Technical Languages'],
  HTML: ['Skill Connect'],
  CSS: ['Skill Connect'],
  JavaScript: ['Skill Connect'],
  'Node.js': ['Skill Connect'],
  'Express.js': ['Skill Connect'],
  'Oracle Database': ['Skill Connect'],
  MySQL: ['Listed under Technical Languages'],
  SQL: ['Database Management'],
  DBMS: ['Database Management'],
  Git: ['Technical Tools'],
  GitHub: ['Technical Tools'],
  'Microsoft PowerPoint': ['IDEATHON 4.0 project presentation'],
  'Machine Learning': ['CODTECH ML Virtual Internship', 'Airline Prediction project', 'B.Tech AI & Data Science'],
  'Artificial Intelligence': ['Retech Solution AI Internship', 'B.Tech AI & Data Science'],
};

export type Episode = {
  code: string;
  title: string;
  description: string;
  tags: string[];
  runtime: string;
  palette: Palette;
};

export type Season = {
  number: number;
  title: string;
  period: string;
  synopsis: string;
  episodes: Episode[];
};

const crimson: Palette = { from: '#24060b', via: '#6e0d1d', to: '#09070a', accent: '#ff3d5a' };
const amber: Palette = { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffb547' };
const ocean: Palette = { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' };
const violet: Palette = { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' };
const jade: Palette = { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' };

export const seasons: Season[] = [
  {
    number: 1,
    title: 'The Beginning',
    period: 'School years',
    synopsis: 'Secondary and higher secondary schooling — the foundation for everything that followed.',
    episodes: [
      {
        code: 'S01 E01',
        title: 'The First Step',
        description: 'Secondary School Leaving Certificate (SSLC), Class X — 69.8%.',
        tags: ['SSLC', 'Class X'],
        runtime: 'Class X',
        palette: amber,
      },
      {
        code: 'S01 E02',
        title: 'The Higher Ground',
        description: 'Higher Secondary Certificate (HSC), Class XII — 87.3%.',
        tags: ['HSC', 'Class XII'],
        runtime: 'Class XII',
        palette: jade,
      },
    ],
  },
  {
    number: 2,
    title: 'Enter: AI & Data Science',
    period: 'Now – 2029',
    synopsis: 'B.Tech in Artificial Intelligence and Data Science at Panimalar Engineering College, Chennai.',
    episodes: [
      {
        code: 'S02 E01',
        title: 'The Engineer',
        description: 'Bachelor of Technology in Artificial Intelligence and Data Science — currently in the 2nd year with a CGPA of 7.66/10.',
        tags: ['B.Tech', 'AI & DS', 'CGPA 7.66'],
        runtime: 'Expected 2029',
        palette: violet,
      },
      {
        code: 'S02 E02',
        title: 'The Fundamentals',
        description: 'A strong foundation in programming, database management, data structures and algorithms, object-oriented programming and web technologies.',
        tags: ['DSA', 'OOP', 'DBMS', 'Python', 'Java', 'C'],
        runtime: 'Core concepts',
        palette: ocean,
      },
    ],
  },
  {
    number: 3,
    title: 'Learning by Doing',
    period: 'Internships',
    synopsis: 'Hands-on introductions to Artificial Intelligence and Machine Learning through two internships.',
    episodes: [
      {
        code: 'S03 E01',
        title: 'The AI Intern',
        description: 'Artificial Intelligence internship training at Retech Solution Pvt. Ltd. to gain foundational knowledge of AI concepts and applications.',
        tags: ['Artificial Intelligence', 'Retech Solution'],
        runtime: 'Retech Solution',
        palette: violet,
      },
      {
        code: 'S03 E02',
        title: 'The ML Intern',
        description: 'Completed a 4-week Machine Learning virtual internship at CODTECH IT Solutions Private Limited.',
        tags: ['Machine Learning', 'CODTECH', 'Virtual'],
        runtime: '4 Weeks',
        palette: ocean,
      },
      {
        code: 'S03 E03',
        title: 'The Predictor',
        description: 'Built an Airline Prediction project, applying machine learning techniques to airline-related data to generate predictions.',
        tags: ['Airline Prediction', 'Machine Learning'],
        runtime: 'CODTECH',
        palette: jade,
      },
    ],
  },
  {
    number: 4,
    title: 'Building & Showcasing',
    period: '2026',
    synopsis: 'A full-stack freelancing platform, plus two college-level showcases and volunteering in 2026.',
    episodes: [
      {
        code: 'S04 E01',
        title: 'The Builder',
        description: 'Skill Connect — a full-stack freelancing platform with authentication, profiles, projects, applications and status tracking.',
        tags: ['Node.js', 'Express.js', 'Oracle Database'],
        runtime: 'Full-stack',
        palette: amber,
      },
      {
        code: 'S04 E02',
        title: 'The Presenter',
        description: 'Presented Traffic Doc at IDEATHON 4.0, the Institutional Innovation Competition organized with Capgemini.',
        tags: ['IDEATHON 4.0', 'Capgemini'],
        runtime: '2026',
        palette: ocean,
      },
      {
        code: 'S04 E03',
        title: 'The Contender',
        description: 'Showcased Arrow and Roses at the PECTEAM ZK26 project contest.',
        tags: ['PECTEAM ZK26', 'Arrow and Roses'],
        runtime: '2026',
        palette: crimson,
      },
      {
        code: 'S04 E04',
        title: 'The Volunteer',
        description: 'Student Volunteer at PECTEAM ZK26 — awarded a Certificate of Appreciation.',
        tags: ['PECTEAM ZK26', 'Volunteer'],
        runtime: '2026',
        palette: jade,
      },
    ],
  },
  {
    number: 5,
    title: "What's Next",
    period: 'Now streaming',
    synopsis: 'Looking for internship opportunities to gain industry experience and contribute to innovative real-world projects.',
    episodes: [
      {
        code: 'S05 E01',
        title: 'The Next Chapter',
        description: 'Exploring Software Development, Artificial Intelligence and Machine Learning — open to internships and entry-level roles.',
        tags: ['Software Development', 'AI', 'Machine Learning'],
        runtime: 'In production',
        palette: violet,
      },
    ],
  },
];

export type TopPick = { label: string; title: string; detail: string; palette: Palette };

export const topPicks: TopPick[] = [
  { label: 'Core languages', title: 'Python • Java • C', detail: 'Listed under Technical Languages on the resume', palette: amber },
  { label: 'The ML Original', title: 'Airline Prediction', detail: 'Built during the CODTECH ML virtual internship', palette: crimson },
  { label: 'The full-stack Original', title: 'Skill Connect', detail: 'Node.js • Express.js • Oracle Database', palette: ocean },
  { label: 'Innovation stage', title: 'IDEATHON 4.0', detail: 'Presented "Traffic Doc" • with Capgemini', palette: violet },
  { label: 'College showcase', title: 'PECTEAM ZK26', detail: 'Project contest — "Arrow and Roses"', palette: jade },
  { label: 'Internships', title: '2 Internships', detail: 'Retech Solution • CODTECH IT Solutions', palette: amber },
  { label: 'Academic score', title: 'CGPA 7.66/10', detail: 'B.Tech AI & Data Science, 2nd year', palette: crimson },
  { label: 'Higher secondary', title: '87.3%', detail: 'HSC — Class XII', palette: ocean },
];

/** Slides for the "▶ Play Intro" cinematic sequence. */
export type IntroSlide = { kicker: string; title: string; lines: string[]; chips?: string[] };

export const introSlides: IntroSlide[] = [
  {
    kicker: 'Education',
    title: 'B.Tech · AI & Data Science',
    lines: ['Panimalar Engineering College, Chennai', '2nd Year · Expected Graduation 2029'],
    chips: ['CGPA 7.66/10'],
  },
  {
    kicker: 'Skills',
    title: 'Code, data and the web.',
    lines: ['Python, Java, C · HTML, CSS, JavaScript', 'MySQL, SQL, DBMS · Git, GitHub'],
    chips: ['Python', 'Java', 'C', 'HTML', 'CSS', 'SQL'],
  },
  {
    kicker: 'Internships',
    title: 'Learning by Doing',
    lines: ['AI Intern · Retech Solution Pvt. Ltd.', 'ML Virtual Intern · CODTECH IT Solutions · 4 Weeks'],
  },
  {
    kicker: 'Projects',
    title: 'Three Originals',
    lines: ['Skill Connect — full-stack freelancing platform', 'Traffic Doc — IDEATHON 4.0', 'Arrow and Roses — PECTEAM ZK26'],
  },
  {
    kicker: 'Achievements',
    title: 'Top Moments',
    lines: ['Project Presenter — IDEATHON 4.0', 'Project Contest Participant — PECTEAM ZK26', 'Student Volunteer — PECTEAM ZK26'],
  },
  {
    kicker: 'Current mission',
    title: 'Now exploring',
    lines: ['Software Development · Artificial Intelligence · Machine Learning', 'Open to internships and entry-level opportunities'],
  },
];

export type ProfileId = 'kesavan' | 'recruiter' | 'developer' | 'creative';
export type SectionId = 'about' | 'journey' | 'originals' | 'picks' | 'skills' | 'moments' | 'story';

export const viewerProfiles: {
  id: ProfileId;
  name: string;
  blurb: string;
  color: string;
  order: SectionId[];
}[] = [
  {
    id: 'kesavan',
    name: 'Kesavan',
    blurb: 'The full series, in order',
    color: '#e5132b',
    order: ['about', 'journey', 'originals', 'picks', 'skills', 'moments', 'story'],
  },
  {
    id: 'recruiter',
    name: 'Recruiter',
    blurb: 'Resume, achievements & skills first',
    color: '#4cc9ff',
    order: ['story', 'moments', 'skills', 'originals', 'about', 'journey', 'picks'],
  },
  {
    id: 'developer',
    name: 'Developer',
    blurb: 'Projects, stack & GitHub first',
    color: '#46e3a8',
    order: ['originals', 'skills', 'journey', 'moments', 'about', 'picks', 'story'],
  },
  {
    id: 'creative',
    name: 'Creative',
    blurb: 'The story arc & highlights first',
    color: '#ffb547',
    order: ['journey', 'picks', 'originals', 'moments', 'about', 'skills', 'story'],
  },
];

export const sectionMeta: Record<SectionId, { nav: string; card: string; meta: string; palette: Palette }> = {
  about: { nav: 'About', card: 'About Me', meta: 'The Pilot • Education & internships', palette: violet },
  journey: { nav: 'Journey', card: 'My Journey', meta: `${seasons.length} Seasons • ${seasons.reduce((n, s) => n + s.episodes.length, 0)} Episodes`, palette: amber },
  originals: { nav: 'Originals', card: 'My Projects', meta: `${projects.length} Originals`, palette: crimson },
  picks: { nav: 'Top Picks', card: 'Top Picks', meta: `Top ${topPicks.length} from the resume`, palette: jade },
  skills: { nav: 'Skills', card: 'My Skills', meta: `${skillCategories.length} Categories`, palette: ocean },
  moments: { nav: 'Moments', card: 'My Achievements', meta: `${achievements.length} Moments • ${certifications.length} Certifications`, palette: crimson },
  story: { nav: 'Resume', card: 'The Full Story', meta: 'Resume • View & download', palette: violet },
};