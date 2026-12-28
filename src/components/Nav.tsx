import { useEffect, useState } from "react";
import { email, resume, socials } from "../data";

const links = [
  ["Home", "s0"],
  ["Results", "s1"],
  ["Work", "s2"],
  ["Brands", "s3"],
  ["Stack", "s4"],
  ["About", "s5"],
  ["Contact", "s6"],
];

// Fixed name + MENU bar; the menu wipes down over the whole screen.
const Nav = () => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header id="nav" className={open ? "o" : ""}>
        <a href="#s0" onClick={() => setOpen(false)}>Ruchit Patel</a>
        <button type="button" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </button>
      </header>
      <nav id="menu" className={open ? "on" : ""} aria-label="Sections">
        {links.map(([label, id]) => (
          <a key={id} className="m" href={`#${id}`} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
        <div className="foot">
          <a href={resume} download="Ruchit Patel Resume">Resume ↓</a>
          <a href={`mailto:${email}`}>{email}</a>
          {socials.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">{s.label} ↗</a>
          ))}
        </div>
      </nav>
    </>
  );
};

export default Nav;
