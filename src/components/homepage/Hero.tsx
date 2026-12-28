import { FiArrowDown, FiDownload } from 'react-icons/fi';
import { handleSmoothSroll } from '../../utils/util';
import SocialIcons from '../other/SocialIcons';

// Real numbers from the resume — keep in sync with public/Ruchit_Resume.pdf.
const stats = [
  { value: '+26%', label: 'Store conversion' },
  { value: '40%', label: 'Faster storefronts' },
  { value: '10', label: 'Brands managed' },
];

const Hero = () => {
  return (
    <div className="w-screen flex justify-center lg:px-20 px-4 lg:py-14 pt-8 pb-12 lg:mt-32 mt-20">
      <div
        data-aos="fade-up"
        data-aos-delay="150"
        className="max-w-3xl w-full flex items-center flex-col text-center">
        <span className="rounded-full border border-black px-4 py-1.5 text-xs lg:text-sm font-semibold uppercase tracking-widest">
          Shopify Developer · Anand, Gujarat
        </span>

        <h1 className="mt-6 lg:text-6xl lg:leading-[4.25rem] text-[2.5rem] leading-[2.9rem]">
          Hello, I'm <span className="font-extrabold block sm:inline">Ruchit Patel</span>
        </h1>
        <p className="mt-3 font-extrabold lg:text-3xl text-xl">AI-First Ecommerce Engineer</p>
        <p className="mt-4 text-zinc-500 max-w-xl lg:text-lg">
          I build fast, conversion-focused Shopify storefronts, web apps and
          automations, using Claude Code every day to ship faster.
        </p>

        <div className="mt-8 grid grid-cols-3 w-full max-w-xl border border-black rounded divide-x divide-black">
          {stats.map((s) => (
            <div key={s.label} className="py-4 px-2">
              <div className="text-2xl lg:text-3xl font-extrabold">{s.value}</div>
              <div className="mt-1 text-xs lg:text-sm text-zinc-500">{s.label}</div>
            </div>
          ))}
        </div>

        {/* two equal buttons side by side, also on phones */}
        <div className="mt-8 grid grid-cols-2 gap-3 w-full max-w-sm">
          <button
            type="button"
            onClick={() => handleSmoothSroll('contact', false, () => {})}
            className="group relative">
            <span className="relative z-10 flex h-12 items-center justify-center gap-2 rounded bg-black px-4 text-sm lg:text-base font-semibold text-white -translate-x-1 -translate-y-1 transition-transform duration-300 group-active:translate-x-0 group-active:translate-y-0">
              Get in touch <FiArrowDown />
            </span>
            <span className="absolute inset-0 rounded border border-black" aria-hidden="true" />
          </button>
          <a href="./Ruchit_Resume.pdf" download="Ruchit Patel Resume" className="group relative">
            <span className="relative z-10 flex h-12 items-center justify-center gap-2 rounded border border-black bg-white px-4 text-sm lg:text-base font-semibold -translate-x-1 -translate-y-1 transition-transform duration-300 group-active:translate-x-0 group-active:translate-y-0">
              Resume <FiDownload />
            </span>
            <span className="absolute inset-0 rounded bg-black" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-8 flex gap-4 lg:gap-6">
          <SocialIcons />
        </div>
      </div>
    </div>
  );
};

export default Hero;
