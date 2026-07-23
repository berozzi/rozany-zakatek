import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  const links = [
    { label: 'Oferta', href: '#oferta', hash: true },
    { label: 'Realizacje', href: '#realizacje', hash: true },
    { label: 'O nas', href: '/o-nas', hash: false },
    { label: 'Blog', href: '/blog', hash: false },
    { label: 'Kontakt', href: '#kontakt', hash: true },
  ];

  const handleLinkClick = () => setOpen(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-dawn-pink-92 backdrop-blur-sm">
      <div className="mx-auto max-w-[1180px] flex items-center justify-between px-5 md:px-8 py-4 md:py-5">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 no-underline">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="10" r="5" stroke="#2C3C2E" strokeWidth="1.28" />
            <circle cx="6" cy="16" r="4" stroke="#2C3C2E" strokeWidth="1.28" />
            <circle cx="18" cy="16" r="4" stroke="#2C3C2E" strokeWidth="1.28" />
            <line x1="12" y1="15" x2="12" y2="24" stroke="#2C3C2E" strokeWidth="1.28" />
            <line x1="8" y1="19" x2="5" y2="24" stroke="#2C3C2E" strokeWidth="1.28" />
            <line x1="16" y1="19" x2="19" y2="24" stroke="#2C3C2E" strokeWidth="1.28" />
          </svg>
          <span className="font-heading text-[22px] md:text-[26px] font-semibold text-heavy-metal leading-[36px] md:leading-[42px]">
            Różany Zakątek
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-9">
          {links.map((l) =>
            l.hash && isHome ? (
              <a
                key={l.href}
                href={l.href}
                className="font-body text-[15px] text-cocoa-brown hover:text-tawny-port transition-colors no-underline py-1"
              >
                {l.label}
              </a>
            ) : l.hash && !isHome ? (
              <Link
                key={l.href}
                to={`/${l.href}`}
                className="font-body text-[15px] text-cocoa-brown hover:text-tawny-port transition-colors no-underline py-1"
              >
                {l.label}
              </Link>
            ) : (
              <Link
                key={l.href}
                to={l.href}
                className="font-body text-[15px] text-cocoa-brown hover:text-tawny-port transition-colors no-underline py-1"
              >
                {l.label}
              </Link>
            )
          )}
        </div>

        {/* Right side */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href="tel:+48225551234"
            className="flex items-center gap-2 border border-cocoa-brown/14 rounded-full px-4 py-2.5 text-heavy-metal font-medium text-sm no-underline hover:bg-pearl-bush transition-colors"
          >
            📞 22 555 12 34
          </a>
          <a
            href="tel:+48225551234"
            className="bg-tawny-port text-dawn-pink font-medium text-[14.5px] px-7 py-3 rounded-full shadow-[0_6px_16px_rgba(107,39,55,0.28)] hover:bg-[#5a1f2e] transition-colors no-underline"
          >
            Zadzwoń
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          <span className={`block w-6 h-0.5 bg-heavy-metal transition-transform ${open ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block w-6 h-0.5 bg-heavy-metal transition-opacity ${open ? 'opacity-0' : ''}`} />
          <span className={`block w-6 h-0.5 bg-heavy-metal transition-transform ${open ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-dawn-pink border-t border-cocoa-brown/14 px-5 md:px-8 pb-6">
          {links.map((l) =>
            l.hash && isHome ? (
              <a
                key={l.href}
                href={l.href}
                onClick={handleLinkClick}
                className="block py-3 font-body text-[15px] text-cocoa-brown no-underline"
              >
                {l.label}
              </a>
            ) : l.hash && !isHome ? (
              <Link
                key={l.href}
                to={`/${l.href}`}
                onClick={handleLinkClick}
                className="block py-3 font-body text-[15px] text-cocoa-brown no-underline"
              >
                {l.label}
              </Link>
            ) : (
              <Link
                key={l.href}
                to={l.href}
                onClick={handleLinkClick}
                className="block py-3 font-body text-[15px] text-cocoa-brown no-underline"
              >
                {l.label}
              </Link>
            )
          )}
          <div className="flex flex-col gap-3 mt-4">
            <a
              href="tel:+48225551234"
              className="text-center border border-cocoa-brown/14 rounded-full px-4 py-2.5 text-heavy-metal font-medium text-sm no-underline"
            >
              📞 22 555 12 34
            </a>
            <a
              href="tel:+48225551234"
              className="text-center bg-tawny-port text-dawn-pink font-medium text-[14.5px] px-7 py-3 rounded-full no-underline"
            >
              Zadzwoń
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
