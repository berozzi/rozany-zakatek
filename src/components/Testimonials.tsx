const testimonials = [
  {
    quote:
      'Zamawiałam bukiet ślubny — po jednej rozmowie telefonicznej wiedzieli dokładnie, o jaki klimat mi chodzi. Kwiaty wytrzymały cały weekend wesela.',
    name: 'Monika P.',
    location: 'Mokotów, Warszawa',
    avatar: 'A',
  },
  {
    quote:
      'Zamówienie przez Instagram w 10 minut — flower box dostarczony jeszcze tego samego dnia na urodziny mamy. Wygląda pięknie do dziś.',
    name: 'Michał R.',
    location: 'Wilanów, Warszawa',
    avatar: 'M',
  },
];

export default function Testimonials() {
  return (
    <section id="opinie" className="relative bg-pearl-bush py-16 md:py-[100px] overflow-hidden">
      {/* SVG floral pattern — subtelne tło sekcji */}
      <div className="absolute inset-0 bg-floral-pattern opacity-[0.15] pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-[1180px] px-5 md:px-8 flex flex-col items-center gap-10 md:gap-14">
        {/* Section head */}
        <div className="flex flex-col items-center gap-3 text-center">
          <span className="font-body font-semibold text-[11px] md:text-[12px] tracking-[2.16px] uppercase text-tawny-port">
            Opinie
          </span>
          <h2 className="font-heading font-medium text-[30px] md:text-[40px] leading-[34px] md:leading-[43px] text-heavy-metal">
            Co mówią nasi klienci
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 w-full">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="relative bg-white border border-cocoa-brown/14 rounded-[16px] md:rounded-[20px] p-8 md:p-[60px_32px_34px] flex flex-col gap-5 md:gap-[22px] overflow-hidden"
            >
              {/* Big quote mark */}
              <span className="absolute left-5 md:left-6 top-2 md:top-3 font-heading text-[40px] md:text-[56px] leading-[40px] md:leading-[56px] text-pearl-bush select-none">
                "
              </span>

              <p className="font-body text-[14px] md:text-[16px] leading-[24px] md:leading-[26px] text-merlin relative z-10">
                {t.quote}
              </p>

              <div className="flex items-center gap-3">
                {t.avatar}
                <div className="flex flex-col">
                  <span className="font-body font-semibold text-[13px] md:text-[14.5px] leading-[22px] md:leading-[23px] text-cocoa-brown">
                    {t.name}
                  </span>
                  <span className="font-body text-[11.5px] md:text-[12.5px] leading-[18px] md:leading-[20px] text-sandstone">
                    {t.location}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
