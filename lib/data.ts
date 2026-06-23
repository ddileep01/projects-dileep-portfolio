export type ProjectCategory =
  | "development"
  | "design"
  | "video"
  | "motion"
  | "photography";

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  tags: string[];
  category: ProjectCategory;
  github?: string;
  live?: string;
  featured: boolean;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
  technologies: string[];
}

export interface Skill {
  name: string;
  category:
    | "frontend"
    | "backend"
    | "design"
    | "video"
    | "motion"
    | "photography"
    | "tools";
}

export const projects: Project[] = [
  // Development
  {
    id: "dev-1",
    title: "E-Commerce Platform",
    description:
      "A full-stack e-commerce solution with real-time inventory management and seamless payment integration.",
    longDescription:
      "Built a scalable e-commerce platform featuring real-time inventory tracking, Stripe payment integration, and an admin dashboard.",
    image: "/projects/ecommerce.jpg",
    tags: ["Next.js", "TypeScript", "Prisma", "Stripe"],
    category: "development",
    github: "https://github.com/ddileep01/ecommerce",
    live: "https://ecommerce-demo.vercel.app",
    featured: true,
  },
  {
    id: "dev-2",
    title: "Task Management App",
    description:
      "A collaborative project management tool with real-time updates and drag-and-drop workflows.",
    longDescription:
      "Developed a Kanban-style task manager with drag-and-drop, real-time collaboration via WebSockets, and role-based team management.",
    image: "/projects/taskapp.jpg",
    tags: ["React", "Node.js", "Socket.io", "MongoDB"],
    category: "development",
    github: "https://github.com/ddileep01/taskmanager",
    live: "https://taskmanager-demo.vercel.app",
    featured: true,
  },
  {
    id: "dev-3",
    title: "AI Content Generator",
    description:
      "An AI-powered content creation tool leveraging LLMs for automated writing and templates.",
    longDescription:
      "Created an AI content platform using OpenAI APIs with template management, tone customization, and content history.",
    image: "/projects/aicontent.jpg",
    tags: ["Next.js", "OpenAI API", "TypeScript", "Supabase"],
    category: "development",
    github: "https://github.com/ddileep01/ai-content",
    featured: false,
  },
  // Design
  {
    id: "des-1",
    title: "Flavor & Co. Brand Identity",
    description:
      "Complete brand identity system for a premium food brand — logo, typography, packaging, and brand guidelines.",
    longDescription:
      "Designed a full brand identity from scratch including logo design, color palette, typography system, packaging mockups, and a brand guidelines document.",
    image: "/projects/branding.jpg",
    tags: ["Illustrator", "Photoshop", "Brand Design", "Packaging"],
    category: "design",
    featured: true,
  },
  {
    id: "des-2",
    title: "Fintech App UI/UX",
    description:
      "End-to-end UI/UX design for a fintech mobile app with user research, wireframes, and high-fidelity prototypes.",
    longDescription:
      "Led the design of a mobile banking app from user research through prototyping, including a full design system in Figma.",
    image: "/projects/fintech-ui.jpg",
    tags: ["Figma", "UI/UX", "Prototyping", "Design System"],
    category: "design",
    featured: true,
  },
  {
    id: "des-3",
    title: "Event Poster Series",
    description:
      "A series of bold typographic posters designed for a music festival, blending modern and retro aesthetics.",
    longDescription:
      "Created a visually striking poster series combining experimental typography with vibrant color gradients for a multi-day music festival.",
    image: "/projects/posters.jpg",
    tags: ["Photoshop", "Illustrator", "Typography", "Print"],
    category: "design",
    featured: false,
  },
  // Video Editing
  {
    id: "vid-1",
    title: "Brand Documentary Short",
    description:
      "A cinematic brand story documentary with interviews, B-roll, and professional color grading.",
    longDescription:
      "Edited a 5-minute brand documentary featuring interviews, cinematic B-roll, custom sound design, and DaVinci Resolve color grading.",
    image: "/projects/documentary.jpg",
    tags: ["Premiere Pro", "DaVinci Resolve", "Color Grading", "Sound Design"],
    category: "video",
    featured: true,
  },
  {
    id: "vid-2",
    title: "YouTube Content Series",
    description:
      "Edited and produced a tech YouTube series with dynamic pacing, graphics overlays, and engaging storytelling.",
    longDescription:
      "Produced 20+ episodes of a tech review series with custom lower thirds, transitions, and attention-retention editing techniques.",
    image: "/projects/youtube.jpg",
    tags: ["Premiere Pro", "After Effects", "Storytelling"],
    category: "video",
    featured: false,
  },
  // Motion Graphics
  {
    id: "mot-1",
    title: "Product Launch Animation",
    description:
      "A sleek 3D product launch animation for a tech startup, featuring kinetic typography and particle effects.",
    longDescription:
      "Created a 30-second product reveal animation with 3D camera movements, kinetic typography, and particle-based transitions.",
    image: "/projects/product-motion.jpg",
    tags: ["After Effects", "Cinema 4D", "Kinetic Typography"],
    category: "motion",
    featured: true,
  },
  {
    id: "mot-2",
    title: "Animated Explainer Video",
    description:
      "A 2D animated explainer video for a SaaS product, simplifying complex workflows into engaging visuals.",
    longDescription:
      "Designed and animated a 90-second explainer with character animation, icon animations, and smooth scene transitions.",
    image: "/projects/explainer.jpg",
    tags: ["After Effects", "Illustrator", "2D Animation", "Lottie"],
    category: "motion",
    featured: false,
  },
  // Photography
  {
    id: "pho-1",
    title: "Urban Portraits Collection",
    description:
      "A portrait photography series shot in urban environments, exploring light, texture, and human expression.",
    longDescription:
      "Shot and edited a 30-image portrait series using natural urban lighting, capturing candid and directed moments with professional post-processing.",
    image: "/projects/portraits.jpg",
    tags: ["Lightroom", "Portrait", "Natural Light", "Street"],
    category: "photography",
    featured: true,
  },
  {
    id: "pho-2",
    title: "Product Photography",
    description:
      "Professional product photography for e-commerce brands with studio lighting and lifestyle compositions.",
    longDescription:
      "Delivered product shoots for 5+ brands including studio setups, lifestyle flat-lays, and post-production for web-ready assets.",
    image: "/projects/product-photo.jpg",
    tags: ["Lightroom", "Photoshop", "Studio", "E-Commerce"],
    category: "photography",
    featured: false,
  },
];

export const experiences: Experience[] = [
  {
    id: "exp-1",
    role: "Creative Developer & Designer",
    company: "Freelance",
    period: "2023 — Present",
    description:
      "Building full-stack web applications, designing brand identities, editing videos, and creating motion graphics for clients across industries.",
    technologies: [
      "Next.js",
      "React",
      "Figma",
      "After Effects",
      "Premiere Pro",
    ],
  },
  {
    id: "exp-2",
    role: "Frontend Developer & UI Designer",
    company: "Digital Agency",
    period: "2021 — 2023",
    description:
      "Developed responsive web apps and designed UI/UX for various clients. Created motion graphics for marketing campaigns and product launches.",
    technologies: ["React", "TypeScript", "Figma", "After Effects", "Photoshop"],
  },
  {
    id: "exp-3",
    role: "Junior Developer & Graphic Designer",
    company: "Startup Inc",
    period: "2020 — 2021",
    description:
      "Contributed to building the core product while handling all visual design needs — from the app UI to social media assets and promotional videos.",
    technologies: ["JavaScript", "Python", "Illustrator", "Premiere Pro"],
  },
];

export const skills: Skill[] = [
  // Frontend & Backend
  { name: "React", category: "frontend" },
  { name: "Next.js", category: "frontend" },
  { name: "TypeScript", category: "frontend" },
  { name: "JavaScript", category: "frontend" },
  { name: "Tailwind CSS", category: "frontend" },
  { name: "HTML/CSS", category: "frontend" },
  { name: "Node.js", category: "backend" },
  { name: "Python", category: "backend" },
  { name: "Express", category: "backend" },
  { name: "PostgreSQL", category: "backend" },
  { name: "MongoDB", category: "backend" },
  { name: "REST APIs", category: "backend" },
  // Design
  { name: "Figma", category: "design" },
  { name: "Adobe Photoshop", category: "design" },
  { name: "Adobe Illustrator", category: "design" },
  { name: "UI/UX Design", category: "design" },
  { name: "Brand Identity", category: "design" },
  { name: "Typography", category: "design" },
  // Video
  { name: "Premiere Pro", category: "video" },
  { name: "DaVinci Resolve", category: "video" },
  { name: "Color Grading", category: "video" },
  { name: "Sound Design", category: "video" },
  // Motion Graphics
  { name: "After Effects", category: "motion" },
  { name: "Cinema 4D", category: "motion" },
  { name: "Lottie Animations", category: "motion" },
  { name: "Kinetic Typography", category: "motion" },
  // Photography
  { name: "Adobe Lightroom", category: "photography" },
  { name: "Studio Lighting", category: "photography" },
  { name: "Portrait Photography", category: "photography" },
  { name: "Product Photography", category: "photography" },
  // Tools
  { name: "Git", category: "tools" },
  { name: "Docker", category: "tools" },
  { name: "AWS", category: "tools" },
  { name: "VS Code", category: "tools" },
];
