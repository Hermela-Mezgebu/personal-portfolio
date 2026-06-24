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
  title: "Frontend Developer & UI/UX Designer",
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
    title: "Billboard Advertisement Booking Platform",
    description:
      "Advertisement booking platform connecting billboard owners and advertisers.",
    image: "/projects/billboard.png",
    technologies: ["Next.js", "Laravel", "MySQL", "Tailwind"],
    liveUrl: "https://billboard-ad.vercel.app",
    githubUrl: "https://github.com/hermelamezgebu/billboard",
  },
  {
    title: "Restaurant Management System",
    description:
      "Restaurant operations and reservation management system.",
    image: "/projects/restaurant.png",
    technologies: ["React", "Node.js", "MongoDB", "Tailwind"],
    liveUrl: "https://restaurant-mgmt.vercel.app",
    githubUrl: "https://github.com/hermelamezgebu/restaurant",
  },
  {
    title: "E-Commerce Website",
    description: "Modern online shopping platform.",
    image: "/projects/ecommerce.png",
    technologies: ["Next.js", "TypeScript", "Prisma", "Stripe"],
    liveUrl: "https://ecommerce-demo.vercel.app",
    githubUrl: "https://github.com/hermelamezgebu/ecommerce",
  },
  {

  title: "Coffee Shop Website",

  description:

    "A modern and responsive coffee shop website featuring menu showcases, featured products, customer reviews, and an engaging user experience designed to attract and retain customers.",

  image: "/projects/coffee-shop.png",

  technologies: ["React", "Next.js", "Tailwind CSS", "JavaScript"],

  liveUrl: "https://coffee-shop-chi-five.vercel.app",

  githubUrl: "https://github.com/hermelamezgebu/coffee-shop",

},                                         
 {

  title: "Movie Discovery App",

  description:

    "A dynamic movie application that allows users to discover trending movies, search for their favorite titles, explore movie details, ratings, and browse an extensive collection of films.",

  image: "/projects/movie-app.png",

  technologies: ["React", "Next.js", "TMDB API", "Tailwind CSS"],

  liveUrl: "https://movie-app-tan-psi.vercel.app",

  githubUrl: "https://github.com/hermelamezgebu/movie-app",

},
  {
    title: "EthioCulture",
    description:
      "AI-powered platform preserving Ethiopian cultural heritage through interactive experiences.",
    image: "/projects/ethioculture.png",
    technologies: ["Next.js", "AI", "TypeScript", "Tailwind"],
    liveUrl: "https://ethioculture.vercel.app",
    githubUrl: "https://github.com/hermelamezgebu/ethioculture",
  },
];

export const experiences: Experience[] = [
  {
    title: "Frontend Developer",
    company: "Freelance / Projects",
    period: "2024 - Present",
    description: [
      "Built responsive web applications using React, Next.js, and TypeScript",
      "Developed full-stack projects integrating REST APIs and databases",
      "Collaborated with clients to translate requirements into technical solutions",
      "Implemented modern UI/UX principles across multiple projects",
    ],
  },
  {
    title: "UI/UX Designer",
    company: "Freelance Design",
    period: "2023 - Present",
    description: [
      "Conducted user research and created wireframes for web applications",
      "Designed intuitive interfaces using Figma with focus on accessibility",
      "Created interactive prototypes for client presentations",
      "Developed design systems ensuring consistent brand experiences",
    ],
  },
{
  title: "Full-Stack Development Intern",
  company: "Ewenet Communication PLC",
  period: "2026",
  description: [
    "Built and maintained web application features across both frontend and backend systems.",
    "Worked with APIs, databases, and authentication systems to deliver seamless user experiences.",
    "Collaborated within an agile team environment, contributing to code quality, testing, and performance improvements.",
  ],
},
{
  title: "Frontend Development Intern",
  company: "Syntax Solution PLC",
  period: "2026",
  description: [
    "Designed and implemented responsive user interfaces with a focus on usability and accessibility.",
    "Translated UI/UX designs into interactive, high-performance web applications.",
    "Improved user experience through performance optimization, bug fixing, and continuous collaboration with the development team.",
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
