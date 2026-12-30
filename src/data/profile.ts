export interface LinkField {
  label: string;
  href: string | null; // null = placeholder to be filled in later
  placeholderNote?: string;
}

export interface ExperienceRole {
  role: string;
  company: string;
  period: string;
  location: string;
  highlights: {
    lead: string;
    detail: string;
  }[];
  additionalWork: string[];
}

export interface ProjectCard {
  id: string;
  title: string;
  subtitle: string;
  problem: string;
  solution: string;
  impact?: string;
  stack: string[];
  liveDemo: LinkField;
  sourceCode: LinkField;
}

export interface SkillCategory {
  title: string;
  items: string[];
}

export interface EducationItem {
  period: string;
  degree: string;
  institution: string;
  location: string;
  cgpa: string;
}

export interface PublicationItem {
  year: string;
  venue: string;
  title: string;
}

export const PROFILE = {
  name: 'Puppala Gautham Prasad',
  monogram: 'PGP',
  role: 'Software Application Developer',
  company: 'Oracle Financial Services Software',
  location: 'Bangalore, India',
  intro:
    'I build reliable financial microservices, Kubernetes automation pipelines, and developer tooling at Oracle Financial Services Software. My work spans backend systems, cloud cost optimization, and practical AI integrations.',
  email: 'pgauthamkumar9566@gmail.com',
  phone: '9848597588',
  // TODO: Place your resume PDF at public/resume.pdf and update href to '/resume.pdf'
  resume: {
    label: 'Download Resume',
    href: null as string | null,
    placeholderNote: 'Add PDF at public/resume.pdf',
  },
  socials: {
    // TODO: Replace null with your full LinkedIn profile URL (resume lists "Gautham_linkedin")
    linkedin: {
      label: 'LinkedIn (Gautham_linkedin)',
      href: null as string | null,
      placeholderNote: 'Add LinkedIn URL in src/data/profile.ts',
    },
    // TODO: Replace null with your GitHub profile URL
    github: {
      label: 'GitHub',
      href: null as string | null,
      placeholderNote: 'Add GitHub URL in src/data/profile.ts',
    },
  },
};

export const NAV_ITEMS = [
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export const EXPERIENCE: ExperienceRole[] = [
  {
    role: 'Software Application Developer',
    company: 'Oracle Financial Services Software',
    period: '07/2025 – Present',
    location: 'Bangalore',
    highlights: [
      {
        lead: 'Cut development infrastructure costs by 40%',
        detail:
          'Engineered a Slack-based workflow automation pipeline to dynamically control shared ADW and Kubernetes resources, improving cluster utilization.',
      },
      {
        lead: 'Automated financial anomaly detection & schema generation',
        detail:
          'Built a Financial Incident Detection microservice using rule-based variance analysis and a Dynamic Table Generation Engine that maps existing table attributes into custom schemas.',
      },
      {
        lead: 'Shipped PyQt desktop tools with Codex MCP integration',
        detail:
          'Created Windows applications for Kubernetes (pod monitoring, log analysis, image updates, scaling) and Oracle DB (tunneling, schema access, SQL*Plus workbooks).',
      },
    ],
    additionalWork: [
      'Managed end-to-end CI/CD pipelines for Docker image builds and Kubernetes deployments.',
      'Built an automated Object Storage migration and database data-transfer pipeline across environments.',
      'Developed a Kubernetes pod-replica management pipeline to dynamically scale replica counts across workloads.',
    ],
  },
];

export const PROJECTS: ProjectCard[] = [
  {
    id: 'college-platform',
    title: 'College Management & Learning Platform',
    subtitle: 'Full-Stack Web, Mobile & Media Pipeline',
    problem:
      'Campus placement teams and students lacked a unified system for managing job drives, recruiter workflows, instant announcements, and self-paced course videos.',
    solution:
      'Built a placement and Udemy-style LMS platform with an FFmpeg video transcoding and streaming engine, automated Telegram API job notifications to targeted student groups, and a Kotlin Multiplatform mobile app.',
    stack: ['Next.js', 'Django', 'PostgreSQL', 'Kotlin Multiplatform', 'FFmpeg', 'Telegram API'],
    liveDemo: { label: 'Live Demo', href: null, placeholderNote: 'Add live demo URL' },
    sourceCode: { label: 'Source Code', href: null, placeholderNote: 'Add repo URL' },
  },
  {
    id: 'ev-bike',
    title: 'EV-Bike',
    subtitle: 'Embedded Systems, ML & IoT · Hutlabs',
    problem:
      'Needed a ground-up electric bike platform with improved energy efficiency, rider safety alerts, theft protection, and a modern digital dashboard.',
    solution:
      'Led development of the vehicle and a custom C/Python/Qt instrumentation cluster with real-time GPS navigation, ML-based 3-axis accelerometer accident detection, geofencing with biometric theft locking, and an MQTT/EC2/S3 IoT backend.',
    impact: 'Extended vehicle range by 10%',
    stack: ['C', 'Python', 'Qt', 'MQTT', 'AWS EC2', 'AWS S3'],
    liveDemo: { label: 'Live Demo', href: null, placeholderNote: 'Add demo / video URL' },
    sourceCode: { label: 'Source Code', href: null, placeholderNote: 'Add repo URL' },
  },
  {
    id: 'nl-cli-assistant',
    title: 'Natural Language CLI Assistant',
    subtitle: 'Hybrid Local + Cloud AI Shell Wrapper',
    problem:
      'Remembering complex syntax across Terminal, PowerShell, and remote servers slows down developers, while cloud-only AI assistants add latency and API cost.',
    solution:
      'Designed a cross-platform shell wrapper with two-tiered inference — local TinyLlama 1.1B for low-latency queries and Claude API fallback for complex ones — backed by an SQLite pattern cache and a quarterly fine-tuning pipeline.',
    impact: '35% projected reduction in API calls',
    stack: ['Shell', 'Python', 'Node.js', 'llama.cpp', 'TinyLlama 1.1B', 'SQLite'],
    liveDemo: { label: 'Live Demo', href: null, placeholderNote: 'Add demo URL' },
    sourceCode: { label: 'Source Code', href: null, placeholderNote: 'Add repo URL' },
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Languages',
    items: ['Python', 'Java', 'SQL', 'Bash', 'TypeScript', 'GraphQL'],
  },
  {
    title: 'Frameworks & Technologies',
    items: ['React', 'Spring Boot', 'Django', 'Hibernate', 'PyQt', 'Flask', 'FastAPI', 'Kafka'],
  },
  {
    title: 'Databases, DevOps & AI',
    items: ['Docker', 'Kubernetes', 'Oracle Database', 'PostgreSQL', 'LangChain Ecosystem', 'MCP', 'RAG'],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    period: '2021 – 2025',
    degree: 'B.Tech in Electrical and Computer Engineering',
    institution: 'Amrita University',
    location: 'Amritapuri',
    cgpa: 'CGPA 8.54',
  },
  {
    period: '2019 – 2021',
    degree: 'Intermediate (Junior College)',
    institution: 'Sri Chaitanya Junior College',
    location: 'Vijayawada',
    cgpa: 'CGPA 8.91',
  },
  {
    period: '2018 – 2019',
    degree: 'Secondary School',
    institution: 'Dr.K.K.R Gowtham High School',
    location: 'Vijayawada',
    cgpa: 'CGPA 9.70',
  },
];

export const PUBLICATIONS: PublicationItem[] = [
  {
    year: '2025',
    venue: 'ICISS',
    title: 'Adaptive Current Control Electric Fence System with YOLO-Based Object Detection',
  },
  {
    year: '2024',
    venue: 'ICASIC',
    title: 'IoT in an E-bike with Theft Detection and Accident Alert',
  },
];
