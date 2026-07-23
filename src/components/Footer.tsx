import { Link } from 'react-router-dom';

const footerLinks = {
  nawigacja: [
    { label: 'Oferta', href: '/#oferta' },
    { label: 'Realizacje', href: '/#realizacje' },
    { label: 'O nas', href: '/o-nas' },
    { label: 'Blog', href: '/blog' },
  ],
  kontakt: [
    { label: '22 555 12 34', href: 'tel:+48225551234' },
    { label: 'ul. Puławska, Mokotów', href: '#' },
    { label: 'Warszawa', href: '#' },
  ],
  godziny: [
    'Pon–Pt: 9:00–18:00',
    'Sobota: 9:00–15:00',
    'Niedziela: zamknięte',
  ],
};

export default function Footer() {
  return (
    <footer className="px-5 md:px-8 pt-12 md:pt-[60px] pb-6">
      <div className="mx-auto max-w-[1180px]">
        {/* Floral separator */}
        <div className="relative mb-10">
          <div className="border-t border-cocoa-brown/14 opacity-50" />
          <div className="absolute left-1/2 -translate-x-1/2 -top-3 bg-dawn-pink px-4">
            <svg width="24" height="12" viewBox="0 0 24 12" fill="none" className="opacity-40">
              <circle cx="6" cy="6" r="3" fill="#D8A8B4" />
              <circle cx="12" cy="4" r="2.5" fill="#D8A8B4" />
              <circle cx="18" cy="6" r="3" fill="#D8A8B4" />
              <circle cx="12" cy="8" r="2" fill="#D8A8B4" />
              <line x1="0" y1="6" x2="24" y2="6" stroke="#3F5443" strokeWidth="0.5" opacity="0.3" />
            </svg>
          </div>
        </div>

        {/* Top */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">
          {/* Brand */}
          <div className="flex flex-col gap-3.5">
            <Link to="/" className="flex items-center gap-2 no-underline">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="10" r="5" stroke="#2C3C2E" strokeWidth="1.28" />
                <circle cx="6" cy="16" r="4" stroke="#2C3C2E" strokeWidth="1.28" />
                <circle cx="18" cy="16" r="4" stroke="#2C3C2E" strokeWidth="1.28" />
                <line x1="12" y1="15" x2="12" y2="24" stroke="#2C3C2E" strokeWidth="1.28" />
                <line x1="8" y1="19" x2="5" y2="24" stroke="#2C3C2E" strokeWidth="1.28" />
                <line x1="16" y1="19" x2="19" y2="24" stroke="#2C3C2E" strokeWidth="1.28" />
              </svg>
              <span className="font-heading font-semibold text-[22px] leading-[35px] text-heavy-metal">
                Różany Zakątek
              </span>
            </Link>
            <p className="font-body text-[14px] leading-[22px] text-soya-bean max-w-[260px]">
              Lokalna kwiaciarnia na Mokotowie. Bukiety, kwiaty ślubne i dekoracje eventowe —
              zamówienia telefonicznie, przez formularz lub Instagram.
            </p>
            <div className="flex gap-3 mt-1">
              <a
                href="https://instagram.com/rozanyzakatek"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-cocoa-brown/14 bg-dawn-pink flex items-center justify-center hover:bg-pearl-bush transition-colors no-underline"
                aria-label="Instagram"
              >
                <img src="/images/instagram.png" alt="" className="w-4 h-4" />
              </a>
              <a
                href="tel:+48225551234"
                className="w-9 h-9 rounded-full border border-cocoa-brown/14 bg-dawn-pink flex items-center justify-center hover:bg-pearl-bush transition-colors no-underline"
                aria-label="Telefon"
              >
                <span className="text-[14px]">📞</span>
              </a>
            </div>
          </div>

          {/* Nawigacja */}
          <div className="flex flex-col gap-2.5">
            <h4 className="font-body font-semibold text-[14px] leading-[22px] text-heavy-metal">
              Nawigacja
            </h4>
            {footerLinks.nawigacja.map((l, i) => (
              l.href.startsWith('/') && !l.href.startsWith('/#') ? (
                <Link
                  key={i}
                  to={l.href}
                  className="font-body text-[14px] leading-[22px] text-soya-bean no-underline hover:text-tawny-port transition-colors pt-1"
                >
                  {l.label}
                </Link>
              ) : (
                <a
                  key={i}
                  href={l.href}
                  className="font-body text-[14px] leading-[22px] text-soya-bean no-underline hover:text-tawny-port transition-colors pt-1"
                >
                  {l.label}
                </a>
              )
            ))}
          </div>

          {/* Kontakt */}
          <div className="flex flex-col gap-2.5">
            <h4 className="font-body font-semibold text-[14px] leading-[22px] text-heavy-metal">
              Kontakt
            </h4>
            {footerLinks.kontakt.map((l, i) => (
              <a
                key={i}
                href={l.href}
                className="font-body text-[14px] leading-[22px] text-soya-bean no-underline hover:text-tawny-port transition-colors pt-1"
              >
                {l.label}
              </a>
            ))}
          </div>

          {/* Godziny */}
          <div className="flex flex-col gap-2.5">
            <h4 className="font-body font-semibold text-[14px] leading-[22px] text-heavy-metal">
              Godziny otwarcia
            </h4>
            {footerLinks.godziny.map((l, i) => (
              <p
                key={i}
                className="font-body text-[14px] leading-[22px] text-soya-bean pt-1 first:pt-1"
              >
                {l}
              </p>
            ))}
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-cocoa-brown/14 pt-4 flex flex-col md:flex-row justify-between items-center gap-2">
          <span className="font-body text-[13.5px] leading-[22px] text-sandstone">
            © 2026 Różany Zakątek. Wszystkie prawa zastrzeżone.
          </span>
          <Link
            to="/polityka-prywatnosci"
            className="font-body text-[13.5px] leading-[22px] text-sandstone no-underline hover:text-heavy-metal transition-colors"
          >
            Polityka prywatności
          </Link>
          <span className="font-body text-[13px] leading-[21px] text-sandstone">
            Mokotów, Warszawa
          </span>
        </div>
      </div>
    </footer>
  );
}
