export interface HighlightMetric {
  value: string;
  label: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location: string;
  summary: string;
  pillars: { name: string; detail: string }[];
  bullets: string[];
}

export interface ProjectItem {
  id: 'college' | 'ev-bike' | 'cli';
  name: string;
  shortName: string;
  tagline: string;
  stack: string[];
  iconColor: 'indigo' | 'green' | 'orange';
  title: string;
  description: string;
  highlights: string[];
  sample: {
    inputLabel: string;
    inputValue: string;
    outputLabel: string;
    outputValue: string;
  };
}

export interface SkillGroup {
  id: 'languages' | 'frameworks' | 'cloud-ai';
  theme: 'art-lavender' | 'art-sage' | 'art-apricot';
  title: string;
  description: string;
  items: string[];
}

export const PROFILE = {
  fullName: 'Puppala Gautham Prasad',
  firstName: 'Puppala Gautham',
  lastName: 'Prasad',
  wordmark: 'gautham',
  role: 'Software Application Developer',
  company: 'Oracle Financial Services Software',
  location: 'Bangalore, India',
  email: 'pgauthamkumar9566@gmail.com',
  phone: '9848597588',
  linkedinLabel: 'Gautham_linkedin',
  linkedinUrl: 'https://www.linkedin.com',
  githubUrl: 'https://github.com/gautham9566',
  summary:
    'Building financial microservices, Kubernetes automation, and hybrid AI developer tools at Oracle Financial Services Software.',
};

export const NAV_LINKS = [
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
];

export const EXPERIENCE: ExperienceItem = {
  role: 'Software Application Developer',
  company: 'Oracle Financial Services Software',
  period: '07/2025 – Present',
  location: 'Bangalore',
  summary:
    'Designing backend microservices, CI/CD & Kubernetes automation, and desktop developer tooling with Codex MCP integration.',
  pillars: [
    {
      name: 'Microservices',
      detail: 'Financial Incident Detection with rule-based variance analysis and a Dynamic Table Generation Engine.',
    },
    {
      name: 'CI/CD & Cloud',
      detail: 'End-to-end Docker & Kubernetes pipelines, Object Storage migration, and dynamic pod-replica scaling.',
    },
    {
      name: 'Cost −40%',
      detail: 'Slack-based workflow automation controlling shared ADW and Kubernetes resources to cut dev costs by 40%.',
    },
    {
      name: 'Desktop + MCP',
      detail: 'Windows PyQt apps for Kubernetes and Oracle DB management with tunneling, SQL*Plus, and Codex MCP.',
    },
  ],
  bullets: [
    'Developed a Financial Incident Detection microservice implementing rule-based variance analysis to automatically identify financial anomalies and trigger incident workflows, reducing manual monitoring and accelerating incident response.',
    'Developed a Dynamic Table Generation Engine that enables users to map attributes from existing database tables and dynamically generate custom tables based on the selected schema, reducing manual database configuration and improving data-model flexibility.',
    'Managed end-to-end CI/CD pipelines for Docker image builds and Kubernetes deployments, automating application delivery and infrastructure operations.',
    'Engineered an intelligent infrastructure cost-optimization pipeline using Slack-based workflow automation to control shared ADW and Kubernetes resources, reducing development infrastructure costs by 40% and improving resource utilization.',
    'Developed an automated Object Storage migration and database data-transfer pipeline, streamlining file and data migration across environments and reducing manual deployment effort.',
    'Developed a Kubernetes pod-replica management pipeline to dynamically control replica counts across workloads, optimizing cluster resource utilization and operational efficiency.',
    'Developed a Windows-based Kubernetes management application using PyQt for pod/subnamespace monitoring, log analysis, container image updates, deployment scaling, and Codex MCP integration.',
    'Developed a Windows-based Oracle DB management application using PyQt with database tunneling, schema connectivity, SQL*Plus workbook-based SQL execution, and Codex MCP integration.',
  ],
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'college',
    name: 'College Management & LMS',
    shortName: 'College & LMS',
    tagline: 'Next.js · Django · Kotlin',
    stack: ['Next.js', 'Django', 'PostgreSQL', 'Kotlin Multiplatform', 'FFmpeg', 'Telegram API'],
    iconColor: 'indigo',
    title: 'Placements, video learning, and mobile in one platform.',
    description:
      'Built a college management and placement platform with student management, job posting, application tracking, and recruiter workflows — paired with a Udemy-like LMS supporting video courses, streaming, likes, and comments.',
    highlights: [
      'FFmpeg video transcoding and streaming pipeline for optimized course delivery.',
      'Automated Telegram group job postings and targeted student notifications.',
      'Cross-platform mobile app built with Kotlin Multiplatform.',
    ],
    sample: {
      inputLabel: 'Placement trigger',
      inputValue: 'New SDE internship posted · CSE / ECE',
      outputLabel: 'Automated flow',
      outputValue: 'Web portal updated + Telegram group notification dispatched.',
    },
  },
  {
    id: 'ev-bike',
    name: 'EV-Bike',
    shortName: 'EV-Bike',
    tagline: 'C · Python · Qt · IoT',
    stack: ['C', 'Python', 'Qt', 'MQTT', 'AWS EC2', 'AWS S3'],
    iconColor: 'green',
    title: 'Ground-up electric bike with +10% range efficiency.',
    description:
      'Led EV-Bike development at Hutlabs, integrating sensors and a custom C/Python/Qt instrumentation cluster with real-time GPS navigation, digital document storage, and live vehicle metrics.',
    highlights: [
      'ML accident detection via 3-axis accelerometer triggering automated emergency calls.',
      'Geofencing + biometric theft detection with automatic locking and mobile alerts.',
      'MQTT + AWS EC2/S3 IoT ecosystem connecting bike telemetry to the mobile app.',
    ],
    sample: {
      inputLabel: 'Telemetry alert',
      inputValue: 'Geofence exit detected without biometric auth',
      outputLabel: 'Vehicle response',
      outputValue: 'Bike locked · MQTT alert sent · real-time GPS logged to S3.',
    },
  },
  {
    id: 'cli',
    name: 'NL CLI Assistant',
    shortName: 'CLI Assistant',
    tagline: 'Python · Node · llama.cpp',
    stack: ['Shell', 'Python', 'Node', 'llama.cpp', 'SQLite', 'TinyLlama 1.1B'],
    iconColor: 'orange',
    title: 'Hybrid AI shell wrapper for everyday terminal tasks.',
    description:
      'Designed a cross-platform wrapper (Terminal, PowerShell, etc.) that translates natural language prompts into executable CLI commands with local-first inference and remote server compatibility.',
    highlights: [
      'Two-tiered inference: local TinyLlama 1.1B for low latency, Claude API fallback for complex queries.',
      'SQLite command-pattern cache reducing API calls by 35% (projected).',
      'Continuous learning pipeline fine-tuning local models quarterly on cached queries.',
    ],
    sample: {
      inputLabel: 'Prompt',
      inputValue: 'Find logs larger than 100MB modified this week',
      outputLabel: 'Local TinyLlama 1.1B (cached)',
      outputValue: 'find . -name "*.log" -size +100M -mtime -7',
    },
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    theme: 'art-lavender',
    title: 'Languages',
    description: 'Core languages used across microservices, scripting, web interfaces, and embedded systems.',
    items: ['Python', 'Java', 'SQL', 'Bash', 'TypeScript', 'GraphQL'],
  },
  {
    id: 'frameworks',
    theme: 'art-sage',
    title: 'Frameworks & Technologies',
    description: 'Backend APIs, event streaming, desktop tooling, and modern frontend development.',
    items: ['React', 'Spring Boot', 'Django', 'Hibernate', 'PyQt', 'Flask', 'FastAPI', 'Kafka'],
  },
  {
    id: 'cloud-ai',
    theme: 'art-apricot',
    title: 'Databases, DevOps & AI',
    description: 'Containerized infrastructure, relational data stores, and production AI integration.',
    items: ['Docker', 'Kubernetes', 'Oracle Database', 'PostgreSQL', 'LangChain Ecosystem', 'MCP', 'RAG'],
  },
];

export const EDUCATION = [
  {
    period: '2021 – 2025',
    degree: 'B.Tech in Electrical and Computer Engineering',
    school: 'Amrita University, Amritapuri',
    score: 'CGPA 8.54',
  },
  {
    period: '2019 – 2021',
    degree: 'Intermediate (Junior College)',
    school: 'Sri Chaitanya Junior College, Vijayawada',
    score: 'CGPA 8.91',
  },
  {
    period: '2018 – 2019',
    degree: 'Secondary School (SSC)',
    school: 'Dr.K.K.R Gowtham High School, Vijayawada',
    score: 'CGPA 9.70',
  },
];

export const PUBLICATIONS = [
  {
    venue: '2025 · ICISS',
    title: 'Adaptive Current Control Electric Fence System with YOLO-Based Object Detection',
  },
  {
    venue: '2024 · ICASIC',
    title: 'IoT in an E-bike with Theft Detection and Accident Alert',
  },
];
