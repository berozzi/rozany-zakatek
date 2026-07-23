import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const team = [
  {
    name: 'Katarzyna Nowak',
    role: 'Właścicielka & florystka',
    bio: 'Z wykształcenia ogrodnik, z zamiłowania florystka. Od 8 lat komponuje bukiety, które opowiadają historie. Specjalizuje się w kompozycjach ślubnych i sezonowych aranżacjach.',
  },
  {
    name: 'Marek Wiśniewski',
    role: 'Dostawca & logistyka',
    bio: 'Odpowiada za to, że każdy bukiet dotrze na czas i w idealnym stanie. Zna每街 Mokotowa jak własną kieszeń.',
  },
  {
    name: 'Anna Kowalska',
    role: 'Florystka',
    bio: 'Dołączyła do zespołu rok temu. Specjalizuje się w flower boxach i nowoczesnych kompozycjach. Jej prace wyróżnia minimalizm i dbałość o detale.',
  },
];

const values = [
  {
    icon: '🌿',
    title: 'Świeżość',
    desc: 'Kwiaty sprowadzamy co tydzień od sprawdzonych dostawców. Żaden bukiet nie stoi w lodówce dłużej niż to konieczne.',
  },
  {
    icon: '🤝',
    title: 'Indywidualne podejście',
    desc: 'Nie mamy gotowych katalogów. Każde zamówienie zaczyna się od rozmowy — chcemy zrozumieć okazję i gust zamawiającego.',
  },
  {
    icon: '💚',
    title: 'Zrównoważony rozwój',
    desc: 'Staramy się minimalizować marnowanie kwiatów. Sezonowe kompozycje, lokalne dostawy, opakowania z recyclingu.',
  },
];

export default function About() {
  return (
    <div className="min-h-screen bg-dawn-pink">
      <Navbar />
      <main className="pt-[88px]">
        {/* Hero */}
        <section className="py-16 md:py-24">
          <div className="mx-auto max-w-[1180px] px-5 md:px-8">
            <span className="font-body font-semibold text-[11px] md:text-[12px] tracking-[2.16px] uppercase text-tawny-port">
              O nas
            </span>
            <h1 className="font-heading font-medium text-[36px] md:text-[52px] leading-[42px] md:leading-[56px] text-heavy-metal mt-3 mb-6">
              Kwiaciarnia z sercem
            </h1>
            <p className="font-body text-[16px] md:text-[18px] leading-[26px] md:leading-[28px] text-armadillo max-w-[680px]">
              Różany Zakątek to mała kwiaciarnia na Mokotowie, która powstała z miłości do kwiatów.
              Wierzymy, że każdy bukiet powinien być wyjątkowy — dlatego nie mamy gotowych półproduktów
              w lodówce, tylko tworzymy kompozycje od podstaw.
            </p>
          </div>
        </section>

        {/* Historia */}
        <section className="py-12 md:py-20 bg-pearl-bush relative overflow-hidden">
          <div className="absolute inset-0 bg-floral-pattern opacity-[0.12] pointer-events-none" />
          <div className="relative z-10 mx-auto max-w-[1180px] px-5 md:px-8 flex flex-col md:flex-row gap-10 md:gap-16 items-center">
            <div className="flex-1">
              <div className="w-full aspect-[4/3] max-w-[520px] mx-auto rounded-[20px] md:rounded-[28px] bg-gradient-to-br from-[#E7D9CF] via-[#DCC9BC] to-[#CBB6A6] flex items-center justify-center">
                <span className="text-[80px] opacity-50">🌷</span>
              </div>
            </div>
            <div className="flex-1 flex flex-col gap-4">
              <h2 className="font-heading font-medium text-[30px] md:text-[40px] leading-[34px] md:leading-[43px] text-heavy-metal">
                Od pasji do kwiaciarni
              </h2>
              <p className="font-body text-[15px] md:text-[16px] leading-[24px] md:leading-[26px] text-armadillo">
                Wszystko zaczęło się od bukietu na urodziny mamy. Kiedy okazało się, że żadna kwiaciarnia
                w okolicy nie potrafi stworzyć czegoś naprawdę osobistego, postawiliśmy zrobić to sami.
              </p>
              <p className="font-body text-[15px] md:text-[16px] leading-[24px] md:leading-[26px] text-armadillo">
                Najpierw kuchenny stół, potem małe studio na Mokotowie, a dziś — pełna kwiaciarnia
                z zespołem trzech osób, które łączy jedno: pasja do tworzenia piękna z natury.
              </p>
              <p className="font-body text-[15px] md:text-[16px] leading-[24px] md:leading-[26px] text-armadillo">
                Przez dwa lata obsłużyliśmy setki zamówień — od pojedynczych bukietów, przez dekoracje
                ślubne, po kompleksową oprawę kwiatową eventów firmowych. Każde z nich traktujemy
                jak jedyne w swoim rodzaju.
              </p>
            </div>
          </div>
        </section>

        {/* Wartości */}
        <section className="py-16 md:py-24">
          <div className="mx-auto max-w-[1180px] px-5 md:px-8">
            <div className="flex flex-col items-center gap-3 text-center mb-12">
              <h2 className="font-heading font-medium text-[30px] md:text-[40px] leading-[34px] md:leading-[43px] text-heavy-metal">
                Nasze wartości
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {values.map((v, i) => (
                <div key={i} className="bg-white border border-cocoa-brown/14 rounded-[16px] md:rounded-[20px] p-6 md:p-8 flex flex-col items-center text-center gap-3">
                  <span className="text-[40px]">{v.icon}</span>
                  <h3 className="font-heading font-semibold text-[22px] leading-[24px] text-heavy-metal">
                    {v.title}
                  </h3>
                  <p className="font-body text-[14.5px] leading-[23px] text-soya-bean">
                    {v.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Zespół */}
        <section className="py-16 md:py-24 bg-pearl-bush relative overflow-hidden">
          <div className="absolute inset-0 bg-floral-pattern opacity-[0.15] pointer-events-none" />
          <div className="relative z-10 mx-auto max-w-[1180px] px-5 md:px-8">
            <div className="flex flex-col items-center gap-3 text-center mb-12">
              <h2 className="font-heading font-medium text-[30px] md:text-[40px] leading-[34px] md:leading-[43px] text-heavy-metal">
                Nasz zespół
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {team.map((t, i) => (
                <div key={i} className="bg-white border border-cocoa-brown/14 rounded-[16px] md:rounded-[20px] p-6 md:p-8 flex flex-col gap-3">
                  <div className="w-16 h-16 bg-pearl-bush rounded-full flex items-center justify-center">
                    <span className="font-heading font-semibold text-[24px] text-tawny-port">
                      {t.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-[20px] leading-[22px] text-heavy-metal">
                      {t.name}
                    </h3>
                    <p className="font-body font-semibold text-[13px] leading-[21px] text-tawny-port mt-0.5">
                      {t.role}
                    </p>
                  </div>
                  <p className="font-body text-[14px] leading-[22px] text-soya-bean">
                    {t.bio}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 md:py-24">
          <div className="mx-auto max-w-[1180px] px-5 md:px-8 text-center">
            <h2 className="font-heading font-medium text-[30px] md:text-[40px] leading-[34px] md:leading-[43px] text-heavy-metal mb-4">
              Chcesz porozmawiać o bukiecie?
            </h2>
            <p className="font-body text-[15px] md:text-[16px] leading-[24px] md:leading-[26px] text-soya-bean mb-8 max-w-[500px] mx-auto">
              Zadzwoń lub napisz — pomożemy dobrać kwiaty idealnie na Twoją okazję.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="tel:+48225551234"
                className="bg-tawny-port text-dawn-pink font-medium text-[14.5px] leading-[23px] px-7 py-3 rounded-full shadow-[0_6px_16px_rgba(107,39,55,0.28)] hover:bg-[#5a1f2e] transition-colors no-underline"
              >
                Zadzwoń: 22 555 12 34
              </a>
              <a
                href="/kontakt"
                className="border border-cocoa-brown/14 text-heavy-metal font-medium text-[14.5px] leading-[23px] px-7 py-3 rounded-full hover:bg-pearl-bush transition-colors no-underline"
              >
                Napisz do nas
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
