const steps = [
  {
    num: '1',
    title: 'Zadzwoń, napisz lub wyślij DM',
    desc: 'Telefonicznie, przez formularz na stronie lub wiadomość na Instagramie — wybierz, co Ci wygodniej.',
  },
  {
    num: '2',
    title: 'Ustalamy szczegóły bukietu',
    desc: 'Rozmawiamy o okazji, budżecie i preferowanych kwiatach — dobieramy kompozycję razem z Tobą.',
  },
  {
    num: '3',
    title: 'Odbiór lub dostawa',
    desc: 'Odbierasz osobiście w kwiaciarni na Mokotowie albo zamawiasz dostawę na terenie Warszawy.',
  },
];

export default function JakToDziala() {
  return (
    <section className="relative py-16 md:py-[100px] overflow-hidden">
      {/* SVG floral pattern — subtelne tło */}
      <div className="absolute inset-0 bg-floral-pattern opacity-[0.12] pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-[1180px] px-5 md:px-8 flex flex-col lg:flex-row gap-10 md:gap-16">
        {/* Left */}
        <div className="flex-1 flex flex-col gap-4 md:gap-5">
          <span className="font-body font-semibold text-[11px] md:text-[12px] tracking-[2.16px] uppercase text-tawny-port">
            Jak to działa
          </span>
          <h2 className="font-heading font-medium text-[28px] md:text-[36px] leading-[32px] md:leading-[39px] text-heavy-metal">
            Zamawiasz bez sklepu internetowego
          </h2>

          {/* Steps */}
          <div className="relative mt-4 md:mt-6">
            {/* Vertical line */}
            <div className="absolute left-[23px] top-[24px] bottom-[48px] md:bottom-[60px] w-px bg-cocoa-brown/14" />

            <div className="flex flex-col gap-0">
              {steps.map((s, i) => (
                <div key={i} className="flex gap-4 md:gap-5 pb-7 md:pb-9 relative z-10">
                  <div className="w-10 h-10 md:w-12 md:h-12 bg-heavy-metal rounded-full flex items-center justify-center shrink-0">
                    <span className="font-heading text-dawn-pink text-[18px] md:text-[20px] leading-[28px] md:leading-[32px]">
                      {s.num}
                    </span>
                  </div>
                  <div className="flex flex-col pt-0.5">
                    <h3 className="font-heading font-semibold text-[17px] md:text-[20px] leading-[20px] md:leading-[22px] text-heavy-metal mb-1">
                      {s.title}
                    </h3>
                    <p className="font-body text-[13.5px] md:text-[14.5px] leading-[22px] md:leading-[23px] text-soya-bean max-w-[380px]">
                      {s.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="flex flex-col items-center gap-3 pl-[56px] md:pl-[68px] mt-2 md:mt-4 w-fit">
            <span className="font-heading font-semibold text-[24px] md:text-[28px] leading-[28px] md:leading-[32px] text-heavy-metal">
              Chcesz ustalić szczegóły?
            </span>
            <a
              href="tel:+48225551234"
              className="bg-heavy-metal text-dawn-pink font-medium text-[14.5px] md:text-[16px] leading-[24px] md:leading-[26px] px-6 md:px-8 py-3 md:py-3.5 rounded-full shadow-[0_6px_16px_rgba(44,60,46,0.28)] hover:bg-[#1a2a1c] transition-colors no-underline whitespace-nowrap"
            >
              Zadzwoń
            </a>
          </div>
        </div>

        {/* Right visual — PODMIEN: Umieść zdjęcie kwiaciarni w public/images/shop-interior.jpg */}
        {/*
          Instrukcja:
          1. Pobierz zdjęcie kwiaciarni lub bliski plan bukietu do public/images/shop-interior.jpg
          2. Zamień poniższy div na:
             <div
               className="w-full h-full min-h-[300px] md:min-h-[420px] rounded-[20px] md:rounded-[28px] overflow-hidden relative bg-cover bg-center"
               style={{ backgroundImage: "url('/images/shop-interior.jpg')" }}
             >
               <div className="absolute inset-0 bg-heavy-metal/60" />
               <div className="absolute inset-0 flex flex-col justify-between p-6 md:p-10">
                 ...zachowaj istniejący markup cytatów...
               </div>
             </div>
          Rekomendowane: wnętrze kwiaciarni z kwiatami, ciepłe oświetlenie, naturalne kolory.
        */}
        <div className="flex-1">
          <div className="w-full h-full min-h-[300px] md:min-h-[420px] rounded-[20px] md:rounded-[28px] bg-heavy-metal flex items-center overflow-hidden relative">
            {/* Quote — left */}
            <div className="flex-1 p-6 md:p-8">
              <p className="font-heading italic text-[15px] md:text-[18px] leading-[20px] md:leading-[24px] text-dawn-pink max-w-[280px] mb-2">
                „Różany Zakątek to nasza jedyna kwiaciarnia — dzwonimy, mówimy o co chodzi, i zawsze
                wychodzi lepiej niż sobie wyobrażaliśmy."
              </p>
              <p className="font-body text-[11px] md:text-[12px] leading-[18px] md:leading-[19px] text-dawn-pink opacity-75">
                — Anna Kowalska, Mokotów
              </p>
            </div>
            {/* Client photo — right */}
            <img
              src="/images/smilingClient.png"
              alt="Zadowolona klientka"
              className="flex-1 w-1/2 h-full object-cover object-center"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
