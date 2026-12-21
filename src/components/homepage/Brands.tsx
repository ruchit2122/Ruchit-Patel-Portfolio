// Vite turns every logo in this folder into a URL, keyed by file path.
const logos = import.meta.glob<string>("../../assets/brands/*", {
  eager: true,
  import: "default",
});
const logo = (file: string) => logos[`../../assets/brands/${file}`];

const brands = [
  { name: "Amiee Studio", file: "amiee-studio.svg", url: "https://amieestudio.com", detail: "Everyday 9kt and 14kt real gold jewellery." },
  { name: "Brahmras Natural", file: "brahmras.webp", url: "https://www.brahmrasnatural.com/", detail: "Organic, natural food products for a healthy lifestyle." },
  { name: "Gandhi Sugandh Bhandar", file: "gandhi-sugandh-bhandar.webp", url: "https://gandhisugandh.com", detail: "Family perfumers since 1957: attars, perfumes and incense." },
  { name: "7ate9", file: "7ate9.webp", url: "https://7ate9.in", detail: "Men's linen shirts, trousers and chinos from Mumbai." },
  { name: "Orchin", file: "orchin.webp", url: "https://orchin.in", detail: "Hand-embroidered cotton t-shirts stitched by artisans." },
  { name: "Rhushi Ayurveda", file: "rhushi-ayurveda.webp", url: "https://rhushiayurveda.com", detail: "Ayurvedic medicines and personal care since 1999." },
  { name: "Mukhras", file: "mukhras.webp", url: "https://mukhras.com", detail: "Paan-inspired mukhwas in gift tins and combos." },
  { name: "Happy Hanuman", file: "happy-hanuman.webp", url: "https://happyhanuman.com", detail: "Illustrated Hanuman Chalisa books for children." },
  { name: "Southwards IELTS", file: "southward-ielts.svg", url: "https://southwardsielts.com", detail: "IELTS coaching with mock tests and feedback." },
  { name: "Uday Aluminium", file: "uday-wire.webp", url: "https://udayaluminium.com", detail: "Aluminium and alloy wires, rods and mesh." },
];

const Brands = () => {
  return (
    <div id="brands" className="w-screen flex flex-col items-center lg:px-20 px-4 lg:py-14 py-10">
      <div data-aos="fade-up" className="lg:text-5xl lg:leading-[3.5rem] text-[1.75rem] leading-[2rem] flex gap-4 w-full justify-center py-5">
        Brands I <span className="font-extrabold">Manage</span>
      </div>
      <p className="text-zinc-500 text-center max-w-2xl">
        {brands.length} live stores and sites I build, run and improve: themes,
        products, tracking and day-to-day updates.
      </p>
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 lg:gap-5 w-full max-w-7xl mt-10">
        {brands.map((b, i) => {
          const body = (
            <>
              <div className="h-12 lg:h-20 flex items-center">
                <img src={logo(b.file)} alt={`${b.name} logo`} loading="lazy" className="max-h-full max-w-full lg:max-w-[10rem] object-contain" />
              </div>
              <div className="font-bold text-sm lg:text-lg leading-tight">{b.name}</div>
              <div className="text-zinc-500 text-xs lg:text-base">{b.detail}</div>
            </>
          );
          const card = "rounded border border-black p-3 lg:p-6 flex flex-col gap-2 lg:gap-3 h-full";
          return (
            <div key={b.name} data-aos="fade-up" data-aos-delay={(i % 3) * 80}>
            {b.url ? (
            <a href={b.url} target="_blank" rel="noopener noreferrer" className={`${card} hover:-translate-y-1 hover:shadow-[4px_4px_0_#000] transition-all duration-300`}>
              {body}
            </a>
          ) : (
            <div className={card}>{body}</div>
          )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Brands;
