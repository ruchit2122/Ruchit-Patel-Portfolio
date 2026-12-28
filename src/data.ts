// All portfolio copy lives here. Numbers come from the resume (public/Ruchit_Resume.pdf): keep them in sync.
import LogamLogo from "./assets/homepage/logo.avif";
import JinarthLogo from "./assets/homepage/Jinarth.png";
import VirtuantLogo from "./assets/homepage/Virtuant.png";

export const email = "ruchitp167@gmail.com";
export const phone = { href: "tel:+919664522649", label: "+91 96645 22649" };
export const resume = "./Ruchit_Resume.pdf";
export const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/ruchit-patel2122/" },
  { label: "GitHub", href: "https://github.com/ruchit2122" },
  { label: "Instagram", href: "https://www.instagram.com/02ruchit/" },
];

export const stats = [
  { value: "+26%", label: "Store conversion", note: "Shopify storefronts built with Liquid themes and dynamic product sections." },
  { value: "40%", label: "Faster storefronts", note: "Page performance work on live storefronts." },
  { value: "90%", label: "Shorter delivery", note: "Reusable components, coding standards and AI-assisted workflows." },
  { value: "10", label: "Brands managed", note: "Live stores and sites I build, run and improve." },
];

export const roles = [
  {
    title: "Executive – Software Development",
    company: "Logam Digital Pvt. Ltd.",
    time: "Apr 2026 – Present",
    logo: LogamLogo,
    darkLogo: true, // white logo: needs a dark circle
    text: "Shopify storefronts with Liquid themes and dynamic product sections, webhook automations in Pabbly that cut manual order tracking by 20%, and Claude Code with MCP connectors.",
    metric: ["+26%", "store conversion"],
  },
  {
    title: "Lead Front End Developer",
    company: "Jinarth Infotech",
    time: "Jan 2025 – Apr 2026",
    logo: JinarthLogo,
    text: "Led frontend delivery for 5+ projects across engineering, SaaS, pharma-tech and import-export, with reusable components and coding standards.",
    metric: ["90%", "faster delivery"],
  },
  {
    title: "Jr. Front End Developer",
    company: "Virtuant Infotech Pvt. Ltd.",
    time: "Jan 2024 – Dec 2024",
    logo: VirtuantLogo,
    text: "Responsive websites, dashboards and interfaces for visa consultancy, marathon and SaaS platforms; trained interns in frontend development.",
    metric: ["40%", "faster pages"],
  },
  {
    title: "Web Developer Intern",
    company: "Virtuant Infotech Pvt. Ltd.",
    time: "Jan 2023 – Dec 2023",
    logo: VirtuantLogo,
    text: "Reusable UI components and interactive features in a live production environment, alongside designers, backend developers and QA.",
    metric: ["1 yr", "live production"],
  },
];

// Vite turns every logo in this folder into a URL, keyed by file path.
const logos = import.meta.glob<string>("./assets/brands/*", { eager: true, import: "default" });
const logo = (file: string) => logos[`./assets/brands/${file}`];

export const brands = [
  { name: "Amiee Studio", logo: logo("amiee-studio.svg"), url: "https://amieestudio.com", detail: "Everyday 9kt and 14kt real gold jewellery." },
  { name: "Brahmras Natural", logo: logo("brahmras.webp"), url: "https://www.brahmrasnatural.com/", detail: "Organic, natural food products for a healthy lifestyle." },
  { name: "Gandhi Sugandh Bhandar", logo: logo("gandhi-sugandh-bhandar.webp"), url: "https://gandhisugandh.com", detail: "Family perfumers since 1957: attars, perfumes and incense." },
  { name: "7ate9", logo: logo("7ate9.webp"), url: "https://7ate9.in", detail: "Men's linen shirts, trousers and chinos from Mumbai." },
  { name: "Orchin", logo: logo("orchin.webp"), url: "https://orchin.in", detail: "Hand-embroidered cotton t-shirts stitched by artisans." },
  { name: "Rhushi Ayurveda", logo: logo("rhushi-ayurveda.webp"), url: "https://rhushiayurveda.com", detail: "Ayurvedic medicines and personal care since 1999." },
  { name: "Mukhras", logo: logo("mukhras.webp"), url: "https://mukhras.com", detail: "Paan-inspired mukhwas in gift tins and combos." },
  { name: "Happy Hanuman", logo: logo("happy-hanuman.webp"), url: "https://happyhanuman.com", detail: "Illustrated Hanuman Chalisa books for children." },
  { name: "Southwards IELTS", logo: logo("southward-ielts.svg"), url: "https://southwardsielts.com", detail: "IELTS coaching with mock tests and feedback." },
  { name: "Uday Aluminium", logo: logo("uday-wire.webp"), url: "https://udayaluminium.com", detail: "Aluminium and alloy wires, rods and mesh." },
];
