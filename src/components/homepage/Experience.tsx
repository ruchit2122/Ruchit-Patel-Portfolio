import VirtuantLogo from "../../assets/homepage/Virtuant.png";
import JinarthLogo from "../../assets/homepage/Jinarth.png";
import LogamLogo from "../../assets/homepage/logo.avif";

const Experience = () => {
  return (
    <div
      id="experience"
      className="w-screen flex flex-col justify-center lg:px-20 px-4 lg:py-14 py-10 bg-black rounded-lg lg:rounded-none"
    >
      <div className="lg:text-5xl lg:leading-[3.5rem] text-[1.75rem] leading-[2rem] flex gap-4  w-full justify-center text-white">
        My <span className="font-extrabold">Experience</span>
      </div>
      <div className="flex flex-col lg:px-6 py-10 items-center w-full gap-8">
        <ExperienceCard
          Logo={LogamLogo}
          Title="Executive – Software Development at Logam Digital Pvt. Ltd."
          Time="Apr 2026 - Present"
          Description="Lifted store conversion by 26% by building and customising Shopify storefronts with Liquid themes, dynamic product sections and responsive layouts. Cut manual order-tracking effort by 20% by automating Shopify webhook workflows with Pabbly. Manage products, collections, variants, SKUs, pricing, inventory and orders for client and internal stores, and use Claude Code with MCP connectors (CRM, Google Drive, Meta, Adobe) to speed up development, reporting and content."
        />

        <ExperienceCard
          Logo={JinarthLogo}
          Title="Lead Front End Developer at Jinarth Infotech"
          Time="Jan 2025 - Apr 2026"
          Description="Led frontend delivery for 5+ projects across engineering, SaaS, pharma-tech and import-export, from planning through implementation. Cut development turnaround time by 90% by streamlining frontend workflows, reusable components and coding standards."
        />

        <ExperienceCard
          Logo={VirtuantLogo}
          Title="Jr. Front End Developer at Virtuant Infotech Pvt. Ltd."
          Time="Jan 2024 - Dec 2024"
          Description="Built responsive websites, dashboards and interfaces for visa consultancy, marathon and SaaS platforms, and improved storefront page performance by 40%. Refined landing pages and user-facing features from requirements and feedback, and trained interns in frontend development."
        />

        <ExperienceCard
          Logo={VirtuantLogo}
          Title="Web Developer Intern at Virtuant Infotech Pvt. Ltd."
          Time="Jan 2023 - Dec 2023"
          Description="Built and enhanced reusable UI components and interactive features in a live production environment, working with designers, backend developers and QA."
        />
      </div>
    </div>
  );
};

export default Experience;

const ExperienceCard = ({
  Logo,
  Title,
  Time,
  Description,
}: ExperienceCardProps) => {
  return (
    <div data-aos="fade-up" className="rounded-lg border border-zinc-500 w-full flex flex-col gap-7 px-6 py-7 max-w-6xl text-white">
      <div className="flex justify-between gap-8 items-center flex-wrap">
        <div className="flex gap-4 lg:gap-7 items-center">
          <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-full shrink-0 overflow-hidden bg-transperent flex items-center justify-center p-1">
            <img src={Logo} alt="" className="w-full h-full object-contain" />
          </div>
          <div className="font-semibold lg:text-2xl text-lg">{Title}</div>
        </div>
        <div className="font-semibold text-zinc-300">{Time}</div>
      </div>
      <div className="text-zinc-300">{Description}</div>
    </div>
  );
};

interface ExperienceCardProps {
  Logo: string;
  Title: string;
  Time: string;
  Description: string;
}
