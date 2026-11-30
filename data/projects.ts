import "server-only";

import fs from "node:fs";
import path from "node:path";

import type { Project } from "@/types";

// Only the image folder needs to be specified.
const projectEntries: Omit<Project, "images">[] = [
  {
    id: 1,
    slug: "pal-puter",
    title: "Pal-Puter",
    shortDescription:
      "A gamified programming learning platform designed to make learning Java, Python, and C++ more engaging through interactive lessons, quizzes, and game mechanics.",
    description:
      "Pal-Puter is a gamified programming learning application that aims to make learning programming languages more fun, interactive, and engaging. Supporting Java, Python, and C++, the platform incorporates game mechanics such as experience points, levels, achievement badges, leaderboards, and an in-game currency system to encourage continuous learning. It also features structured programming lessons, interactive quizzes, progress tracking, and certificate generation with SHA-256-based verification. The platform is complemented by a mobile application that serves as an extension of the web application, providing certificate generation and verification, learning progress monitoring, and quiz score history.",
    technologies: [
      "Kotlin",
      "Next.js",
      "Node.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "PostgreSQL",
      "Git",
    ],
    category: "Web & Mobile Application",
    imageFolder: "images/projects/pal-puter",
    featured: true,
    links: {
      live: "https://pal-puter.vercel.app",
    },
    features: [
      "Gamified programming lessons and learning stages",
      "Interactive quizzes at the end of every lesson topic",
      "Experience points and leveling system",
      "Achievement badges and leaderboards",
      "Certificate generation and SHA-256-based verification",
      "Learning progress tracking",
      "Gear Points, an in-game currency used to purchase boosts from the shop",
      "Companion mobile application for certificate management, progress tracking, and quiz score history",
    ],
    details: {
      role: "Lead Developer",
      developmentPeriod: "May 2025 - July 2025",
      teamSize: "4",
      responsibilities: [
        "Led the development of the web application and its mobile counterpart",
        "Handled frontend and backend development",
        "Designed and implemented the application's gamification systems",
        "Developed the programming lessons, quizzes, and progress tracking functionalities",
        "Implemented certificate generation and SHA-256-based verification",
        "Developed the companion mobile application and its integration with the web platform",
      ],
    },
  },
  {
    id: 2,
    slug: "coolhub",
    title: "CoolHub",
    shortDescription:
      "A collaboration platform that connects brands and merchants with social media creators, streamlining collaboration management from posting opportunities to reviewing deliverables.",
    description:
      "CoolHub is a collaboration platform designed to connect brands and merchants with social media creators. It allows brands to publish collaboration opportunities, specify campaign requirements, and manage creator partnerships within a centralized platform. The application streamlines the collaboration process through features such as a WYSIWYG editor for creating collaboration posts, transaction processing, real-time messaging, and an integrated deliverable review and approval workflow. It also includes an administrative portal for managing users and overseeing platform operations.",
    technologies: [
      "Laravel",
      "Vue.js",
      "React",
      "PHP",
      "Node.js",
      "TypeScript",
      "Tailwind CSS",
      "MySQL",
      "Git",
    ],
    category: "Web Application",
    imageFolder: "images/projects/coolhub",
    featured: true,
    features: [
      "Brand and creator collaboration management",
      "Collaboration opportunity creation and publishing",
      "WYSIWYG editor for collaboration post descriptions",
      "Transaction processing",
      "Real-time messaging between brands and creators",
      "Deliverable submission and review workflow",
      "Deliverable approval and rejection management",
      "Administrative portal and user management",
    ],
    details: {
      role: "Full-Stack Developer",
      developmentPeriod: "January 2026 - June 2026",
      teamSize: "8",
      responsibilities: [
        "Contributed to both frontend and backend development",
        "Developed and maintained application features across the frontend and backend",
        "Worked on the implementation of platform functionalities and user workflows",
        "Contributed to the integration of application components",
      ],
    },
  },
  {
    id: 3,
    slug: "empleo",
    title: "Empleo",
    shortDescription:
      "A Human Resource Management System (HRMS) that centralizes employee management, attendance monitoring, leave requests, reimbursements, and other HR operations.",
    description:
      "Empleo is a Human Resource Management System designed to streamline and centralize organizational HR operations. The platform provides functionalities for employee and trainee management, attendance tracking, leave requests, reimbursement processing, and employee dashboards. It also features an integrated announcement system with a WYSIWYG editor, a customizable permission management system for creating role-specific permission templates, and an attendance system that allows employees to clock in and out. These functionalities help simplify everyday HR processes and provide a centralized environment for managing employee-related operations.",
    technologies: [
      "Laravel",
      "PHP",
      "JavaScript",
      "TypeScript",
      "React",
      "Tailwind CSS",
      "Node.js",
      "MySQL",
      "Git",
    ],
    category: "Human Resource Management System",
    imageFolder: "images/projects/empleo",
    featured: true,
    features: [
      "Employee information and management",
      "Trainee and intern management",
      "Attendance tracking and employee clock-in/clock-out",
      "Leave request management",
      "Reimbursement request processing",
      "HR dashboards and monitoring",
      "Company announcements with a WYSIWYG editor",
      "Customizable permission templates for different user roles",
      "Additional HR management functionalities",
    ],
    details: {
      role: "Full-Stack Developer",
      developmentPeriod: "June 2026 - July 2026",
      teamSize: "10+",
      responsibilities: [
        "Contributed to both frontend and backend development",
        "Developed and maintained HRMS application functionalities",
        "Worked on employee management and HR-related workflows",
        "Contributed to the implementation and integration of application features",
      ],
    },
  },
  {
    id: 4,
    slug: "game-hub",
    title: "Game Hub",
    shortDescription:
      "A game discovery and repository website where users can browse, search, and explore video games along with their descriptions, platforms, genres, and media.",
    description:
      "Game Hub is a personal web development project that provides a centralized platform for discovering and exploring video games. Users can browse a collection of games, apply different filters, and search for specific titles. Each game has a dedicated information display containing its description, supported platforms, genre, publisher, screenshots, and available trailers. The project focuses on providing an organized and accessible way for users to explore video games and their details.",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Git"],
    category: "Web Application",
    imageFolder: "images/projects/game-hub",
    featured: false,
    links: {
      live: "https://game-hub-gules-mu.vercel.app",
    },
    features: [
      "Game browsing and discovery",
      "Search functionality for finding specific games",
      "Multiple filtering options",
      "Detailed game descriptions and information",
      "Supported platforms and genre information",
      "Game publisher information",
      "Game screenshots and image galleries",
      "Game trailer previews when available",
    ],
    details: {
      role: "Sole Developer",
      developmentPeriod: "April 2025",
      teamSize: "1",
      responsibilities: [
        "Designed and developed the entire application independently",
        "Implemented the user interface and responsive layouts",
        "Developed the game search and filtering functionalities",
        "Implemented the game information and media display components",
      ],
    },
  },
  {
    id: 5,
    slug: "parapurrnalia",
    title: "ParaPURRnalia",
    shortDescription:
      "A theoretical pet store website developed as an academic project to showcase the store, advertise its offerings, and display its products.",
    description:
      "ParaPURRnalia is a website developed as part of an academic project, conceptualized as an online presence for a theoretical pet store. The website aims to introduce and promote the store while showcasing its available products. As one of the earlier projects during the initial stages of learning web development, it provided practical experience in frontend development, website layout design, and implementing interactive functionalities using vanilla JavaScript.",
    technologies: ["HTML", "CSS", "JavaScript", "Git"],
    category: "Website",
    imageFolder: "images/projects/parapurrnalia",
    featured: false,
    links: {
      live: "https://seishiii.github.io/ParaPURRnalia/",
    },
    features: [
      "Pet store introduction and promotional content",
      "Product showcase",
      "Interactive website elements using vanilla JavaScript",
      "Custom website layout and styling",
    ],
    details: {
      role: "Frontend Developer",
      developmentPeriod: "May 2022",
      teamSize: "6",
      responsibilities: [
        "Contributed to the website's visual design and layout",
        "Developed the website's interactive functionalities using vanilla JavaScript",
        "Implemented frontend components using HTML and CSS",
      ],
    },
  },
];

// Discover images inside a project's public folder.
function getProjectImages(folder: string): string[] {
  const absolutePath = path.join(process.cwd(), "public", folder);

  if (!fs.existsSync(absolutePath)) {
    console.warn(`Project image folder not found: ${folder}`);
    return [];
  }

  const supportedExtensions = [".png", ".jpg", ".jpeg", ".webp", ".avif"];

  const files = fs.readdirSync(absolutePath, {
    withFileTypes: true,
  });

  return files
    .filter(
      (file) =>
        file.isFile() &&
        supportedExtensions.includes(path.extname(file.name).toLowerCase()),
    )
    .map((file) => file.name)
    .sort((a, b) =>
      a.localeCompare(b, undefined, {
        numeric: true,
        sensitivity: "base",
      }),
    )
    .map((filename) => `/${folder}/${filename}`);
}

// Attach discovered images to each project.
export const projects: Project[] = projectEntries.map((project) => ({
  ...project,
  images: getProjectImages(project.imageFolder),
}));

export const getProjectBySlug = (slug: string) =>
  projects.find((project) => project.slug === slug);

export const getFeaturedProjects = () =>
  projects.filter((project) => project.featured);

export const getAllTechnologies = () =>
  Array.from(
    new Set(projects.flatMap((project) => project.technologies)),
  ).sort();
