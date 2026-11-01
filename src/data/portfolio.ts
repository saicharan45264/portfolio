export type SectionId =
  | 'about'
  | 'services'
  | 'journey'
  | 'originals'
  | 'longform'
  | 'shortform'
  | 'thumbnails'
  | 'skills'
  | 'moments'
  | 'credentials'
  | 'story';
export type ProfileId = 'me' | 'software' | 'creator';

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectPalette {
  from: string;
  to: string;
  accent: string;
}

export interface Project {
  id: string;
  title: string;
  year: string;
  genre: string;
  logline: string;
  synopsis: string;
  stack: string[];
  features: string[];
  build: string[];
  metrics: ProjectMetric[];
  palette: ProjectPalette;
  github: string;
  demo?: string;
  image?: string;
}

export type VideoCategory = 'short-form' | 'long-form';

export interface VideoItem {
  id: string;
  title: string;
  category: VideoCategory;
  categoryLabel: string;
  duration?: string;
  aspect: '9/16' | '16/9';
  description: string;
  tools: string[];
  thumbnail?: string;
  videoUrl?: string;
  embedUrl?: string;
  highlight: string;
  palette: ProjectPalette;
}

export interface AcademicMilestone {
  code: string;
  level: string;
  qualification: string;
  score: string;
  scoreLabel: string;
  institution: string;
  timeline: string;
  summary: string;
  highlights: string[];
  tags: string[];
  palette: ProjectPalette;
}

export interface Season {
  number: number;
  title: string;
  period: string;
  synopsis: string;
  episodes: AcademicMilestone[];
}

export interface Skill {
  name: string;
  mono: string;
  note?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  skills: Skill[];
}

export interface Achievement {
  id: string;
  title: string;
  org: string;
  laurel: string;
  detail: string;
  link?: string;
}

export interface Certification {
  name: string;
  issuer: string;
  link?: string;
}

export interface Education {
  school: string;
  degree: string;
  place: string;
  period: string;
  score: string;
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  place: string;
  points: string[];
}

export interface ViewerProfile {
  id: ProfileId;
  name: string;
  blurb: string;
  color: string;
  order: SectionId[];
}

export interface IntroSlide {
  kicker: string;
  title: string;
  lines: string[];
  chips?: string[];
}

export const profile = {
  name: 'Sai Charan Boddeti',
  firstName: 'SAI CHARAN',
  fullName: 'Boddeti Prem Sai Charan',
  displayName: 'Sai Charan',
  role: 'Software Engineer | Video Editor',
  title: 'Software Engineer | Video Editor',
  seriesTag: 'BUILD. CREATE. EDIT.',
  originalLabel: 'SAI CHARAN · BUILD. CREATE. EDIT.',
  tagline: ['SOFTWARE ENGINEER', 'VIDEO EDITOR', 'BUILD. CREATE. EDIT.'],
  email: 'saicharan45264@gmail.com',
  location: 'India',
  intro:
    'Computer Science student and engineer bridging high-performance software engineering with creative, retention-driven video editing. Building intelligent AI-powered applications and delivering polished visual storytelling.',
  bio:
    'Computer Science undergraduate at Amrita Vishwa Vidyapeetham with a passion for software development, full-stack systems, and creative video editing. Dedicated to engineering practical, AI-powered applications and crafting clean, impactful video productions.',
  links: {
    github: 'https://github.com/saicharan45264',
    linkedin: null as string | null,
    fiverr: null as string | null,
    upwork: null as string | null,
    email: 'mailto:saicharan45264@gmail.com',
  },
  resumePdf: '/assets/Sai_Charan_Boddeti_Resume.pdf',
  portrait: {
    src: '/assets/portrait-720.webp',
    srcSet: '/assets/portrait-420.webp 420w, /assets/portrait-720.webp 720w, /assets/portrait-1100.webp 1100w',
    alt: 'Sai Charan Boddeti portrait',
  },
  interests: [
    'Software Development',
    'Full-Stack Systems',
    'AI & RAG Applications',
    'REST APIs & WebSockets',
    'High-Retention Video Editing',
    'YouTube & Reels Production',
  ],
};

export const education: Education[] = [
  {
    school: 'Amrita Vishwa Vidyapeetham',
    degree: 'B.Tech in Computer Science and Engineering',
    place: 'Coimbatore, India',
    period: 'August 2023 – May 2027',
    score: 'CGPA: 8.13',
  },
];

export const experience: Experience[] = [];

// Three genuinely distinct profiles with dedicated, non-duplicated section orders
export const viewerProfiles: ViewerProfile[] = [
  {
    id: 'me',
    name: 'Me',
    blurb: 'A complete introduction to Sai Charan, my background, interests, and professional identity.',
    color: '#e5132b',
    order: [
      'about',
      'services',
      'journey',
      'originals',
      'longform',
      'shortform',
      'skills',
      'moments',
      'credentials',
      'story',
    ],
  },
  {
    id: 'software',
    name: 'Software',
    blurb: 'Software projects, technical skills, certifications and development work.',
    color: '#2563eb',
    order: ['originals', 'skills', 'moments', 'credentials'],
  },
  {
    id: 'creator',
    name: 'Creator',
    blurb: 'Video editing portfolio, creative projects and visual storytelling.',
    color: '#9333ea',
    order: ['longform', 'shortform', 'thumbnails'],
  },
];

export const services = {
  software: {
    title: 'Software Development',
    subtitle: 'Scalable full-stack web applications, AI integration and modern APIs',
    items: [
      'Full-stack web application development',
      'Frontend development using React',
      'Backend development using Python and FastAPI',
      'REST API development and integration',
      'Database design and integration (SQL & NoSQL)',
      'AI-powered applications',
      'RAG-based applications and document processing',
    ],
  },
  video: {
    title: 'Video Editing',
    subtitle: 'Engaging, retention-driven short-form and long-form video production',
    items: [
      'YouTube video editing',
      'YouTube Shorts editing',
      'Instagram Reels editing',
      'Short-form content editing',
      'Long-form video editing',
      'Basic transitions, effects, subtitles, and audio synchronization',
    ],
  },
};

export const projects: Project[] = [
  {
    id: 'campus-knowledge-engine',
    title: 'Campus Knowledge Engine',
    year: '2024',
    genre: 'AI Knowledge Engine',
    logline:
      'An AI-powered academic knowledge platform that helps students explore academic documents such as curriculum, previous question papers, timetables, and regulations.',
    synopsis:
      'CurriculumLens / M.A.C.H. is an AI-powered academic knowledge system designed to make university documents instantly searchable and comprehensible. Built using modern RAG architecture with ChromaDB vector search and Neo4j knowledge graph relations.',
    stack: ['Python', 'FastAPI', 'RAG', 'ChromaDB', 'Neo4j', 'PostgreSQL', 'pgvector'],
    features: [
      'Retrieval-Augmented Generation (RAG) pipeline over institutional academic files',
      'Vector similarity search with ChromaDB & pgvector',
      'Knowledge graph relations mapping subject prerequisites with Neo4j',
      'High-performance backend API with FastAPI',
      'Automated PDF parsing and contextual chunking',
    ],
    build: [
      'Architected end-to-end RAG workflow combining vector similarity with graph relationships',
      'Engineered FastAPI asynchronous endpoints for querying and chunk streaming',
      'Implemented vector storage with ChromaDB and persistent relational storage with PostgreSQL',
      'Structured graph database schemas in Neo4j to model curriculum dependencies',
    ],
    metrics: [
      { label: 'AI Architecture', value: 'RAG' },
      { label: 'Vector Store', value: 'ChromaDB' },
      { label: 'Graph DB', value: 'Neo4j' },
      { label: 'Relational DB', value: 'PostgreSQL' },
      { label: 'Backend', value: 'FastAPI' },
    ],
    palette: { from: '#380a14', to: '#14060a', accent: '#ff3d5a' },
    github: 'https://github.com/saicharan45264/Campus-Knowledge-Engine',
  },
  {
    id: 'smart-cafeteria-system',
    title: 'Smart Cafeteria System',
    year: '2024',
    genre: 'Full-Stack System',
    logline:
      'A full-stack smart cafeteria application featuring meal booking, token-based queue management, demand forecasting, and real-time occupancy updates.',
    synopsis:
      'Designed to streamline campus food services, this application pairs real-time WebSocket token queues with predictive meal demand forecasting and live dining hall occupancy monitoring.',
    stack: ['Python', 'FastAPI', 'React.js', 'PostgreSQL', 'WebSockets', 'Flutter'],
    features: [
      'Real-time token and queue updates via bidirectional WebSockets',
      'Advance meal booking and order management',
      'Dining hall live occupancy tracking',
      'Demand forecasting algorithms to minimize kitchen food waste',
      'Cross-platform responsive frontend in React.js and mobile companion',
    ],
    build: [
      'Engineered WebSocket server for low-latency live queue notifications',
      'Designed relational schema in PostgreSQL for orders, tokens, and menu inventory',
      'Implemented asynchronous FastAPI routes for token verification and meal ordering',
      'Built responsive web interface in React.js with reactive queue state',
    ],
    metrics: [
      { label: 'Live Queue', value: 'WebSockets' },
      { label: 'Frontend', value: 'React.js' },
      { label: 'Backend', value: 'FastAPI' },
      { label: 'Database', value: 'PostgreSQL' },
      { label: 'Clients', value: 'Web & Mobile' },
    ],
    palette: { from: '#0a2238', to: '#061019', accent: '#38bdf8' },
    github: 'https://github.com/saicharan45264/smart-cafe-backend',
  },
  {
    id: 'ai-document-reader',
    title: 'AI Document Reader',
    year: '2024',
    genre: 'RAG Document Assistant',
    logline:
      'A RAG-based document interaction application that allows users to retrieve information and ask questions about uploaded documents.',
    synopsis:
      'A targeted RAG document assistant that ingests PDFs and text documents, embeds content into ChromaDB, and delivers accurate, cited answers through an intuitive API.',
    stack: ['Python', 'FastAPI', 'ChromaDB', 'RAG'],
    features: [
      'Document ingestion, text extraction, and semantic chunking',
      'Vector embeddings and indexing in ChromaDB',
      'Context-aware question answering with cited references',
      'FastAPI REST endpoints for document uploads and chat queries',
    ],
    build: [
      'Implemented semantic document chunking pipeline for optimal context preservation',
      'Integrated ChromaDB for fast similarity retrieval and query ranking',
      'Constructed clean FastAPI endpoints supporting document lifecycle and retrieval',
    ],
    metrics: [
      { label: 'Model Pipeline', value: 'RAG' },
      { label: 'Vector Store', value: 'ChromaDB' },
      { label: 'Framework', value: 'FastAPI' },
      { label: 'Language', value: 'Python' },
      { label: 'Format', value: 'PDF & TXT' },
    ],
    palette: { from: '#1c0a38', to: '#0c0617', accent: '#a855f7' },
    github: 'https://github.com/saicharan45264/smart-ai-document-assistant',
  },
  {
    id: 'social-media-platform',
    title: 'Social Media Platform',
    year: '2024',
    genre: 'Full-Stack Social Web App',
    logline:
      'A full-stack social media application with authentication, user interactions, and real-time communication.',
    synopsis:
      'A feature-complete social web platform supporting user identity, dynamic posts, instant reactions, follow graphs, and real-time messaging powered by WebSockets.',
    stack: ['React.js', 'FastAPI', 'JWT', 'WebSockets', 'PostgreSQL'],
    features: [
      'Secure stateless authentication with JSON Web Tokens (JWT)',
      'Real-time messaging and notifications with WebSockets',
      'User profiles, social graph, feeds, and post interactions',
      'Modular React frontend with component-driven architecture',
    ],
    build: [
      'Built secure authentication and authorization flows using JWT with FastAPI',
      'Implemented WebSocket channels for real-time peer messaging',
      'Designed PostgreSQL schema for social graphs, feeds, and comments',
      'Constructed reactive client application in React.js',
    ],
    metrics: [
      { label: 'Auth', value: 'JWT' },
      { label: 'Realtime', value: 'WebSockets' },
      { label: 'Client', value: 'React.js' },
      { label: 'API', value: 'FastAPI' },
      { label: 'Store', value: 'PostgreSQL' },
    ],
    palette: { from: '#0a2e22', to: '#05140f', accent: '#34d399' },
    github: 'https://github.com/saicharan45264/social-media-platform',
  },
  {
    id: 'ecommerce-search-recommendation',
    title: 'E-commerce Search & Discovery',
    year: '2024',
    genre: 'Search & Recommendation',
    logline:
      'An application focused on improving product discovery through search and recommendation functionality.',
    synopsis:
      'Designed to elevate online retail discovery by blending structured search with dynamic recommendation algorithms based on user behavior and category relationships.',
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'REST APIs'],
    features: [
      'Fast product search and faceted multi-category filtering',
      'Recommendation engine computing item similarity and popular trends',
      'RESTful API architecture for catalog management and analytics',
      'Optimized database queries for low-latency product retrieval',
    ],
    build: [
      'Designed algorithmic product recommendation heuristics and similarity scoring',
      'Engineered search filters and full-text indexing in PostgreSQL',
      'Developed high-throughput REST API using FastAPI',
    ],
    metrics: [
      { label: 'Focus', value: 'Discovery' },
      { label: 'Engine', value: 'Search & Rec' },
      { label: 'Backend', value: 'FastAPI' },
      { label: 'Database', value: 'PostgreSQL' },
      { label: 'Architecture', value: 'REST' },
    ],
    palette: { from: '#2e1c0a', to: '#140c05', accent: '#fb923c' },
    github: 'https://github.com/saicharan45264/ecommerce-dsa-recommendation-engine',
  },
];

export const videoProjects: VideoItem[] = [
  {
    id: '1S6GA5NAEAc3hqCGVPg9i8gCG-pD359ur',
    title: 'Long-Form Video Edit 01',
    category: 'long-form',
    categoryLabel: 'Google Drive · Long-Form',
    duration: '5:00',
    aspect: '16/9',
    description: '5-minute long-form sequence featuring narrative pacing, sound design, and color grading.',
    tools: ['DaVinci Resolve', 'Filmora'],
    highlight: 'Pacing & Narrative Sound',
    videoUrl: 'https://drive.google.com/file/d/1S6GA5NAEAc3hqCGVPg9i8gCG-pD359ur/view?usp=share_link',
    embedUrl: 'https://drive.google.com/file/d/1S6GA5NAEAc3hqCGVPg9i8gCG-pD359ur/preview',
    palette: { from: '#1a1f38', to: '#060914', accent: '#3b82f6' },
  },
  {
    id: 'FsY-9GNDeWE',
    title: 'Long-Form Video Edit 02',
    category: 'long-form',
    categoryLabel: 'YouTube Production',
    duration: '11:00',
    aspect: '16/9',
    description: '11-minute structured YouTube video production with multi-camera cuts and audio synchronization.',
    tools: ['DaVinci Resolve', 'CapCut'],
    highlight: 'Multi-Cam & Dynamic Cut',
    thumbnail: 'https://img.youtube.com/vi/FsY-9GNDeWE/maxresdefault.jpg',
    videoUrl: 'https://youtu.be/FsY-9GNDeWE',
    embedUrl: 'https://www.youtube-nocookie.com/embed/FsY-9GNDeWE',
    palette: { from: '#380a12', to: '#120205', accent: '#ef4444' },
  },
  {
    id: 'FOqVzHNHsrE',
    title: 'Long-Form Video Edit 03',
    category: 'long-form',
    categoryLabel: 'YouTube Production',
    duration: '8:00',
    aspect: '16/9',
    description: '8-minute comprehensive video edit featuring dynamic pacing, custom lower thirds, and audio mastering.',
    tools: ['DaVinci Resolve', 'VN'],
    highlight: 'Motion Graphics & Pacing',
    thumbnail: 'https://img.youtube.com/vi/FOqVzHNHsrE/maxresdefault.jpg',
    videoUrl: 'https://youtu.be/FOqVzHNHsrE',
    embedUrl: 'https://www.youtube-nocookie.com/embed/FOqVzHNHsrE',
    palette: { from: '#280a38', to: '#0d0214', accent: '#a855f7' },
  },
  {
    id: 'DDjxuZnzfIf',
    title: 'Short-Form Reel 01',
    category: 'short-form',
    categoryLabel: 'Instagram Reel · 9:16',
    duration: '1:30',
    aspect: '9/16',
    description: 'High-retention 9:16 vertical edit with animated subtitles, kinetic cuts, and sound effects.',
    tools: ['DaVinci Resolve', 'CapCut'],
    highlight: 'Kinetic Subtitles & Sound FX',
    videoUrl: 'https://www.instagram.com/reel/DDjxuZnzfIf/',
    embedUrl: 'https://www.instagram.com/reel/DDjxuZnzfIf/embed',
    palette: { from: '#3b0a24', to: '#14030d', accent: '#ec4899' },
  },
  {
    id: 'C81WtEwyGmo',
    title: 'Short-Form Reel 02',
    category: 'short-form',
    categoryLabel: 'Instagram Reel · 9:16',
    duration: '1:30',
    aspect: '9/16',
    description: 'Dynamic Instagram reel featuring rhythmic punch-ins, audio beat-sync, and retention hooks.',
    tools: ['CapCut', 'VN'],
    highlight: 'Beat-Sync & Punch-Ins',
    videoUrl: 'https://www.instagram.com/reel/C81WtEwyGmo/',
    embedUrl: 'https://www.instagram.com/reel/C81WtEwyGmo/embed',
    palette: { from: '#0c2238', to: '#050f18', accent: '#0ea5e9' },
  },
  {
    id: 'CvwDik1AQ7e',
    title: 'Short-Form Reel 03',
    category: 'short-form',
    categoryLabel: 'Instagram Reel · 9:16',
    duration: '3:00',
    aspect: '9/16',
    description: 'Extended vertical narrative edit with storytelling structure, color grade, and pacing control.',
    tools: ['DaVinci Resolve', 'Filmora'],
    highlight: 'Vertical Narrative & Pacing',
    videoUrl: 'https://www.instagram.com/reel/CvwDik1AQ7e/',
    embedUrl: 'https://www.instagram.com/reel/CvwDik1AQ7e/embed',
    palette: { from: '#240a38', to: '#0d0416', accent: '#8b5cf6' },
  },
  {
    id: 'Cu4i7X1g2qF',
    title: 'Short-Form Reel 04',
    category: 'short-form',
    categoryLabel: 'Instagram Reel · 9:16',
    duration: '1:30',
    aspect: '9/16',
    description: 'High-impact short-form cut with speed ramping, dynamic captions, and crisp audio mixing.',
    tools: ['DaVinci Resolve', 'CapCut'],
    highlight: 'Speed Ramps & Dynamic Hooks',
    videoUrl: 'https://www.instagram.com/reel/Cu4i7X1g2qF/',
    embedUrl: 'https://www.instagram.com/reel/Cu4i7X1g2qF/embed',
    palette: { from: '#0a2e1d', to: '#04140c', accent: '#10b981' },
  },
];

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    subtitle: 'Core computer science and engineering languages',
    skills: [
      { name: 'Python', mono: 'Py', note: 'Primary' },
      { name: 'Java', mono: 'Ja', note: 'Core' },
      { name: 'JavaScript', mono: 'JS', note: 'Web' },
      { name: 'C', mono: 'C', note: 'Systems' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    subtitle: 'Reactive web interfaces and styling',
    skills: [
      { name: 'React.js', mono: 'Re', note: 'Library' },
      { name: 'HTML5', mono: 'H5', note: 'Standard' },
      { name: 'CSS3', mono: 'CS', note: 'Styling' },
      { name: 'Bootstrap', mono: 'Bs', note: 'Framework' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    subtitle: 'High-performance servers and APIs',
    skills: [
      { name: 'FastAPI', mono: 'FA', note: 'Async' },
      { name: 'Django', mono: 'Dj', note: 'Framework' },
      { name: 'REST APIs', mono: 'AP', note: 'Protocol' },
      { name: 'WebSockets', mono: 'WS', note: 'Realtime' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases & Storage',
    subtitle: 'Relational, vector and graph databases',
    skills: [
      { name: 'PostgreSQL', mono: 'PG', note: 'SQL' },
      { name: 'MySQL', mono: 'My', note: 'SQL' },
      { name: 'MongoDB', mono: 'MG', note: 'NoSQL' },
      { name: 'ChromaDB', mono: 'Ch', note: 'Vector' },
      { name: 'Neo4j', mono: 'N4', note: 'Graph' },
    ],
  },
  {
    id: 'other-tech',
    title: 'AI & Systems',
    subtitle: 'Retrieval pipelines and tooling',
    skills: [
      { name: 'RAG', mono: 'RG', note: 'Retrieval' },
      { name: 'Git & GitHub', mono: 'Gt', note: 'VCS' },
    ],
  },
  {
    id: 'video-editing',
    title: 'Video Editing & Creative',
    subtitle: 'Professional video editing tools and suites',
    skills: [
      { name: 'DaVinci Resolve', mono: 'DR', note: 'Pro Suite' },
      { name: 'CapCut', mono: 'CC', note: 'Short-Form' },
      { name: 'VN Video Editor', mono: 'VN', note: 'Mobile/Desktop' },
      { name: 'Wondershare Filmora', mono: 'WF', note: 'Creative' },
      { name: 'iMovie', mono: 'iM', note: 'Timeline' },
    ],
  },
];

export const skillEvidence: Record<string, string[]> = {
  Python: ['Campus Knowledge Engine', 'Smart Cafeteria System', 'AI Document Reader', 'E-commerce Search'],
  Java: ['LeetCode 630+ Solved', 'Data Structures & Algorithms', 'Academic Coursework'],
  JavaScript: ['Social Media Platform', 'Smart Cafeteria System', 'React Frontend'],
  C: ['Computer Systems Engineering', 'Foundational Systems Programming'],
  'React.js': ['Smart Cafeteria System', 'Social Media Platform', 'Interactive Portfolios'],
  FastAPI: ['Campus Knowledge Engine', 'Smart Cafeteria System', 'AI Document Reader', 'Social Media Platform'],
  Django: ['Backend Architecture', 'Full-Stack Services'],
  PostgreSQL: ['Smart Cafeteria System', 'Social Media Platform', 'E-commerce Search', 'Campus Knowledge Engine'],
  ChromaDB: ['Campus Knowledge Engine', 'AI Document Reader'],
  Neo4j: ['Campus Knowledge Engine Curriculum Graph'],
  RAG: ['Campus Knowledge Engine', 'AI Document Reader'],
  WebSockets: ['Smart Cafeteria Realtime Queue', 'Social Media Chat System'],
  'Git & GitHub': ['All 5 Production Repositories', 'Version Control'],
  'DaVinci Resolve': ['Color Correction', 'Pacing & Transitions', 'Audio Normalization'],
  CapCut: ['YouTube Shorts', 'Instagram Reels Pacing & Subtitles'],
  'VN Video Editor': ['Short-Form Quick Cuts & Beat Sync'],
  'Wondershare Filmora': ['Long-Form Tutorials & Showcases'],
  iMovie: ['Timeline Assemblies'],
};

export const achievements: Achievement[] = [
  {
    id: 'leetcode-630',
    title: '630+ LeetCode',
    org: 'LeetCode Milestone',
    laurel: 'ALGORITHMIC PROBLEM SOLVING',
    detail:
      'Solved 630+ algorithmic problems across data structures, graph theory, dynamic programming, and systems design.',
    link: 'https://leetcode.com',
  },
];

export const certifications: Certification[] = [
  {
    name: 'Problem Solving (Basic)',
    issuer: 'HackerRank',
    link: 'https://drive.google.com/file/d/1od-MGy-Ka9bryuTxIWJoiHRqyp65Wzll/view?usp=sharing',
  },
  {
    name: 'SQL (Basic)',
    issuer: 'HackerRank',
    link: 'https://drive.google.com/file/d/1XqrZvlhxqmW7Aveabw3fj2mAXHFTpg10/view?usp=sharing',
  },
  {
    name: 'Full Stack Development (FSD)',
    issuer: 'Verified Document',
    link: 'https://drive.google.com/file/d/19y0OpL80R9N20uSbZUYWvp9ZO0B-RQ_c/view?usp=share_link',
  },
  {
    name: 'Frontend Internship Certification',
    issuer: 'Verified Document',
    link: 'https://drive.google.com/file/d/1lFtUCkVEch_T0DJKF3abS_XI6u0yuhoD/view?usp=share_link',
  },
];

// Single Season: Exactly three chronological academic milestones
export const seasons: Season[] = [
  {
    number: 1,
    title: 'My Academic Journey',
    period: '2021 – 2027',
    synopsis:
      'Educational progression from Secondary School and Higher Secondary excellence to B.Tech Computer Science & Engineering at Amrita Vishwa Vidyapeetham.',
    episodes: [
      {
        code: 'ENTRY 01',
        level: 'Class X',
        qualification: 'Secondary School Education',
        score: '99.16%',
        scoreLabel: 'Secondary Board Examination',
        institution: 'Secondary School Education',
        timeline: 'Completed with 99.16%',
        summary: 'Graduated secondary school education with exceptional academic distinction, scoring 99.16%.',
        highlights: [
          'Marks: 99.16%',
          'Secondary School Education',
          'Academic distinction in Mathematics & Sciences',
        ],
        tags: ['Class X', '99.16%', 'Secondary'],
        palette: { from: '#1e0b2b', to: '#090310', accent: '#c084fc' },
      },
      {
        code: 'ENTRY 02',
        level: 'Class XII',
        qualification: 'Higher Secondary Education',
        score: '98.5%',
        scoreLabel: 'Higher Secondary Examination',
        institution: 'Higher Secondary Education',
        timeline: 'Completed with 98.5%',
        summary: 'Completed higher secondary education with 98.5%, excelling in advanced mathematics, physics, and computer science.',
        highlights: [
          'Marks: 98.5%',
          'Higher Secondary Education',
          'Excellence in Mathematics & Computer Science',
        ],
        tags: ['Class XII', '98.5%', 'Higher Secondary'],
        palette: { from: '#0a2238', to: '#040e17', accent: '#38bdf8' },
      },
      {
        code: 'ENTRY 03',
        level: 'Undergraduation',
        qualification: 'B.Tech in Computer Science and Engineering',
        score: 'CGPA: 8.13 / 10',
        scoreLabel: 'Undergraduate CGPA',
        institution: 'Amrita Vishwa Vidyapeetham, Coimbatore, India',
        timeline: 'August 2023 – May 2027',
        summary: 'Bachelor of Technology in Computer Science and Engineering at Amrita Vishwa Vidyapeetham, Coimbatore, India.',
        highlights: [
          'CGPA: 8.13 / 10',
          'Amrita Vishwa Vidyapeetham, Coimbatore, India',
          'Timeline: August 2023 – May 2027',
        ],
        tags: ['Amrita', 'B.Tech CSE', 'CGPA 8.13', '2023–2027'],
        palette: { from: '#380a14', to: '#120408', accent: '#ff3d5a' },
      },
    ],
  },
];

export const introSlides: IntroSlide[] = [
  {
    kicker: 'CREATIVE IDENTITY',
    title: 'SAI CHARAN',
    lines: ['BUILD. CREATE. EDIT.', 'Software Engineer | Video Editor'],
    chips: ['Full-Stack Development', 'AI & RAG Systems', 'Creative Video Production'],
  },
  {
    kicker: 'SOFTWARE ENGINEERING',
    title: 'FIVE CORE PRODUCTIONS',
    lines: [
      'Campus Knowledge Engine · Smart Cafeteria System · AI Document Reader',
      'Social Media Platform · E-Commerce Search & Recommendation Engine',
    ],
    chips: ['Python', 'FastAPI', 'React.js', 'PostgreSQL', 'ChromaDB', 'WebSockets'],
  },
  {
    kicker: 'VIDEO EDITING',
    title: 'SHORT-FORM & LONG-FORM',
    lines: [
      'YouTube Shorts, Instagram Reels & Long-Form YouTube Edits',
      'Pacing, audio synchronization, dynamic subtitles, and high-retention transitions',
    ],
    chips: ['DaVinci Resolve', 'CapCut', 'VN', 'Filmora', 'iMovie'],
  },
  {
    kicker: 'THE NEXT EPISODE',
    title: 'LET’S BUILD TOGETHER',
    lines: [
      'Available for software development contracts and video editing projects.',
      'saicharan45264@gmail.com',
    ],
    chips: ['Freelance & Remote Hire', 'Software Engineering', 'Video Editing'],
  },
];

export const sectionMeta: Record<
  SectionId,
  { nav: string; card: string; meta: string; palette: ProjectPalette }
> = {
  about: {
    nav: 'About',
    card: 'About Me',
    meta: 'Software Engineer & Video Editor',
    palette: { from: '#3b0a14', to: '#120409', accent: '#ff3d5a' },
  },
  services: {
    nav: 'Services',
    card: 'What I Deliver',
    meta: 'Client Services & Contracting',
    palette: { from: '#1a0d33', to: '#090414', accent: '#a855f7' },
  },
  journey: {
    nav: 'Academic Journey',
    card: 'My Academic Journey',
    meta: 'Class X → Class XII → B.Tech CSE',
    palette: { from: '#1e0b2b', to: '#090310', accent: '#c084fc' },
  },
  originals: {
    nav: 'Projects',
    card: 'Software Projects',
    meta: '5 Core Productions',
    palette: { from: '#0a1d3b', to: '#040b17', accent: '#38bdf8' },
  },
  longform: {
    nav: 'Long Videos',
    card: 'Long-Format Videos',
    meta: 'YouTube & Google Drive Edits',
    palette: { from: '#2e0a1b', to: '#12020a', accent: '#ff3d5a' },
  },
  shortform: {
    nav: 'Short Videos',
    card: 'Short-Format Videos',
    meta: 'Instagram Reels & Shorts',
    palette: { from: '#220a3b', to: '#0c0417', accent: '#c084fc' },
  },
  thumbnails: {
    nav: 'Thumbnail Design',
    card: 'YouTube Thumbnails',
    meta: 'Visual Packaging & CTR Design',
    palette: { from: '#3b1c0a', to: '#140803', accent: '#fb923c' },
  },
  skills: {
    nav: 'Skills',
    card: 'Skill Universe',
    meta: 'Languages, Stacks & Tools',
    palette: { from: '#0a2e22', to: '#05140f', accent: '#34d399' },
  },
  moments: {
    nav: 'Top Moments',
    card: 'Top Moments',
    meta: 'Hackathon & LeetCode Laurels',
    palette: { from: '#2a1f10', to: '#0d0b08', accent: '#d9b46a' },
  },
  credentials: {
    nav: 'Credentials',
    card: 'Verified Credentials',
    meta: '4 Verified Certificates',
    palette: { from: '#1a1f2b', to: '#080c14', accent: '#60a5fa' },
  },
  story: {
    nav: 'Full Story',
    card: 'The Full Story',
    meta: 'Screenplay & Resume',
    palette: { from: '#1a1a24', to: '#0a0a0e', accent: '#e2e8f0' },
  },
};
