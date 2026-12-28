import { CSSProperties, useEffect } from "react";
import { useForm, ValidationError } from "@formspree/react";
import { BiCodeCurly } from "react-icons/bi";
import { BsTerminal } from "react-icons/bs";
import {
  SiClaude, SiFigma, SiGit, SiJavascript, SiNextdotjs, SiReact,
  SiShopify, SiTailwindcss, SiTypescript, SiVercel,
} from "react-icons/si";
import Nav from "../components/Nav";
import { brands, email, phone, resume, roles, socials, stats } from "../data";
import bag from "../assets/scenes/hero-bag.webp";
import cart from "../assets/scenes/contact-cart.webp";
import "../scenes.css";

const skills = [
  ["Shopify", SiShopify], ["Liquid", BiCodeCurly], ["Next.js", SiNextdotjs], ["React", SiReact],
  ["TypeScript", SiTypescript], ["JavaScript", SiJavascript], ["Tailwind", SiTailwindcss], ["Figma", SiFigma],
  ["Git", SiGit], ["Vercel", SiVercel], ["Claude", SiClaude], ["T3 Code", BsTerminal],
] as const;

// --n is how many screens tall a scene is. Past the first two screens (its own, and the one the next scene slides over) is scroll room for its animation.
const n = (v: number) => ({ "--n": v }) as CSSProperties;

/**
 * Each .sc is a sticky full-screen scene; the next one slides over it.
 * One scroll listener writes each scene's progress (0 → 1) to --p, and CSS does the rest.
 */
function useScenes() {
  useEffect(() => {
    const scenes = [...document.querySelectorAll<HTMLElement>(".sc")];
    const nav = document.getElementById("nav");
    const track = document.getElementById("trk");
    let raf = 0;

    const tick = () => {
      raf = 0;
      const vh = window.innerHeight;
      let current: HTMLElement | undefined;
      for (const s of scenes) {
        const r = s.getBoundingClientRect();
        // Progress runs over the part of the scene nothing covers: the next scene slides in over its last screen.
        const span = r.height - vh * (s === scenes[scenes.length - 1] ? 1 : 2);
        const p = span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 0;
        s.style.setProperty("--p", p.toFixed(4));
        if (r.top <= 30) current = s;

        // Work scene: show one role per slice of the scroll.
        const steps = s.querySelectorAll<HTMLElement>("[data-step]");
        const count = s.querySelectorAll(".steps > [data-step]").length;
        if (count) {
          const active = Math.min(count - 1, Math.floor(p * count));
          steps.forEach((el) => el.classList.toggle("on", Number(el.dataset.step) === active));
          const fol = s.querySelector("#fol b");
          if (fol) fol.textContent = String(active + 1).padStart(2, "0");
        }
        // Brands scene: vertical scroll drives the horizontal track.
        if (track && s.contains(track)) {
          track.style.transform = `translate3d(${-p * Math.max(0, track.scrollWidth - window.innerWidth)}px,0,0)`;
        }
      }
      nav?.classList.toggle("k", current?.dataset.ink === "dark");
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(tick); };

    tick();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);
}

const Home = () => {
  useScenes();

  return (
    <div className="site">
      <Nav />

      {/* 1 · Hero */}
      <section className="sc" style={n(3)} id="s0" data-ink="dark">
        <div className="in">
          <h1 className="big abs" id="nm"><span>Ruchit</span> <span>Patel</span></h1>
          <div className="abs" id="bag">
            <img src={bag} alt="A black shopping bag embossed with Ruchit Patel, Shopify Developer" fetchPriority="high" />
          </div>
          <div className="ft">
            <p className="lead abs l fade">
              I build fast, conversion-focused Shopify storefronts, web apps and automations, using Claude Code every day to ship faster.
            </p>
            <dl className="rows abs r fade">
              <div><dt>Work</dt><dd>Shopify storefronts</dd></div>
              <div><dt>Title</dt><dd>AI-First Ecommerce Engineer</dd></div>
              <div><dt>Now at</dt><dd>Logam Digital</dd></div>
              <div><dt>Based in</dt><dd>Anand, Gujarat</dd></div>
            </dl>
          </div>
        </div>
      </section>

      {/* 2 · Results */}
      <section className="sc" style={n(3.2)} id="s1">
        <div className="in">
          <h2 className="big abs">The numbers</h2>
          {stats.map((s, i) => (
            <div key={s.label} className={`tile t${i + 1}`}>
              <b>{s.value}</b>
              <strong>{s.label}</strong>
              <span>{s.note}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 3 · Work: one role per scroll slice */}
      <section className="sc" style={n(6)} id="s2">
        <div className="in">
          <h2 className="abs" id="wt" aria-label="Work">{"{% "}<i>work</i>{" %}"}</h2>
          <div className="abs steps">
            {roles.map((r, i) => (
              <div key={r.time} data-step={i}>
                <h3>{r.title}</h3>
                <p className="meta">{r.company} · {r.time}</p>
                <p>{r.text}</p>
              </div>
            ))}
          </div>
          <ol className="abs" id="log" aria-hidden="true">
            <li className="bar"><i /><i /><i /><span>experience.liquid</span></li>
            {roles.map((r, i) => (
              <li key={r.time} data-step={i}>
                <img src={r.logo} alt="" className={"darkLogo" in r ? "dk" : undefined} />
                <span><b>{r.company}</b><br />{r.time}</span>
              </li>
            ))}
          </ol>
          <p className="abs" id="fol"><b>01</b>of {String(roles.length).padStart(2, "0")} roles</p>
        </div>
      </section>

      {/* 4 · Brands: horizontal track */}
      <section className="sc" style={n(6)} id="s3">
        <div className="in">
          <div id="trk">
            <h2>Brands<span>I manage</span></h2>
            {brands.map((b, i) => (
              <a key={b.name} className="bc" href={b.url} target="_blank" rel="noopener noreferrer">
                <span className="no">{String(i + 1).padStart(2, "0")} / {brands.length}</span>
                <span className="lg"><img src={b.logo} alt={`${b.name} logo`} loading="lazy" /></span>
                <b>{b.name}</b>
                <p>{b.detail}</p>
                <span className="go"><span>{new URL(b.url).hostname.replace("www.", "")}</span><span>Visit ↗</span></span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 5 · Stack */}
      <section className="sc" style={n(3)} id="s4" data-ink="dark">
        <div className="in">
          <h2 className="abs" id="st">The stack</h2>
          <SiShopify className="abs" id="bigic" aria-hidden="true" />
          <p className="lead abs l">
            Shopify and Liquid for storefronts, React and Next.js for headless builds and web apps, and Claude Code with MCP connectors to ship it all faster.
          </p>
          <p className="abs r">
            <b>Also</b> Shopify CLI, Google Tag Manager, pixel tracking, Pabbly webhooks, REST APIs, Python.
          </p>
          <ul className="abs" id="sk">
            {skills.map(([name, Icon], i) => (
              <li key={name} style={{ "--i": i % 6 } as CSSProperties}><Icon aria-hidden="true" />{name}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* 6 · About */}
      <section className="sc" style={n(3)} id="s5" data-ink="dark">
        <div className="in">
          <h2 className="big abs">Built with <span id="red">AI</span></h2>
          <div className="abs" id="term" aria-hidden="true">
            <p className="bar"><i /><i /><i /></p>
            <p><span>$</span> claude</p>
            <p className="dim">mcp → CRM · Google Drive · Meta · Adobe</p>
            <p><span>$</span> shopify theme dev</p>
            <p className="ok">✓ 10 live brands</p>
          </div>
          <div className="ft">
            <p className="lead abs l">
              I'm an AI-first ecommerce engineer. I use Claude, Claude Code and MCP connectors every day, and pair frontend work in React, Next.js and Liquid with tracking, CRM and workflow automation.
            </p>
            <p className="lead abs r">
              A background in graphic design helps me ship polished, brand-friendly layouts. Today I look after 10 live brands, from products and inventory to themes and pixel tracking.
            </p>
          </div>
        </div>
      </section>

      {/* 7 · Contact */}
      <section className="sc" style={n(1.6)} id="s6">
        <div className="in">
          <h2 className="big abs">Let's talk</h2>
          <div className="abs" id="cart"><img src={cart} alt="" loading="lazy" /></div>
          <dl className="abs" id="ways">
            <a href={`mailto:${email}`}><dt>Email</dt><dd>{email}</dd></a>
            <a href={phone.href}><dt>Phone</dt><dd>{phone.label}</dd></a>
            <a href={socials[0].href} target="_blank" rel="noopener noreferrer"><dt>LinkedIn</dt><dd>ruchit-patel2122 ↗</dd></a>
            <a href={resume} download="Ruchit Patel Resume"><dt>Resume</dt><dd>Download the PDF ↓</dd></a>
          </dl>
        </div>
      </section>

      <MessageForm />
    </div>
  );
};

const MessageForm = () => {
  const [state, handleSubmit] = useForm("mvzbjdok");

  return (
    <section id="msg">
      <div>
        <h2>Send a message</h2>
        <p className="lead">Need a Shopify store built, fixed or made faster? Tell me about it.</p>
        <p className="soc">
          {socials.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">{s.label} ↗</a>
          ))}
        </p>
      </div>
      {state.succeeded ? (
        <p className="done" role="status">Thanks for reaching out! I'll get back to you within a day or two.</p>
      ) : (
        <form onSubmit={handleSubmit}>
          <label>Name<input type="text" name="name" autoComplete="name" required placeholder="Your name" /></label>
          <ValidationError field="name" errors={state.errors} className="err" />
          <label>Email<input type="email" name="email" autoComplete="email" required placeholder="you@example.com" /></label>
          <ValidationError field="email" errors={state.errors} className="err" />
          <label>Phone (optional)<input type="tel" name="phone" autoComplete="tel" placeholder="+91" /></label>
          <label>How can I help?<textarea name="message" rows={4} required placeholder="Tell me about your store or project" /></label>
          <ValidationError field="message" errors={state.errors} className="err" />
          {/* Formspree honeypot: submissions with this filled in are dropped as spam */}
          <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" hidden />
          <ValidationError errors={state.errors} className="err" />
          <button type="submit" disabled={state.submitting}>{state.submitting ? "Sending…" : "Send message ↗"}</button>
        </form>
      )}
    </section>
  );
};

export default Home;
