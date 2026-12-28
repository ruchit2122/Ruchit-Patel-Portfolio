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
    text: "Lifted store conversion by 26% with custom Liquid themes, dynamic product sections and responsive layouts. Cut manual order tracking by 20% with Shopify webhook automations in Pabbly, and use Claude Code with MCP connectors to ship faster.",
  },
  {
    title: "Lead Front End Developer",
    company: "Jinarth Infotech",
    time: "Jan 2025 – Apr 2026",
    logo: JinarthLogo,
    text: "Led frontend delivery for 5+ projects across engineering, SaaS, pharma-tech and import-export. Cut development turnaround by 90% with reusable components and coding standards.",
  },
  {
    title: "Jr. Front End Developer",
    company: "Virtuant Infotech Pvt. Ltd.",
    time: "Jan 2024 – Dec 2024",
    logo: VirtuantLogo,
    text: "Built responsive websites, dashboards and interfaces for visa consultancy, marathon and SaaS platforms, improved storefront page performance by 40% and trained interns.",
  },
  {
    title: "Web Developer Intern",
    company: "Virtuant Infotech Pvt. Ltd.",
    time: "Jan 2023 – Dec 2023",
    logo: VirtuantLogo,
    text: "Built and enhanced reusable UI components and interactive features in a live production environment, working with designers, backend developers and QA.",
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
