import resort from "./assets/resort.webp";
import duyanan from "./assets/duyanan.webp";
import trifts from "./assets/urbantrifts-store.webp";
import triftsChat from "./assets/urbantrifts-chat.webp";
import triftsDesk from "./assets/urbantrifts-dashboard.webp";

export const TO = "almagronormel.12@gmail.com";
export const NODES = [["Web", 17, 26], ["Support", 80, 18], ["Digital", 88, 63], ["Systems", 55, 89], ["Creative", 13, 72]];
export const FILTERS = ["Web", "Systems", "Support"];

export const PROJECTS = [
  { id: "trifts", tags: ["Web"], kind: "Web / Frontend", title: "Urban Trifts",
    desc: "A storefront for a curated pre-loved sneaker shop, built around the line “Good shoes. Second stories.” It includes a hero showcase, collection navigation, product search, wishlist and cart icons, and a free-shipping banner.",
    stack: ["Responsive design", "E-commerce UI", "Brand styling"], link: "https://urbantrifts-mel.vercel.app/",
    img: trifts, alt: "Urban Trifts home page with the headline Good shoes. Second stories. and a pre-loved sneaker on a tilted card." },
  { id: "trifts-assistant", tags: ["Web", "Systems", "Support"], kind: "AI application / Full-stack", title: "Urban Trifts Support Desk: AI Customer Assistant",
    desc: "A support chat assistant for the Urban Trifts shop. Shoppers can ask about late orders, returns, or a wrong size, and are told that a teammate confirms order, return, and refund details. It runs on a locally hosted Ollama model.",
    stack: ["Ollama", "Node.js", "Local LLM", "Chat UI"], link: "https://urban-trifts-support-desk-web.vercel.app/",
    img: triftsChat, alt: "Urban Trifts support chat with the heading How can I help you today? and suggested prompts such as Track a late order and Start a return." },
  { id: "trifts-dashboard", tags: ["Web", "Systems", "Support"], kind: "Support tool / Demo", title: "Urban Trifts Support Desk: Agent Dashboard",
    desc: "A demo dashboard for support agents with a ticket inbox, status, priority, and category controls, and manual escalation. An AI reply assistant drafts responses from a knowledge base. It runs on fictional data saved in the browser.",
    stack: ["AI-assisted replies", "Knowledge base", "Ticket workflow"], link: "https://urbantriftssd-7dby.vercel.app/",
    img: triftsDesk, alt: "Urban Trifts Support Desk dashboard showing ticket counts, an inbox list, a ticket detail view, and an AI assistance panel." },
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
