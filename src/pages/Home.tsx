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
import "../scenes.css";

// [name, icon, brand colour]. Black brand marks (Next.js, Vercel) use white so they show on zinc-900.
const skills = [
  ["Shopify", SiShopify, "#95bf47"], ["Liquid", BiCodeCurly, "#7ab55c"], ["Next.js", SiNextdotjs, "#fff"], ["React", SiReact, "#61dafb"],
  ["TypeScript", SiTypescript, "#3178c6"], ["JavaScript", SiJavascript, "#f7df1e"], ["Tailwind", SiTailwindcss, "#06b6d4"], ["Figma", SiFigma, "#f24e1e"],
  ["Git", SiGit, "#f05032"], ["Vercel", SiVercel, "#fff"], ["Claude", SiClaude, "#d97757"], ["T3 Code", BsTerminal, "#fff"],
] as const;

// --n is how many screens tall a scene is. n=2 pins it for one screen; anything above 2 is scroll room for its animation.
const n = (v: number) => ({ "--n": v }) as CSSProperties;

/**
 * Each .sc is a sticky full-screen scene; the next one slides over it.
 * One scroll listener writes each scene's progress (0 → 1) to --p and marks scenes "seen"; CSS does the rest.
 */
function useScenes() {
  useEffect(() => {
    const scenes = [...document.querySelectorAll<HTMLElement>(".sc")];
    const nav = document.getElementById("nav");
    let raf = 0;

    const tick = () => {
      raf = 0;
      const vh = window.innerHeight;
      let current: HTMLElement | undefined;
      for (const s of scenes) {
        const r = s.getBoundingClientRect();
        // Progress runs over the part of the scene nothing covers: the next scene slides in over its last screen.
        // A scene with no scroll room of its own counts as finished.
        const span = r.height - vh * (s === scenes[scenes.length - 1] ? 1 : 2);
        const p = span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 1;
        s.style.setProperty("--p", p.toFixed(4));
        // Entrance animations start once a scene is half on screen.
        if (r.top < vh * 0.5) s.classList.add("seen");
        if (r.top <= 30) current = s;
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
      <section className="sc" style={n(2.4)} id="s0">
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
      <section className="sc" style={n(2)} id="s1">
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

      {/* 3 · Work: the four roles as one timeline */}
      <section className="sc" style={n(2)} id="s2">
        <div className="in">
          <h2 className="big abs" id="wt">Experience</h2>
          <p className="abs" id="wsub">{"{% for role in experience %}"}</p>
          <ol className="abs" id="roles">
            {roles.map((r, i) => (
              <li key={r.time} style={{ "--i": i } as CSSProperties}>
                <span className="when">{r.time}</span>
                <img src={r.logo} alt="" className={"darkLogo" in r ? "dk" : undefined} />
                <span className="who"><b>{r.title}</b>{r.company}</span>
                <span className="what">{r.text}</span>
                <span className="num"><b>{r.metric[0]}</b>{r.metric[1]}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 4 · Brands: one-screen grid */}
      <section className="sc" style={n(2)} id="s3">
        <div className="in">
          <h2 className="big abs" id="bt">Brands <span>I manage</span></h2>
          <p className="abs" id="bsub">{brands.length} live stores I build, run and improve: themes, products, tracking and daily updates.</p>
          <div className="abs" id="grid">
            {brands.map((b, i) => (
              <a key={b.name} className="bc" href={b.url} target="_blank" rel="noopener noreferrer" style={{ "--i": i } as CSSProperties}>
                <span className="no">{String(i + 1).padStart(2, "0")}</span>
                <span className="lg"><img src={b.logo} alt={`${b.name} logo`} loading="lazy" /></span>
                <b>{b.name}</b>
                <p>{b.detail}</p>
                <span className="go">{new URL(b.url).hostname.replace("www.", "")} ↗</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 5 · Stack */}
      <section className="sc" style={n(2)} id="s4">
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
            {skills.map(([name, Icon, c], i) => (
              <li key={name} style={{ "--i": i % 6, "--c": c } as CSSProperties}><Icon aria-hidden="true" />{name}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* 6 · About */}
      <section className="sc" style={n(2)} id="s5">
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
      <section className="sc" style={n(1.3)} id="s6">
        <div className="in">
          <h2 className="big abs">Let's <i>talk</i></h2>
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
        <h2>Send a <i>message</i></h2>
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
