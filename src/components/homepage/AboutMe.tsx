import AboutMeImg from '../../assets/homepage/aboutme.svg';

const AboutMe = () => {
  return (
    <div
      id="about"
      className="w-screen flex justify-center items-center lg:px-20 px-4 lg:py-14 py-10">
      <div className="max-w-7xl flex justify-center w-full lg:gap-20 flex-wrap">
        <div className="w-full max-w-[35rem]">
          <img src={AboutMeImg} alt="" className="w-full" />
        </div>
        <div className="flex flex-col lg:max-w-[45%]">
          <div className="lg:text-5xl lg:leading-[3.5rem] text-[1.75rem] leading-[2rem] flex gap-4 w-full py-5">
            About <span className="font-extrabold">Me</span>
          </div>
          <p className="text-zinc-500 mt-5">
            Hi, I'm Ruchit Patel, a Development Executive with experience in
            Shopify and modern web development. I focus on building smooth,
            business-ready digital experiences that help brands grow and
            convert better.
          </p>
          <p className="text-zinc-500 mt-4">
            My journey started with building websites to showcase my work, and
            that quickly led me into roles where I could support development,
            manage execution, and work closely with Shopify stores and online
            business operations.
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
