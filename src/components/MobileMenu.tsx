import { useEffect } from 'react';
import { FiArrowUpRight, FiDownload, FiX } from 'react-icons/fi';
import { handleSmoothSroll } from '../utils/util';
import SocialIcons from './other/SocialIcons';

const links = [
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'about', label: 'About Me' },
  { id: 'brands', label: 'Brands' },
  { id: 'contact', label: 'Contact' },
];
const numerals = ['१', '२', '३', '४', '५'];

// Right-side drawer (cart-drawer style). Always mounted so it can slide out as well as in.
const MobileMenu = ({ isMobileMenuOpen: open, setIsMobileMenuOpen }: MobileMenu) => {
  const close = () => setIsMobileMenuOpen(false);

  // Lock page scroll and allow Escape while open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setIsMobileMenuOpen(false);
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, setIsMobileMenuOpen]);

  return (
    <div className={`lg:hidden fixed inset-0 z-[100] ${open ? 'visible' : 'invisible'} transition-[visibility] duration-300`}>
      {/* backdrop */}
      <div
        onClick={close}
        className={`absolute inset-0 bg-black/40 transition-opacity duration-300 ${open ? 'opacity-100' : 'opacity-0'}`}
        aria-hidden="true"
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className={`absolute right-0 top-0 h-full w-[85%] max-w-sm bg-white border-l border-black flex flex-col px-5 py-3 transition-transform duration-300 ease-out ${open ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex items-center justify-between">
          <span className="text-lg font-bold">Menu</span>
          <button
            type="button"
            aria-label="Close menu"
            onClick={close}
            className="flex h-11 w-11 items-center justify-center rounded border border-black">
            <FiX size="1.25rem" />
          </button>
        </div>

        <nav className="mt-8 flex flex-col flex-1">
          {links.map((link, i) => (
            <button
              key={link.id}
              type="button"
              tabIndex={open ? 0 : -1}
              onClick={() => handleSmoothSroll(link.id, open, setIsMobileMenuOpen)}
              style={{ transitionDelay: open ? `${120 + i * 50}ms` : '0ms' }}
              className={`flex items-center gap-4 border-b border-zinc-200 py-4 text-left transition-all duration-300 ${open ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-6'}`}>
              <span className="w-6 text-base text-zinc-400">{numerals[i]}</span>
              <span className="flex-1 text-xl font-semibold">{link.label}</span>
              <FiArrowUpRight size="1.25rem" aria-hidden="true" />
            </button>
          ))}
        </nav>

        <div className="flex flex-col gap-5 pb-4">
          <a
            href="./Ruchit_Resume.pdf"
            download="Ruchit Patel Resume"
            tabIndex={open ? 0 : -1}
            className="flex items-center justify-center gap-2 rounded bg-black py-4 font-semibold text-white">
            Download resume <FiDownload />
          </a>
          <div className="flex gap-4 justify-center">
            <SocialIcons />
          </div>
        </div>
      </div>
    </div>
  );
};

export default MobileMenu;
