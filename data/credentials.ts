import type { Education, Certification, Achievement, Resume } from "@/types";

export const education: Education[] = [
  {
    id: 1,
    institution: "Far Eastern University - Alabang",
    degree: "Bachelor of Science in Information Technology",
    specialization: "Web and Mobile Application",
    description:
      "Completed a degree focused on information technology, software development, and web and mobile application development.",
    period: "2022 - 2026",
    achievements: [
      "Graduated with latin honor Magna Cum Laude, achieving a high GWA and demonstrating excellence in coursework.",
      "Ranked among the top students in the program, showcasing strong academic performance.",
      "Actively participated in IT-related competitions and events, gaining practical experience and recognition.",
    ],
  },
];

export const certifications: Certification[] = [
  {
    id: 1,
    name: "Information Technology Specialist in Networking",
    issuer: "Pearson Professional Programs",
    credentialId: "X5YE-XM3b",
    issueDate: "June 2024",
    expirationDate: "June 2029",
    file: "/credentials/certificates/networking.pdf",
    image: "/credentials/previews/networking.png",
    verificationUrl:
      "https://www.certiport.com/portal/Pages/PrintTranscriptInfo.aspx?action=Cert&id=464&cvid=dqfGOLr05Zr/8t81Y8sDSg==",
  },
  {
    id: 2,
    name: "Information Technology Specialist in Python",
    issuer: "Pearson Professional Programs",
    credentialId: "waq2r-FaSQ",
    issueDate: "November 2025",
    expirationDate: "November 2030",
    file: "/credentials/certificates/python.pdf",
    image: "/credentials/previews/python.png",
    verificationUrl:
      "https://www.certiport.com/portal/Pages/PrintTranscriptInfo.aspx?action=Cert&id=471&cvid=YE6RqAp7jbd5HnDRyytMrQ==",
  },
  {
    id: 3,
    name: "13th TOPCIT Philippines - Level 3",
    issuer:
      "Institute of Information & Communications Technology Planning & Evaluation (IITP)",
    credentialId: "TL2506003692",
    issueDate: "December 2025",
    expirationDate: "December 2027",
    file: "/credentials/certificates/13thTOPCIT.pdf",
    image: "/credentials/previews/13thTOPCIT.png",
  },
  {
    id: 4,
    name: "14th TOPCIT Philippines - Level 4",
    issuer:
      "Institute of Information & Communications Technology Planning & Evaluation (IITP)",
    credentialId: "TL2603002420",
    issueDate: "July 2026",
    expirationDate: "July 2028",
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
