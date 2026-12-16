import {
  Code2,
  Palette,
  Globe,
  Brain,
  Pen,
  Server,
  GitBranch,
  Layers,
  type LucideIcon,
} from "lucide-react";

export interface NavLink {
  label: string;
  href: string;
}

export interface Skill {
  name: string;
  icon: LucideIcon;
  category: string;
  level: number;
}

export interface Project {
  title: string;
  description: string;
  image: string;
  technologies: string[];
  liveUrl: string;
  githubUrl: string;
}

export interface Experience {
  title: string;
  company: string;
  period: string;
  context: string;
  description: string[];
}

export interface Education {
  degree: string;
  institution: string;
  period: string;
  description: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}

export const siteConfig = {
  name: "Hermela Mezgebu",
  initials: "HM",
  title: "Full Stack Developer & UI/UX Designer",
  tagline: "Building Digital Experiences That Matter",
  description:
    "Crafting modern web experiences through clean code, thoughtful design, and user-centered solutions.",
  email: "hermela.mezgebu@email.com",
  location: "Ethiopia",
  resumeUrl: "/Hermela Mezgebu CV.pdf"
};

export const navLinks: NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export const stats = [
  { value: "10+", label: "Projects Completed" },
  { value: "5+", label: "Technologies Mastered" },
  { value: "3+", label: "Certifications Earned" },
];

export const skills: Skill[] = [
  { name: "HTML", icon: Code2, category: "Frontend", level: 95 },
  { name: "CSS", icon: Palette, category: "Frontend", level: 90 },
  { name: "JavaScript", icon: Code2, category: "Frontend", level: 90 },
  { name: "TypeScript", icon: Code2, category: "Frontend", level: 85 },
  { name: "React", icon: Layers, category: "Frontend", level: 88 },
  { name: "Next.js", icon: Globe, category: "Frontend", level: 85 },
  { name: "Tailwind CSS", icon: Palette, category: "Frontend", level: 92 },
  { name: "Node.js", icon: Server, category: "Backend", level: 70 },
  { name: "Laravel", icon: Server, category: "Backend", level: 65 },
  { name: "REST APIs", icon: Server, category: "Backend", level: 75 },
  { name: "Authentication", icon: Server, category: "Backend", level: 70 },
  { name: "MySQL", icon: Server, category: "Backend", level: 65 },
  { name: "Figma", icon: Pen, category: "Design", level: 88 },
  { name: "UI Design", icon: Palette, category: "Design", level: 90 },
  { name: "UX Research", icon: Brain, category: "Design", level: 82 },
  { name: "Wireframing", icon: Pen, category: "Design", level: 85 },
  { name: "Prototyping", icon: Pen, category: "Design", level: 85 },
  { name: "Git", icon: GitBranch, category: "Tools", level: 88 },
  { name: "GitHub", icon: GitBranch, category: "Tools", level: 88 },
  { name: "Vercel", icon: Globe, category: "Tools", level: 85 },
  { name: "VS Code", icon: Code2, category: "Tools", level: 92 },
];

export const projects: Project[] = [
    {
    title: "GUZOET – Ethiopian Intercity Transport Booking Platform",
    description:
      "An Ethiopian intercity transport booking platform designed to help travelers explore routes and book bus or rail seats, with transport operator options and charter booking levels. Developed as an INSA Summer Camp project.",
    image: "/projects/guzoet.png",
    technologies: ["React", "Laravel", "PostgreSQL"],
    liveUrl: "https://guzo-et-1mry.vercel.app/",
    githubUrl: "https://github.com/Hermela-Mezgebu/GuzoET",
  },

  {
    title: "Billboard Advertisement Booking Platform",
    description:
      "Advertisement booking platform connecting billboard owners and advertisers.",
    image: "/projects/billboard.png",
    technologies: ["Next.js", "Laravel", "MySQL", "Tailwind"],
    liveUrl: "https://billboard-ad.vercel.app",
    githubUrl: "https://github.com/Hermela-Mezgebu/Billboard",
  },
  {
    title: "Restaurant Management System",
    description:
      "Restaurant operations and reservation management system.",
    image: "/projects/restaurant.png",
    technologies: ["React", "Node.js", "MongoDB", "Tailwind"],
    liveUrl: "https://github.com/Hermela-Mezgebu/Restaurant-Reservation-Table-Management-System",
    githubUrl: "https://github.com/Hermela-Mezgebu/restaurant",
  },

  {
  title: "Escrow ET – Ethiopian Escrow Payment Platform",
  description:
    "An API-driven escrow payment platform designed to build trust in Ethiopian e-commerce by protecting buyer-seller transactions. Developed as part of INSA Cyber Talent Center Summer Camp, Group 6, featuring Chapa sandbox payment integration, QR/PIN delivery verification, double-entry ledger, and dispute resolution.",
  image: "/projects/escrow-et.png",
  technologies: [
    "React",
    "Django REST Framework",
    "Flutter",
    "Chapa API",
    "SQLite"
  ],
  liveUrl: "https://github.com/sudik2005/Escrow-ET",
  githubUrl: "https://github.com/sudik2005/Escrow-ET",
},
  {
    title: "E-Commerce Website",
    description: "Modern online shopping platform.",
    image: "/projects/ecommerce.png",
    technologies: ["Next.js", "TypeScript", "Prisma", "Stripe"],
    liveUrl: "https://github.com/Hermela-Mezgebu/ecommerce",
    githubUrl: "https://github.com/Hermela-Mezgebu/ecommerce",
  },
  {

  title: "Coffee Shop Website",

  description:

    "A modern and responsive coffee shop website featuring menu showcases, featured products, customer reviews, and an engaging user experience designed to attract and retain customers.",

  image: "/projects/coffee-shop.png",

  technologies: ["React", "Next.js", "Tailwind CSS", "JavaScript"],

  liveUrl: "https://coffee-shop-chi-five.vercel.app",

  githubUrl: "https://github.com/Hermela-Mezgebu/coffee-shop",

},                                         
 {

  title: "Movie Discovery App",

  description:

    "A dynamic movie application that allows users to discover trending movies, search for their favorite titles, explore movie details, ratings, and browse an extensive collection of films.",

  image: "/projects/movie-app.png",

  technologies: ["React", "Next.js", "TMDB API", "Tailwind CSS"],

  liveUrl: "https://movie-app-tan-psi.vercel.app",

  githubUrl: "https://github.com/Hermela-Mezgebu/movie-app",

},
  {
    title: "EthioCulture",
    description:
      "AI-powered platform preserving Ethiopian cultural heritage through interactive experiences.",
    image: "/projects/ethioculture.png",
    technologies: ["Next.js", "AI", "TypeScript", "Tailwind"],
    liveUrl: "https://ethioculture.vercel.app",
    githubUrl: "https://github.com/Hermela-Mezgebu/ethioculture",
  },
];

export const experiences: Experience[] = [

  {
    title: "Backend Developer (Team Contributor)",
    company: "INSA Cyber Talent Center – Summer Camp, Group 6",
    period: "2026",
    context: "Collaborative Software Development Project",
    description: [
      "Participated in the development of Escrow ET, an API-driven escrow payment platform designed to build trust in Ethiopian e-commerce.",
      "Contributed to both backend and frontend development, alongside system design and architecture.",
      "Collaborated with a multidisciplinary team to develop features including escrow-based payments, QR/PIN delivery verification, transaction tracking, and dispute resolution.",
      "Worked on a sandbox-based payment solution integrating Chapa, with a double-entry ledger for auditable transaction records."
    ],
  },

  {
    title: "Full-Stack Development Intern",
    company: "Ewenet Communication PLC",
    period: "2026",
    context: "Internal company projects",
    description: [
      "Contributed to the development of internal company projects, including a Billboard Rental Management Platform and a Restaurant Reservation System.",
      "Worked across frontend and backend development as part of the project team.",
      "The projects are presented as working demos; they are not described as commercially sold or used by external customers.",
    ],
  },
  {
    title: "Frontend Development Intern",
    company: "Syntax Solutions PLC",
    period: "2026",
    context: "Client project",
    description: [
      "Contributed to frontend development for a client project during the internship.",
      "Worked on implementing the user-facing interface as part of the development work.",
    ],
  },
];

export const education: Education[] = [
  {
    degree: "B.Sc. in Software Engineering",
    institution: "Bahir Dar University",
    period: "2022 - Present",
    description:
      "Pursuing a Bachelor's degree in Software Engineering with a focus on software development, web technologies, system design, and modern engineering practices.",
  },
  {
    degree: "Full Stack Web Development",
    institution: "SkillBridge Institute Of Technology (SBIT) 🇪🇹",
    period: "2025",
    description:
      "Completed an intensive training program covering frontend and backend development, database management, API integration, and modern web technologies.",
  },
  {
    degree: "UI/UX Design Certification",
    institution: "SkillBridge Institute Of Technology (SBIT) 🇪🇹",
    period: "2025",
    description:
      "Earned professional certification in UI/UX design, focusing on user research, wireframing, prototyping, usability principles, and modern interface design.",
  },
];

export const certifications = [
  {
    title: "Responsive Web Design",
    issuer: "freeCodeCamp",
    period: "2025",
    image: "/certificates/responsive-web-design.png",
    credentialUrl:
      "https://freecodecamp.org/certification/your-id/responsive-web-design",
  },
   {
    title: "She Codes Hackathon Certificate",
    issuer: "She Codes AASTU",
    period: "2025",
    image: "/certificates/she-codes-hackathon.png",
  },
  {
    title: "JavaScript Algorithms and Data Structures",
    issuer: "freeCodeCamp",
    period: "2025",
    image: "/certificates/javascript-algorithms-and-data-structures.png",
    credentialUrl:
      "https://freecodecamp.org/certification/your-id/javascript-algorithms-and-data-structures",
  },
 
   {
    title: "Volunteer Service Certificate",
    issuer: "Askal Charity Association",
    period: "2025",
    image: "/certificates/volunteer.png",
  },
   {
    title: "British Councile Peace Education Certificate",
    issuer: "British Councile and the European Union",
    period: "2024",
    image: "/certificates/british council.png",
  },
   {
    title: "UX/UI Certificate",
    issuer: "SkillBridge Institute Of Technology (SBIT)",
    period: "2025",
    image: "/certificates/ux ui design.png",
  },
  
 
];

export const socialLinks: SocialLink[] = [
  {
    name: "GitHub",
    url: "https://github.com/hermelamezgebu",
    icon: "github",
  },
  {
    name: "LinkedIn",
    url: "https://linkedin.com/in/hermelamezgebu",
    icon: "linkedin",
  },
  {
    name: "Telegram",
    url: "https://t.me/hermelamezgebu",
    icon: "telegram",
  },
  {
    name: "Email",
    url: "mailto:hermelamezgebu11@email.com",
    icon: "mail",
  },
];

export const categoryIcons: Record<string, LucideIcon> = {
  Frontend: Code2,
  Backend: Server,
  Design: Palette,
  Tools: GitBranch,
};
