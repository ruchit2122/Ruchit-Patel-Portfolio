import { useForm, ValidationError } from "@formspree/react";
import { FiArrowUpRight, FiCheckCircle, FiMail, FiPhone } from "react-icons/fi";
import ProcrastinatingText from "../../assets/homepage/procastText.svg";
import SocialIcons from "../other/SocialIcons";

const label = "text-sm font-semibold uppercase tracking-widest";
const field =
  "mt-2 w-full rounded border border-black px-4 py-3 placeholder:text-zinc-400 outline-none focus:ring-2 focus:ring-black focus:ring-offset-2 transition-shadow";
const error = "mt-1 text-sm text-red-600";

const Contact = () => {
  const [state, handleSubmit] = useForm("mvzbjdok");

  return (
    <div id="contact" className="w-screen flex justify-center lg:px-20 px-4 lg:py-20 py-12">
      <div className="max-w-7xl w-full grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        {/* left: pitch + direct contact */}
        <div data-aos="fade-up" className="flex flex-col">
          <div className="lg:text-5xl lg:leading-[3.5rem] text-[1.75rem] leading-[2.25rem] font-extrabold">
            Get in touch before I start{" "}
            <span className="inline-block lg:h-[3.25rem] h-8 relative lg:top-3 top-2">
              <img src={ProcrastinatingText} alt="procrastinating!" className="h-full" />
            </span>
          </div>
          <p className="mt-5 text-zinc-500 max-w-md">
            Need a Shopify store built, fixed or made faster? Send a message, or reach me directly.
          </p>

          <div className="mt-10 grid gap-4 max-w-md">
            <ContactCard href="mailto:ruchitp167@gmail.com" Icon={FiMail} title="Email" value="ruchitp167@gmail.com" />
            <ContactCard href="tel:+919664522649" Icon={FiPhone} title="Phone" value="+91 96645 22649" />
          </div>

          <div className="mt-8 flex gap-4 items-center">
            <SocialIcons />
          </div>
        </div>

        {/* right: form card */}
        <div data-aos="fade-up" data-aos-delay="100" className="rounded-lg border border-black p-6 lg:p-10 shadow-[6px_6px_0_#000]">
          {state.succeeded ? (
            <div className="flex flex-col items-center text-center gap-4 py-16" role="status">
              <FiCheckCircle size="3rem" />
              <p className="text-2xl font-extrabold">Thanks for reaching out!</p>
              <p className="text-zinc-500">I'll get back to you within a day or two.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div className="text-2xl font-extrabold">Send a message</div>

              <div className="grid sm:grid-cols-2 gap-5">
                <label className="block">
                  <span className={label}>Name</span>
                  <input type="text" name="name" autoComplete="name" required placeholder="Your name" className={field} />
                  <ValidationError field="name" errors={state.errors} className={error} />
                </label>
                <label className="block">
                  <span className={label}>Email</span>
                  <input type="email" name="email" autoComplete="email" required placeholder="you@example.com" className={field} />
                  <ValidationError field="email" errors={state.errors} className={error} />
                </label>
              </div>

              <label className="block">
                <span className={label}>
                  Phone <span className="normal-case tracking-normal font-normal text-zinc-400">(optional)</span>
                </span>
                <input type="tel" name="phone" autoComplete="tel" placeholder="+91" className={field} />
              </label>

              <label className="block">
                <span className={label}>How can I help?</span>
                <textarea
                  name="message"
                  rows={4}
                  required
                  placeholder="Tell me about your store or project"
                  className={`${field} resize-none`}
                />
                <ValidationError field="message" errors={state.errors} className={error} />
              </label>

              {/* Formspree honeypot: submissions with this filled in are dropped as spam */}
              <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

              <ValidationError errors={state.errors} className={error} />

              <button
                type="submit"
                disabled={state.submitting}
                className="mt-2 flex items-center justify-center gap-2 rounded bg-black py-4 px-6 font-semibold text-white hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[4px_4px_0_#a1a1aa] transition-all duration-300 disabled:opacity-60 disabled:pointer-events-none"
              >
                {state.submitting ? "Sending…" : "Send message"}
                <FiArrowUpRight size="1.25rem" />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Contact;

const ContactCard = ({ href, Icon, title, value }: ContactCardProps) => (
  <a
    href={href}
    className="group flex items-center gap-4 rounded border border-black p-4 hover:bg-black hover:text-white transition-colors duration-300"
  >
    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-current">
      <Icon size="1.25rem" />
    </span>
    <span className="min-w-0">
      <span className="block text-xs font-semibold uppercase tracking-widest text-zinc-500 group-hover:text-zinc-300">
        {title}
      </span>
      <span className="block font-semibold truncate">{value}</span>
    </span>
  </a>
);

interface ContactCardProps {
  href: string;
  Icon: typeof FiMail;
  title: string;
  value: string;
}
