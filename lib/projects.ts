export type ProjectStatus = "Live" | "In progress" | "Concept";

export interface Project {
  id: string;
  num: string;
  title: string;
  tagline: string;
  description: string;
  stack: string[];
  tags: string[];
  status: ProjectStatus;
  span: number; // out of 12 cols
  image?: string;
  url?: string;
  client?: string;
}

export const projects: Project[] = [
  {
    id: "roomly",
    num: "01",
    title: "Roomly",
    tagline: "Accommodation booking, built for Nigeria.",
    description:
      "Cross-platform mobile app helping users discover, book, and pay for accommodation with interactive Mapbox navigation, route-finding, and seamless Paystack integration. Frontend, backend, and infra — solo-built.",
    stack: ["React Native", "Expo", "Node.js", "Mapbox", "Paystack", "MongoDB"],
    tags: ["Mobile", "Full-Stack"],
    status: "Live",
    span: 7,
    image: "/projects/roomly.png",
    url: "https://roomly-admin.vercel.app/"
  },
  {
    id: "sosasa-logistics",
    num: "02",
    title: "Sosasa Logistics",
    tagline: "Logistics platform with real-time tracking and ops admin.",
    description:
      "Engineered a real-time corporate logistics platform paired with a full backend admin panel: shipment tracking, logistics record management, and a finance/operations dashboard the team uses to review revenue, audit movements, and manage internal records.",
    stack: ["Next.js", "Node.js", "MongoDB", "TypeScript"],
    tags: ["Logistics", "Full-Stack"],
    status: "Live",
    span: 5,
    image: "/projects/sosasa-logistics.png",
  },
  {
    id: "itrustcapital",
    num: "03",
    title: "iTrustCapital",
    tagline: "Trading dashboard + admin, built for a US client.",
    description:
      "Fully integrated trading platform covering forex, crypto, stocks, indices and commodities, with a real-time price feed, copy-trading flows, and a tiered account model. Paired with an admin panel that oversees users, trades, payouts, and platform configuration end-to-end.",
    stack: ["Next.js", "TypeScript", "Node.js", "MongoDB", "Real-time"],
    tags: ["Fintech", "Full-Stack"],
    status: "Live",
    span: 7,
    image: "/projects/itrustcapital.png",
    url: "https://bina-test.vercel.app/",
    client: "California, USA",
  },
  {
    id: "port2porthub",
    num: "04",
    title: "Port2PortHub",
    tagline: "Real-time port-to-port shipment tracking.",
    description:
      "Global logistics platform with live shipment tracking across ocean, air and road freight. Operations dashboard ties tracking, customs status, and route history together so freight teams can move cargo without losing sight of it.",
    stack: ["Next.js", "Node.js", "WebSockets", "MongoDB"],
    tags: ["Logistics", "Real-time"],
    status: "Live",
    span: 5,
    image: "/projects/port2porthub.png",
    url: "https://www.port2porthub.com/",
  },
  {
    id: "security",
    num: "05",
    title: "Sokari Securities",
    tagline: "Security Company Website",
    description:
      "Built a modern enterprise-grade security company website to establish the company’s online presence, strengthen its digital footprint, and attract new clients.",
    stack: ["Nextjs", "TailwindCSS"],
    tags: ["Security", "Frontend Development"],
    status: "Live",
    span: 6,
    image: "/projects/sokari-securities.png",
    url: "https://sokari-security.vercel.app/"
  },
//   {
//     id: "portfolioai",
//     num: "06",
//     title: "PortfolioAI",
//     tagline: "One prompt, your portfolio.",
//     description:
//       "A SaaS that generates dev portfolios from a GitHub username + bio prompt, deploying to Vercel in one click.",
//     stack: ["Next.js", "Anthropic API", "Vercel"],
//     tags: ["SaaS", "AI"],
//     status: "Concept",
//     span: 6,
//   },
//   {
//     id: "shiptrack",
//     num: "07",
//     title: "ShipTrack",
//     tagline: "Real-time logistics dashboard.",
//     description:
//       "An interstate logistics platform with live map tracking, dispatch routing, and a customer mobile app.",
//     stack: ["Next.js", "React Native", "WebSockets"],
//     tags: ["Logistics", "Real-time"],
//     status: "Concept",
//     span: 6,
//   },
//   {
//     id: "paystackkit",
//     num: "08",
//     title: "PaystackKit",
//     tagline: "DX-first Paystack SDK.",
//     description:
//       "An open-source, type-safe wrapper around Paystack's API for Node + React Native, with hooks, mocks, and webhook helpers.",
//     stack: ["TypeScript", "Open Source", "SDK"],
//     tags: ["SDK", "Open Source"],
//     status: "Concept",
//     span: 6,
//   },
];
