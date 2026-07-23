const venues = ['Sala Bankietowa Mokotowska', 'Restauracja Zielona', 'Dom Weselny Ursynów', 'Klub Wilanowska'];

export default function CtaBanner() {
  return (
    <section className="border-y border-cocoa-brown/14 py-10 md:py-[70px] px-0">
      <div className="mx-auto max-w-[1180px] px-5 md:px-8 flex flex-col md:flex-row flex-wrap justify-between items-center gap-4 md:gap-4">
        <span className="font-body text-[11px] md:text-[13px] leading-[20px] md:leading-[21px] tracking-[1.04px] uppercase text-sandstone whitespace-nowrap">
          Dekorowaliśmy wydarzenia w
        </span>
        <div className="flex flex-wrap items-center gap-5 md:gap-9">
          {venues.map((v, i) => (
            <span
              key={i}
              className="font-heading font-medium text-[16px] md:text-[19px] leading-[26px] md:leading-[30px] text-heavy-metal whitespace-nowrap"
            >
              {v}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
