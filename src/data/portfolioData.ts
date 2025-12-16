export const personalInfo = {
  name: "Gab",
  role: "Full-Stack Developer",
  stack: "Angular / Spring",
  intro: "I craft digital experiences that blend elegant design with robust engineering. Passionate about clean code, smooth UX, and turning complex problems into simple solutions.",
  cvUrl: "#", // Replace with actual PDF link
  email: "hello@gab.dev",
  social: {
    gitlab: "https://gitlab.com/gab",
    linkedin: "https://linkedin.com/in/gab",
  },
};

export type ProjectCategory = "Angular" | "Java" | "AI" | "Other";

export interface Project {
  id: string;
  title: string;
  description: string;
  impact: string;
  stack: string[];
  category: ProjectCategory;
  videoUrl: string;
  gitlabUrl: string;
}

export const projects: Project[] = [
  {
    id: "1",
    title: "E-Commerce Platform",
    description: "Full-featured online marketplace",
    impact: "Increased client sales by 40%",
    stack: ["Angular", "Spring Boot", "PostgreSQL"],
    category: "Angular",
    videoUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400",
    gitlabUrl: "https://gitlab.com/gab/ecommerce",
  },
  {
    id: "2",
    title: "AI Content Generator",
    description: "ML-powered content creation tool",
    impact: "Reduced content creation time by 60%",
    stack: ["Python", "TensorFlow", "Angular"],
    category: "AI",
    videoUrl: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400",
    gitlabUrl: "https://gitlab.com/gab/ai-content",
  },
  {
    id: "3",
    title: "Task Management API",
    description: "RESTful microservices architecture",
    impact: "Handles 10k+ requests/minute",
    stack: ["Java", "Spring Cloud", "Redis"],
    category: "Java",
    videoUrl: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=400",
    gitlabUrl: "https://gitlab.com/gab/task-api",
  },
  {
    id: "4",
    title: "Real-time Dashboard",
    description: "Live analytics visualization",
    impact: "Monitors 50+ business metrics",
    stack: ["Angular", "D3.js", "WebSocket"],
    category: "Angular",
    videoUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400",
    gitlabUrl: "https://gitlab.com/gab/dashboard",
  },
  {
    id: "5",
    title: "Document Parser",
    description: "Intelligent PDF extraction",
    impact: "Processes 1000+ docs daily",
    stack: ["Java", "Apache Tika", "Elasticsearch"],
    category: "Java",
    videoUrl: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400",
    gitlabUrl: "https://gitlab.com/gab/doc-parser",
  },
  {
    id: "6",
    title: "Portfolio Template",
    description: "Modern developer portfolio",
    impact: "Open-source with 200+ stars",
    stack: ["React", "Tailwind", "Framer Motion"],
    category: "Other",
    videoUrl: "https://images.unsplash.com/photo-1517180102446-f3ece451e9d8?w=400",
    gitlabUrl: "https://gitlab.com/gab/portfolio",
  },
];

export interface TimelineItem {
  id: string;
  type: "experience" | "education";
  title: string;
  organization: string;
  period: string;
  highlights: string[];
}

export const timeline: TimelineItem[] = [
  {
    id: "1",
    type: "experience",
    title: "Senior Full-Stack Developer",
    organization: "TechCorp International",
    period: "2022 — Present",
    highlights: [
      "Led team of 5 developers on enterprise Angular applications",
      "Reduced API response times by 65% through Spring Boot optimization",
      "Implemented CI/CD pipelines cutting deployment time by 80%",
    ],
  },
  {
    id: "2",
    type: "experience",
    title: "Full-Stack Developer",
    organization: "StartupHub",
    period: "2020 — 2022",
    highlights: [
      "Built 3 production applications from scratch using Angular + Spring",
      "Integrated payment systems processing €500k+ monthly",
      "Mentored 2 junior developers through onboarding",
    ],
  },
  {
    id: "3",
    type: "education",
    title: "Master's in Computer Science",
    organization: "University of Technology",
    period: "2018 — 2020",
    highlights: [
      "Specialized in distributed systems and web technologies",
      "Thesis: 'Microservices Architecture Patterns' — Grade: Distinction",
    ],
  },
  {
    id: "4",
    type: "experience",
    title: "Junior Developer",
    organization: "Digital Agency",
    period: "2018 — 2020",
    highlights: [
      "Developed responsive web applications for 15+ clients",
      "Learned agile methodologies and clean code practices",
    ],
  },
  {
    id: "5",
    type: "education",
    title: "Bachelor's in Software Engineering",
    organization: "Engineering School",
    period: "2015 — 2018",
    highlights: [
      "Core curriculum: algorithms, databases, OOP",
      "Final project: Real-time chat application",
    ],
  },
];

export interface Skill {
  name: string;
  category: "Frontend" | "Backend" | "DevOps" | "Other";
  tools: string[];
}

export const skills: Skill[] = [
  {
    name: "Frontend Development",
    category: "Frontend",
    tools: ["Angular", "React", "TypeScript", "RxJS", "Tailwind CSS", "SCSS"],
  },
  {
    name: "Backend Development",
    category: "Backend",
    tools: ["Java", "Spring Boot", "Spring Cloud", "Node.js", "REST APIs", "GraphQL"],
  },
  {
    name: "Database & Storage",
    category: "Backend",
    tools: ["PostgreSQL", "MongoDB", "Redis", "Elasticsearch"],
  },
  {
    name: "DevOps & Cloud",
    category: "DevOps",
    tools: ["Docker", "Kubernetes", "AWS", "GitLab CI/CD", "Jenkins"],
  },
  {
    name: "Testing & Quality",
    category: "Other",
    tools: ["Jest", "Cypress", "JUnit", "SonarQube"],
  },
  {
    name: "Tools & Workflows",
    category: "Other",
    tools: ["Git", "Jira", "Figma", "Postman", "IntelliJ IDEA"],
  },
];

export interface Passion {
  id: string;
  title: string;
  description: string;
  icon: string;
  gear?: { name: string; url: string }[];
}

export const passions: Passion[] = [
  {
    id: "1",
    title: "Video Editing",
    description: "Creating cinematic content and learning color grading techniques",
    icon: "Video",
    gear: [
      { name: "DaVinci Resolve", url: "#" },
      { name: "Sony A7IV", url: "#" },
    ],
  },
  {
    id: "2",
    title: "Fitness",
    description: "Strength training and functional fitness — consistency is key",
    icon: "Dumbbell",
    gear: [
      { name: "Whoop 4.0", url: "#" },
      { name: "Rogue Equipment", url: "#" },
    ],
  },
  {
    id: "3",
    title: "Investing",
    description: "Long-term value investing and understanding market dynamics",
    icon: "TrendingUp",
    gear: [
      { name: "Trading View", url: "#" },
    ],
  },
  {
    id: "4",
    title: "Cooking",
    description: "Exploring cuisines and perfecting recipes from around the world",
    icon: "ChefHat",
    gear: [
      { name: "Cast Iron Skillet", url: "#" },
    ],
  },
];

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Passions", href: "#passions" },
  { label: "Contact", href: "#contact" },
];
