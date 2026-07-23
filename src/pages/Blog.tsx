import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const posts = [
  {
    slug: 'bukiety-sezonowe-jesien',
    title: 'Bukiety sezonowe jesienią — jakie kwiaty wybrać?',
    excerpt:
      'Jesień to nie tylko chryzantemy. Poznaj nasze propozycje bukietów z wrzosów, dalii i suszonych traw, które świetnie sprawdzą się jako dekoracja wnętrz i prezent.',
    date: '15 października 2025',
    category: 'Porady',
    readTime: '4 min',
  },
  {
    slug: 'jak-dobrac-bukiet-slubny',
    title: 'Jak dobrać bukiet ślubny do stylu wesela?',
    excerpt:
      'Rustykalne wesele w stodole, elegancka ceremonia w hotelu, a może boho plener? Podpowiadamy, jakie kompozycje pasują do każdego stylu i jak zamówić bukiet idealny.',
    date: '28 września 2025',
    category: 'Ślub',
    readTime: '6 min',
  },
  {
    slug: 'flower-box-czy-bukiet',
    title: 'Flower box czy klasyczny bukiet? Co wybrać na prezent?',
    excerpt:
      'Oba rozwiązania mają swoje zalety. Flower boxy są trwalsze i bardziej efektowne, bukiety — naturalne i uniwersalne. Pomagamy zdecydować.',
    date: '12 września 2025',
    category: 'Porady',
    readTime: '3 min',
  },
  {
    slug: 'dekoracje-kwiatowe-na-event',
    title: 'Dekoracje kwiatowe na event firmowy — od czego zacząć?',
    excerpt:
      'Planujesz firmową galę, bankiet lub jubileusz? Podpowiadamy, jak zaplanować oprawę kwiatową krok po kroku — od wyboru stylu po budżet.',
    date: '1 września 2025',
    category: 'Eventy',
    readTime: '5 min',
  },
  {
    slug: 'kwiaty-wazony-poradnik',
    title: 'Jak przedłużyć trwałość kwiatów w wazonie?',
    excerpt:
      'Kilka prostych trików, dzięki którym Twój bukiet będzie wyglądał świeżo nawet o kilka dni dłużej. Temperatura wody, przycinanie łodyg i nie tylko.',
    date: '20 sierpnia 2025',
    category: 'Porady',
    readTime: '3 min',
  },
  {
    slug: 'roze-w-kwiaciarni',
    title: 'Róże w kwiaciarni — nie tylko czerwone. Poznaj nasze ulubione odmiany.',
    excerpt:
      'Róże pastelowe, garden rose, spray rose — świat róż jest o wiele bogatszy niż myślisz. Przedstawiamy odmiany, które najczęściej wybierają nasi klienci.',
    date: '5 sierpnia 2025',
    category: 'Kwiaty',
    readTime: '4 min',
  },
];

export default function Blog() {
  return (
    <div className="min-h-screen bg-dawn-pink">
      <Navbar />
      <main className="pt-[88px]">
        {/* Header */}
        <section className="py-16 md:py-24">
          <div className="mx-auto max-w-[1180px] px-5 md:px-8">
            <span className="font-body font-semibold text-[11px] md:text-[12px] tracking-[2.16px] uppercase text-tawny-port">
              Blog
            </span>
            <h1 className="font-heading font-medium text-[36px] md:text-[52px] leading-[42px] md:leading-[56px] text-heavy-metal mt-3 mb-4">
              Porady i inspiracje
            </h1>
            <p className="font-body text-[16px] md:text-[18px] leading-[26px] md:leading-[28px] text-armadillo max-w-[600px]">
              Dzielimy się wiedzą o kwiatach, podpowiadamy jak dobierać bukiety i jak dbać o kwiaty
              w domu. Regularnie publikujemy nowe wpisy.
            </p>
          </div>
        </section>

        {/* Posts grid */}
        <section className="pb-16 md:pb-24">
          <div className="mx-auto max-w-[1180px] px-5 md:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {posts.map((post, i) => (
                <article
                  key={i}
                  className="bg-white border border-cocoa-brown/14 rounded-[16px] md:rounded-[20px] overflow-hidden flex flex-col hover:shadow-lg transition-shadow"
                >
                  {/* Placeholder image */}
                  <div className="h-48 bg-gradient-to-br from-[#E7D9CF] via-[#DCC9BC] to-[#CBB6A6] flex items-center justify-center">
                    <span className="text-[48px] opacity-40">📝</span>
                  </div>

                  <div className="p-5 md:p-6 flex flex-col gap-3 flex-1">
                    {/* Meta */}
                    <div className="flex items-center gap-3">
                      <span className="font-body font-semibold text-[11px] tracking-[1.5px] uppercase text-tawny-port bg-tawny-port/10 px-2.5 py-0.5 rounded-full">
                        {post.category}
                      </span>
                      <span className="font-body text-[12px] text-sandstone">
                        {post.readTime}
                      </span>
                    </div>

                    {/* Title */}
                    <h2 className="font-heading font-semibold text-[20px] md:text-[22px] leading-[24px] md:leading-[26px] text-heavy-metal">
                      {post.title}
                    </h2>

                    {/* Excerpt */}
                    <p className="font-body text-[14px] leading-[22px] text-soya-bean flex-1">
                      {post.excerpt}
                    </p>

                    {/* Footer */}
                    <div className="flex items-center justify-between pt-2 border-t border-cocoa-brown/10">
                      <span className="font-body text-[12.5px] text-sandstone">
                        {post.date}
                      </span>
                      <span className="font-body font-semibold text-[13px] text-tawny-port cursor-pointer hover:text-[#5a1f2e] transition-colors">
                        Czytaj więcej →
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter CTA */}
        <section className="py-16 md:py-20 bg-pearl-bush relative overflow-hidden">
          <div className="absolute inset-0 bg-floral-pattern opacity-[0.12] pointer-events-none" />
          <div className="relative z-10 mx-auto max-w-[1180px] px-5 md:px-8 text-center">
            <h2 className="font-heading font-medium text-[30px] md:text-[40px] leading-[34px] md:leading-[43px] text-heavy-metal mb-4">
              Nie przegap nowych wpisów
            </h2>
            <p className="font-body text-[15px] md:text-[16px] leading-[24px] md:leading-[26px] text-soya-bean mb-8 max-w-[500px] mx-auto">
              Obserwuj nas na Instagramie, żeby być na bieżąco z poradami i nowymi realizacjami.
            </p>
            <a
              href="https://instagram.com/rozanyzakatek"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-tawny-port text-dawn-pink font-medium text-[14.5px] leading-[23px] px-7 py-3 rounded-full shadow-[0_6px_16px_rgba(107,39,55,0.28)] hover:bg-[#5a1f2e] transition-colors no-underline inline-block"
            >
              📷 @rozanyzakatek
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
