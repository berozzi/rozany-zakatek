const offers = [
  {
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="10" r="5" stroke="#6B2737" strokeWidth="1.08" />
        <circle cx="7" cy="15" r="4" stroke="#6B2737" strokeWidth="1.08" />
        <circle cx="17" cy="15" r="4" stroke="#6B2737" strokeWidth="1.08" />
        <line x1="12" y1="15" x2="12" y2="24" stroke="#6B2737" strokeWidth="1.08" />
      </svg>
    ),
    title: 'Bukiety okolicznościowe',
    desc: 'Na urodziny, imieniny, rocznice — dobierane pod charakter osoby, dla której są przeznaczone.',
  },
  {
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
        <path d="M12 3L14 9H20L15 13L17 20L12 16L7 20L9 13L4 9H10L12 3Z" stroke="#6B2737" strokeWidth="1.08" />
      </svg>
    ),
    title: 'Kwiaty ślubne',
    desc: 'Bukiety ślubne, dekoracje sali i samochodu — spotkanie i wycena zawsze indywidualnie.',
  },
  {
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="6" width="18" height="14" rx="2" stroke="#6B2737" strokeWidth="1.08" />
        <line x1="3" y1="10" x2="21" y2="10" stroke="#6B2737" strokeWidth="1.08" />
      </svg>
    ),
    title: 'Dekoracje eventowe',
    desc: 'Oprawa kwiatowa firmowych wydarzeń, urodzin i przyjęć rodzinnych na terenie Mokotowa.',
  },
  {
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
          <rect x="5" y="8" width="14" height="12" rx="2" stroke="#6B2737" strokeWidth="1.08" />
          <line x1="5" y1="12" x2="19" y2="12" stroke="#6B2737" strokeWidth="1.08" />
        </svg>
    ),
    title: 'Flower boxy',
    desc: 'Kompozycje w pudełkach — trwała alternatywa dla klasycznego bukietu, idealna w prezencie.',
  },
];

export default function OfferSection() {
  return (
    <section id="oferta" className="relative py-16 md:py-[100px] overflow-hidden">
      {/* SVG floral corners — dekoracyjne narożniki */}
      <div className="absolute top-0 left-0 w-[150px] h-[150px] md:w-[200px] md:h-[200px] bg-floral-corner-tl opacity-[0.18] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[150px] h-[150px] md:w-[200px] md:h-[200px] bg-floral-corner-br opacity-[0.18] pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-[1180px] px-5 md:px-8 flex flex-col items-center gap-10 md:gap-14">
        {/* Section head */}
        <div className="flex flex-col items-center gap-3 text-center">
          <span className="font-body font-semibold text-[11px] md:text-[12px] tracking-[2.16px] uppercase text-tawny-port">
            Oferta
          </span>
          <h2 className="font-heading font-medium text-[30px] md:text-[40px] leading-[34px] md:leading-[43px] text-heavy-metal">
            Czym się zajmujemy
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 w-full">
          {offers.map((o, i) => (
            <div
              key={i}
              className="bg-white border border-cocoa-brown/14 rounded-[16px] md:rounded-[20px] flex flex-col items-center text-center p-6 md:p-[34px_26px] gap-2"
            >
              <div className="w-[44px] h-[44px] md:w-[52px] md:h-[52px] bg-pearl-bush rounded-[12px] md:rounded-[14px] flex items-center justify-center">
                {o.icon}
              </div>
              <h3 className="font-heading font-semibold text-[19px] md:text-[22px] leading-[22px] md:leading-[24px] text-heavy-metal mt-2">
                {o.title}
              </h3>
              <p className="font-body text-[13.5px] md:text-[14.5px] leading-[22px] md:leading-[23px] text-soya-bean">
                {o.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
