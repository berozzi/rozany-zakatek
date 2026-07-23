import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-dawn-pink">
      <Navbar />
      <main className="pt-[88px]">
        <section className="py-16 md:py-24">
          <div className="mx-auto max-w-[780px] px-5 md:px-8">
            <span className="font-body font-semibold text-[11px] md:text-[12px] tracking-[2.16px] uppercase text-tawny-port">
              Informacje prawne
            </span>
            <h1 className="font-heading font-medium text-[36px] md:text-[48px] leading-[42px] md:leading-[52px] text-heavy-metal mt-3 mb-8">
              Polityka prywatności
            </h1>

            <div className="prose prose-lg max-w-none font-body text-[15px] md:text-[16px] leading-[26px] text-armadillo space-y-6">
              <p>
                <strong className="text-heavy-metal">1. Informacje ogólne.</strong><br />
                Niniejsza polityka prywatności opisuje zasady przetwarzania danych osobowych
                w związku z korzystaniem ze strony internetowej Różany Zakątek (dalej: „Strona").
                Administratorem danych osobowych jest Różany Zakątek, ul. Puławska, 02-595 Warszawa,
                NIP: 1234567890.
              </p>

              <p>
                <strong className="text-heavy-metal">2. Jakie dane zbieramy?</strong><br />
                Zbieramy dane, które użytkownik podaje dobrowolnie w formularzu kontaktowym:
                imię, numer telefonu oraz treść wiadomości. Nie zbieramy danych automatycznie
                za pomocą plików cookies ani narzędzi analitycznych.
              </p>

              <p>
                <strong className="text-heavy-metal">3. W jakim celu przetwarzamy dane?</strong><br />
                Dane osobowe przetwarzane są wyłącznie w celu:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>odpowiedzi na przesłane zapytanie kontaktowe;</li>
                <li>realizacji zamówienia lub usługi;</li>
                <li>ewentualnego dochodzenia roszczeń.</li>
              </ul>

              <p>
                <strong className="text-heavy-metal">4. Podstawa prawna przetwarzania.</strong><br />
                Podstawą przetwarzania danych jest art. 6 ust. 1 lit. f RODO — prawnie uzasadniony
                interes administratora, polegający na możliwości prowadzenia komunikacji
                z klientami i potencjalnymi klientami.
              </p>

              <p>
                <strong className="text-heavy-metal">5. Jak długo przechowujemy dane?</strong><br />
                Dane osobowe przechowywane są przez czas niezbędny do udzielenia odpowiedzi
                na zapytanie, nie dłużej niż 12 miesięcy od momentu ich przesłania.
              </p>

              <p>
                <strong className="text-heavy-metal">6. Komu udostępniamy dane?</strong><br />
                Nie udostępniamy danych osobowych osobom trzecim, chyba że jest to wymagane
                przepisami prawa lub niezbędne do realizacji usługi (np. dostawca usług hostingowych).
              </p>

              <p>
                <strong className="text-heavy-metal">7. Prawa użytkownika.</strong><br />
                Każda osoba, której dane dotyczą, ma prawo do:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>dostępu do swoich danych osobowych;</li>
                <li>sprostowania danych;</li>
                <li>usunięcia danych („prawo do bycia zapomnianym");</li>
                <li>ograniczenia przetwarzania;</li>
                <li>wniesienia sprzeciwu wobec przetwarzania;</li>
                <li>wniesienia skargi do organu nadzorczego (UODO).</li>
              </ul>

              <p>
                <strong className="text-heavy-metal">8. Kontakt.</strong><br />
                W sprawach dotyczących ochrony danych osobowych prosimy o kontakt:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>e-mail: kontakt@rozanyzakatek.pl</li>
                <li>telefon: 22 555 12 34</li>
                <li>adres: ul. Puławska, 02-595 Warszawa</li>
              </ul>

              <p>
                <strong className="text-heavy-metal">9. Zmiany polityki prywatności.</strong><br />
                Zastrzegamy sobie prawo do wprowadzania zmian w niniejszej polityce prywatności.
                Aktualna wersja polityki jest zawsze dostępna na Stronie. Data ostatniej aktualizacji:
                lipiec 2026.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
