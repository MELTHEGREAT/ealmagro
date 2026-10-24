import resort from "./assets/resort.webp";
import duyanan from "./assets/duyanan.webp";

export const TO = "almagronormel.12@gmail.com";
export const NODES = [["Web", 17, 26], ["Support", 80, 18], ["Digital", 88, 63], ["Systems", 55, 89], ["Creative", 13, 72]];
export const FILTERS = ["Web", "Systems", "Support"];

export const PROJECTS = [
  { id: "resort", tags: ["Web"], kind: "Web / Frontend", title: "Adventure Resort Booking",
    desc: "A resort booking interface designed for a modern hospitality experience.",
    stack: ["React", "Vite", "Tailwind CSS"], link: "https://adventure-resort-kappa.vercel.app/",
    img: resort, alt: "Adventure Resort home page with a mountain lake hero and a Choose Your Stay section." },
  { id: "kiosk", tags: ["Web", "Systems"], kind: "Capstone / Full-stack", title: "Duyanan Kiosk Ordering System",
    desc: "Academic capstone project for a restaurant kiosk ordering system with descriptive analytics. It covers the ordering workflow, database structure, and analytics.",
    stack: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"], badge: "Best in Capstone",
    img: duyanan, alt: "Duyanan logo: white script lettering with a green leaf on an orange background." },
  { id: "support", tags: ["Support", "Systems"], kind: "Professional experience", title: "Technical Support",
    desc: "Real-world technical support involving troubleshooting, networking, customer communication, and problem solving. It covers routers, mesh Wi-Fi systems, and range extenders, with connectivity, IP configuration, and firmware diagnosis. It also produces clear case records and step-by-step customer instructions.",
    stack: ["Networking", "Troubleshooting", "Customer communication"] },
];

export const SERVICES = [
  ["Admin & organization", "Spreadsheets, Google Workspace, file organization, scheduling, documentation"],
  ["Technical support", "Troubleshooting, customer support, networking, hardware and software assistance"],
  ["Web", "React, JavaScript, HTML/CSS, PHP, basic backend development"],
  ["Digital content", "Canva, social media content, basic visual design, digital assets"],
  ["Data & documents", "Excel, Google Sheets, data organization, reports, documentation"],
  ["Business support", "Research, communication, task coordination, and digital workflows"],
];
export const HELP = ["Virtual assistance", "Administrative support", "Data entry & organization", "Spreadsheet management", "Web support", "Technical support", "Canva / basic graphic design", "Research & documentation", "Email & calendar management", "File organization"];
export const EXPERIENCE = [
  ["Technical Support Specialist, TP-Link", "November 2025 to present"],
  ["E-Commerce Operations & Digital Logistics", "September 2024 to October 2025"],
  ["IT Support / Technical OJT, PUP", "June to September 2025"],
];
export const STACK = ["React", "JavaScript", "PHP", "Node.js", "MySQL", "Python", "C++", "HTML", "CSS"];
export const TOOLS = ["Excel", "Google Workspace", "Microsoft 365", "Canva", "Amazon myTicket", "GitHub", "VS Code"];
export const CATS = ["Web", "Technical support", "Admin & organization", "Digital content", "Data & documents", "Other"];
