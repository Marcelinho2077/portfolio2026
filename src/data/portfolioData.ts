import spendlyImg from "../assets/projects/spendly.jpg";
import translator from "../assets/projects/TranslatorDoc.png";
import bateau from "../assets/projects/Bateau.png";
import bateauoffice from "../assets/projects/Back-Office.png";
import moteur from "../assets/projects/moteur.jpg";
import iamovies from "../assets/projects/IA_movies.png";
import cv from "../assets/cv/CV_2026_Gabriel_Correia Lopes.pdf";

export const personalInfo = {
  name: "Gabriel",
  role: "Full-Stack Developer",
  stack: "Java - Angular/React - Spring",
  intro: "I craft digital experiences that blend elegant design with robust engineering. Passionate about clean code, smooth UX, and turning complex problems into simple solutions.",
  cvUrl: cv,
  email: "gabrielcorreialopes75@gmail.com",
  social: {
    gitlab: "https://gitlab.com/Gabriel-lopes",
    linkedin: "https://www.linkedin.com/in/gabriel-correia-lopes75/",
  },
};

export type ProjectCategory = "Angular" | "Java" | "AI" | "Other" | "Python" | "React";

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
    title: "Spendly - Budget Management",
    description: "Budget Manager web application",
    impact: "Follow your incomes and outcomes",
    stack: ["Angular", "Spring Boot", "PostgreSQL"],
    category: "Angular",
    videoUrl: spendlyImg,
    gitlabUrl: "https://gitlab.com/Gabriel-lopes/spendly",
  },
  {
    id: "2",
    title: "TranslatorDoc",
    description: "Fishmonger's showcase website",
    impact: "Increased demand from retailers and a rise in purchases of fish and shellfish",
    stack: ["React", "ASP.NET Core", "AZURE Services"],
    category: "React",
    videoUrl: translator,
    gitlabUrl: "https://gitlab.com/Gabriel-lopes/translatordoc",
  },
  {
    id: "3",
    title: "Bateau de Thibault",
    description: "Online shop for purchasing from a fishmonger",
    impact: "Increase fish and shellfish sales by creating a second stall",
    stack: ["Angular", "Ionic"],
    category: "Angular",
    videoUrl: bateau,
    gitlabUrl: "https://gitlab.com/Gabriel-lopes/bateau-de-thibault",
  },
  {
    id: "4",
    title: "Bateau de Thibault - Back-Office",
    description: "Live analytics visualization",
    impact: "Monitors 50+ business metrics",
    stack: ["Angular", "Django", "JSON Web Token"],
    category: "Angular",
    videoUrl: bateauoffice,
    gitlabUrl: "https://gitlab.com/Gabriel-lopes/bateau-titi",
  },
  {
    id: "5",
    title: "Moteur de Recherche",
    description: "Bookstore search engine",
    impact: "Easily search by keyword in a library containing hundreds of thousands of words",
    stack: ["Angular", "Python"],
    category: "Angular",
    videoUrl: moteur,
    gitlabUrl: "https://gitlab.com/Gabriel-lopes/moteur_recherche",
  },
  {
    id: "6",
    title: "IA Movies",
    description: "Movies recommender",
    impact: "Easily find your next movie to watch",
    stack: ["Django", "Python", "Scikit learn", "Pandas"],
    category: "AI",
    videoUrl: iamovies,
    gitlabUrl: "https://gitlab.com/Gabriel-lopes/ia-movies",
  },
  {
    id: "7",
    title: "Yoann's Portfolio",
    description: "Modern 3D Designer portfolio",
    impact: "Attractive and professional tool to promote a young 3D Designer",
    stack: ["JS", "HTML", "CSS"],
    category: "Other",
    videoUrl: "https://images.unsplash.com/photo-1517180102446-f3ece451e9d8?w=400",
    gitlabUrl: "https://gitlab.com/Gabriel-lopes/Yoann_Portfolio",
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
    title: "[Apprenticeship] - HRIS / Full-Stack Developer",
    organization: "ADP - Nanterre",
    period: "2022 — 2025",
    highlights: [
      "Migration : JAVA JEE / SQL / Agile - SCRUM / Jenkins / JIRA",
      "Evolution : Client Meeting / JAVA JEE / SQL / HTML & CSS / Agile - SCRUM / Jenkins / JIRA",
      "Ticketing : Client Meeting / JAVA JEE / SQL / HTML & CSS / Corrections / Agile - SCRUM / Jenkins / JIRA",
    ],
  },
  {
    id: "2",
    type: "education",
    title: "Engineering Degree - Architecte des Systèmes d'Informations",
    organization: "CFA INSTA - Paris 02",
    period: "2023 — 2025",
    highlights: [
      "Angular / React / Spring Boot",
      "Docker & Big Data / Microsoft AZURE",
      "Python / Django : pygames / socketio / Tkinter / pandas / sklearn / flask",
      "Network Development & Security", 
      "ROPL (Math)",
    ],
  },
  {
    id: "3",
    type: "education",
    title: "Bachelor - Concepteur Développeur d'Applications",
    organization: "CFA INSTA - Paris 02",
    period: "2022 — 2023",
    highlights: [
      "Data Base Conception",
      "Spring Boot / Symfony / Java Android",
      "Methodology Agile",
    ],
  },
  {
    id: "4",
    type: "experience",
    title: "[Apprenticeship] - Web Developer",
    organization: "Ministère de la Transition Ecologique (Puteaux - La Défense)",
    period: "2021 — 2022",
    highlights: [
      "Cartographie web du parc d’infrastructures : PHP / Data Base (conception) / HTML / CSS / JS",
      "Internal ChatBot : audit & pre-conception",
    ],
  },
  {
    id: "5",
    type: "experience",
    title: "[Internship] Web Developer",
    organization: "Chinaco SARL - Remote Working (Paris)",
    period: "May 2021 — Jun 2021",
    highlights: [
      "Website : Prestashop / Data Base",
    ],
  },
  {
    id: "6",
    type: "education",
    title: "BTS SIO - SLAM",
    organization: "CFA INSTA - Paris 02",
    period: "2021 - 2022",
    highlights: [
      "Java : Native / POO / Java Android", 
      "PHP : Native / POO",
      "Conception of a Database : PhpMyAdmin / JMerise",
      "HTML / CSS",
      "Python / C / C++",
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
    tools: ["Angular", "React", "TypeScript", "HTML", "Tailwind CSS", "SCSS"],
  },
  {
    name: "Backend Development",
    category: "Backend",
    tools: ["Java", "Spring Boot", "PHP", "Node.js", "REST APIs", "Django"],
  },
  {
    name: "Database & Storage",
    category: "Backend",
    tools: ["MySQL", "PhpMyAdmin", "PostgreSQL", "DbHawks"],
  },
  {
    name: "DevOps & Cloud",
    category: "DevOps",
    tools: ["Docker", "GitLab CI/CD", "Jenkins", "AZURE Services"],
  },
  {
    name: "Testing & Quality",
    category: "Other",
    tools: ["JUnit"],
  },
  {
    name: "Tools & Workflows",
    category: "Other",
    tools: ["Git", "Jira", "Diagramms", "Postman", "IntelliJ IDEA", "VSCode", "Eclipse IDE", "Lovable", "JMerise"],
  },
];

export interface Passion {
  id: string;
  title: string;
  description: string;
  icon: string;
  gear?: { name: string; url?: string }[];
}

export const passions: Passion[] = [
  {
    id: "1",
    title: "Travelling",
    description: "Just descovering the World",
    icon: "Plane",
    gear: [
      { name: "China (Chongqing & Chengdu) 💛"},
      { name: "France 🏘️"},
      { name: "Portugal 🏡"},
      { name: "England"},
      { name: "Belgium"},
      { name: "Germany"},
      { name: "Spain"},
      { name: "Ireland ➡️"},
      { name: "Italy ➡️"},
      { name: "Japan ➡️"},
      { name: "China (Shanghai) ➡️"},
    ],
  },
  {
    id: "2",
    title: "Fitness",
    description: "Strength training and functional fitness — consistency is key",
    icon: "Dumbbell",
    gear: [
      { name: "Walk Pad", url: "#" },
      { name: "lifting Straps", url: "#" },
      { name: "Headphones"},
      { name: "MyFitnessPal"},
    ],
  },
  {
    id: "3",
    title: "Investing",
    description: "Long-term value investing and understanding market dynamics",
    icon: "TrendingUp",
    gear: [
      { name: "Interactive Broker", url: "#" },
      { name: "ETF"},
      { name: "S&P500"},
      { name: "VUAA"},
      { name: "Obligations"},
    ],
  },
  {
    id: "4",
    title: "Cooking & Pastry",
    description: "Exploring cuisines and perfecting recipes from France and Portugal",
    icon: "ChefHat",
    gear: [
      { name: "Cozido a Portuguesa"},
      { name: "Galette des Rois"},
      { name: "Bolo Rei"},
      { name: "Macarons (Chocolate) (Rasberry)"},
      { name: "Pancakes"},
      { name: "Yogurt Cake"},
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
