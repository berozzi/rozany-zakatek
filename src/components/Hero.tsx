export default function Hero() {
  return (
    <section className="relative pt-[96px] pb-[120px] overflow-hidden">
  <div className="absolute w-[680px] h-[640px] -right-[160px] -top-[140px] bg-pearl-bush rounded-[140.8px_179.2px_518.4px_441.6px]" />

  <div className="relative z-10 mx-auto max-w-[1180px] px-8">
    <div className="grid lg:grid-cols-2 gap-16 items-center">
      {/* LEWA KOLUMNA */}
      <div className="max-w-[520px]">
        <p className="font-body font-semibold text-[11px] tracking-[2px] uppercase text-tawny-port mb-6">
          Kwiaciarnia stacjonarna · Warszawa Mokotów
        </p>

        <h1 className="font-heading font-medium text-[58px] leading-[0.95] tracking-[-1px] text-heavy-metal">
          Kwiaty na{" "}
          <span className="italic text-tawny-port">
            każdą
          </span>
          <br />
          ważną chwilę
        </h1>

        <p className="mt-6 max-w-[460px] font-body text-[18px] leading-[1.6] text-armadillo">
          Od 2 lat tworzymy bukiety, dekoracje ślubne i flower
          boxy dla mieszkańców Warszawy. Bez sklepu online —
          każde zamówienie ustalamy osobiście, żeby dobrać
          kwiaty idealnie pod okazję.
        </p>

        <div className="grid lg:grid-cols-[1.2fr_1.2fr] gap-6 items-center pt-10">
          <a
            href="tel:+48225551234"
            className="
              
              inline-flex
              items-center
              rounded-full
              bg-tawny-port
              px-8
              py-4
              text-white
              shadow-lg
              hover:opacity-90
              transition
            "
          >
            Zadzwoń: 22 555 12 34
          </a>

          <a
            href="https://instagram.com/rozanyzakatek"
            target="_blank"
            rel="noopener noreferrer"
            className="
              inline-flex
              items-center
              gap-2
              text-heavy-metal
              font-medium
            "
          >
            📷 Zobacz nas na Instagramie
          </a>
        </div>
      </div>

      {/* PRAWA KOLUMNA */}
      <div className="flex justify-end">
  <div className="relative w-full max-w-[680px] h-[620px] rounded-[36px] bg-[#DDD0C8] overflow-hidden">
  <img
    src="/images/mainFlowers.png"
    alt="Bukiet kwiatów"
    className="
      absolute
      left-1/2
      bottom-0
      -translate-x-1/2
      w-[120%]
      max-w-none
    "
  />
</div>
      </div>
    </div>
  </div>
</section>
  );
}
