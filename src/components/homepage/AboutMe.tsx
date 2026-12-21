import AboutMeImg from '../../assets/homepage/aboutme.svg';

const AboutMe = () => {
  return (
    <div
      id="about"
      className="w-screen flex justify-center items-center lg:px-20 px-4 lg:py-14 py-10">
      <div data-aos="fade-up" className="max-w-7xl flex justify-center w-full lg:gap-20 flex-wrap">
        <div className="w-full max-w-[35rem]">
          <img src={AboutMeImg} alt="" className="w-full" />
        </div>
        <div className="flex flex-col lg:max-w-[45%]">
          <div className="lg:text-5xl lg:leading-[3.5rem] text-[1.75rem] leading-[2rem] flex gap-4 w-full py-5">
            About <span className="font-extrabold">Me</span>
          </div>
          <p className="text-zinc-500 mt-5">
            Hi, I'm Ruchit Patel, an AI-first ecommerce engineer. I use Claude,
            Claude Code and MCP connectors every day to ship Shopify
            storefronts, web apps, automations and content faster, and I pair
            frontend work (React, Next.js, Liquid) with tracking, CRM and
            workflow automation.
          </p>
          <p className="text-zinc-500 mt-4">
            So far that has meant a 26% lift in store conversion, 40% faster
            storefronts and up to 90% shorter delivery times. Today I look
            after 10 live brands, from products and inventory to themes and
            pixel tracking.
          </p>
          <p className="text-zinc-500 mt-4">
            Along with development, I also bring a background in graphics
            design, which helps me create polished layouts and brand-friendly
            visuals. I enjoy working across design, development, and Shopify
            tasks to deliver clean and effective results.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AboutMe;
