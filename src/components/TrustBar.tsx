export default function TrustBar() {
  const items = [
    { emoji: '🌿', strong: '2 lata', text: ' na Mokotowie' },
    { emoji: '🚲', strong: 'Warszawy', text: 'Dostawa na terenie ' },
    { emoji: '💬', strong: 'telefon · formularz · Instagram', text: 'Zamówienia: ' },
    { emoji: '✂️', strong: 'komponowany indywidualnie', text: 'Każdy bukiet ' },
  ];

  return (
    <section className="border-y border-cocoa-brown/14 py-4 md:py-5 px-0">
      <div className="mx-auto max-w-[1180px] px-5 md:px-8">
        <div className="flex flex-wrap justify-between items-start gap-x-4 gap-y-2 md:gap-y-3">
          {items.map((item, i) => (
            <span key={i} className="font-body text-[12px] md:text-[13.5px] leading-[20px] md:leading-[22px] text-soya-bean">
              {item.emoji}{' '}
              {item.text}
              <strong className="font-semibold text-heavy-metal">{item.strong}</strong>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
