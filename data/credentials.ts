import type { Education, Certification, Achievement, Resume } from "@/types";

export const education: Education[] = [
  {
    id: 1,
    institution: "Far Eastern University - Alabang",
    degree: "Bachelor of Science in Information Technology",
    specialization: "Web and Mobile Application Development",
    description:
      "Completed a degree focused on information technology, software development, and web and mobile application development.",
    period: "2022 - 2026",
    achievements: [
      "Graduated with honors, achieving a high GPA and demonstrating excellence in coursework.",
      "Ranked among the top students in the program, showcasing strong academic performance.",
      "Actively participated in IT-related competitions and events, gaining practical experience and recognition.",
    ],
  },
];

export const certifications: Certification[] = [
  {
    id: 1,
    name: "Information Technology Specialist in Networking",
    issuer: "Certiport",
    credentialId: "90091307",
    file: "/credentials/certificates/networking.pdf",
    image: "/credentials/previews/networking.png",
  },
  {
    id: 2,
    name: "TOPCIT Level 3 Passer",
    issuer: "TOPCIT",
    credentialId: "TL2503002333",
    file: "/credentials/certificates/14thTOPCIT.pdf",
    image: "/credentials/previews/14thTOPCIT.png",
  },
];

export const achievements: Achievement[] = [
  {
    id: 1,
    title: "Top Performing Student in BSIT-WMA",
    organization: "Far Eastern University - Alabang",
    year: "2024",
    description: "Rank 1",
  },
  {
    id: 2,
    title: "Top Performing Student in BSIT-WMA",
    organization: "Far Eastern University - Alabang",
    year: "2025",
    description: "Rank 2",
  },
  {
    id: 3,
    title: "13th IT Skills Olympics Participant - Web Design",
    organization: "University of Makati",
    year: "2024",
  },
  {
    id: 4,
    title: "14th IT Skills Olympics Participant - Web Design",
    organization: "University of Makati",
    year: "2025",
  },
];

export const resume: Resume = {
  file: "/credentials/resume/Resume.pdf",
  lastUpdated: "Nov 08, 2026",
};
