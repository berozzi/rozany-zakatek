const realizations = [
  {
    title: 'Bukiet Rustykalny',
    price: 'od 140 zł',
    meta: '🌾 Polne kwiaty i zioła · na zamówienie',
    gradient: 'from-[#D9C2C6] to-[#C9A4AC]',
    bg: 'bg-[#F3D9DE]',
    emoji: '🌾',
    image: '/images/flowerBox.png',
  },
  {
    title: 'Flower Box Pastelowy',
    price: 'od 180 zł',
    meta: '📦 Trwałość ok. 5–7 dni',
    gradient: 'from-[#D7DAC4] to-[#B9C2A0]',
    bg: 'bg-[#D7E8D0]',
    emoji: '💐',
    image: '/images/pastelFlowers.png',
  },
  {
    title: 'Kompozycja Ślubna',
    price: 'wycena indywidualna',
    meta: '💍 Bukiet + dekoracja sali',
    gradient: 'from-[#E3D3BE] to-[#C9AE87]',
    bg: 'bg-[#E3D3BE]',
    emoji: '💒',
    image: '/images/stylization.jpg',
    cover: true,
  },
];

export default function Stylizacje() {
  return (
    <section id="realizacje" className="relative bg-pearl-bush py-16 md:py-[100px] overflow-hidden">
      {/* SVG floral pattern — subtelne tło sekcji */}
      <div className="absolute inset-0 bg-floral-pattern opacity-[0.15] pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-[1180px] px-5 md:px-8 flex flex-col items-center gap-10 md:gap-14">
        {/* Section head */}
        <div className="flex flex-col items-center gap-3 text-center">
          <span className="font-body font-semibold text-[11px] md:text-[12px] tracking-[2.16px] uppercase text-tawny-port">
            Nasze realizacje
          </span>
          <h2 className="font-heading font-medium text-[30px] md:text-[40px] leading-[34px] md:leading-[43px] text-heavy-metal">
            Popularne stylizacje
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2 md:gap-4 w-full">
          {realizations.map((r, i) => (
            <div
              key={i}
              className="bg-white border border-cocoa-brown/14 rounded-[16px] md:rounded-[20px] flex flex-col overflow-hidden"
            >
              <div className={`overflow-hidden h-[220px] md:h-[260px] ${r.bg ?? ''}`}>
                <img
                  src={r.image}
                  alt={r.title}
                  className={`w-full h-full ${r.cover ? 'object-cover' : 'object-contain'} translate-y-[10px]`}
                />
              </div>
              {/* Body */}
              <div className="px-4 pt-2 pb-3 md:px-5 md:pt-2.5 md:pb-4 flex flex-col gap-0.5">
                <div className="flex justify-between items-start gap-2">
                  <h3 className="font-heading font-semibold text-[18px] md:text-[21px] leading-[22px] md:leading-[23px] text-heavy-metal">
                    {r.title}
                  </h3>
                  <span className="font-body font-semibold text-[13px] md:text-[15px] leading-[22px] md:leading-[24px] text-tawny-port whitespace-nowrap">
                    {r.price}
                  </span>
                </div>
                <p className="font-body text-[12px] md:text-[13px] leading-[20px] md:leading-[21px] text-sandstone">
                  {r.meta}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
