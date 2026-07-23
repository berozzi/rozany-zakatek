import { useState, type FormEvent } from 'react';

interface FormData {
  name: string;
  phone: string;
  message: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  message?: string;
}

export default function ContactForm() {
  const [form, setForm] = useState<FormData>({ name: '', phone: '', message: '' });
  const [errors, setErrors] = useState<FormErrors>({});
  const [sent, setSent] = useState(false);

  const validate = (): FormErrors => {
    const errs: FormErrors = {};
    if (!form.name.trim()) errs.name = 'Podaj swoje imię.';
    if (!form.phone.trim()) {
      errs.phone = 'Podaj numer telefonu.';
    } else if (!/^[\d\s\+\-]{7,}$/.test(form.phone.trim())) {
      errs.phone = 'Podaj prawidłowy numer telefonu.';
    }
    if (!form.message.trim()) errs.message = 'Napisz wiadomość.';
    return errs;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      setSent(true);
      setForm({ name: '', phone: '', message: '' });
      setTimeout(() => setSent(false), 4000);
    }
  };

  /*
    PODMIEN: Umieść delikatne kwiatowe tło w public/images/contact-bg.jpg
    Instrukcja: Zamień bg-heavy-metal na bg-cover bg-center z overlayem:
    style={{ backgroundImage: "url('/images/contact-bg.jpg')" }}
    + ciemny overlay za tekstem.
    Rekomendowane: rozmyte kwiaty, pastelowe tło, delikatne róże.
  */
  return (
    <section id="kontakt" className="relative py-16 md:py-[100px] overflow-hidden">
      {/* SVG floral pattern — subtelne tło */}
      <div className="absolute inset-0 bg-floral-pattern opacity-[0.10] pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-[1180px] px-5 md:px-8">
        <div className="bg-heavy-metal rounded-[20px] md:rounded-[32px] flex flex-col lg:flex-row items-center gap-8 md:gap-[50px] p-6 md:p-[60px_56px]">
          {/* Left info */}
          <div className="flex-1 flex flex-col gap-0">
            <span className="font-body font-semibold text-[11px] md:text-[12px] tracking-[2.16px] uppercase text-careys-pink mb-1">
              Umów zamówienie
            </span>
            <h2 className="font-heading font-medium text-[26px] md:text-[36px] leading-[30px] md:leading-[39px] text-dawn-pink mb-2 md:mb-3">
              Porozmawiajmy o Twoim bukiecie
            </h2>
            <p className="font-body text-[14px] md:text-[15px] leading-[22px] md:leading-[24px] text-sisal mb-6 md:mb-8 max-w-[420px]">
              Każde zamówienie ustalamy indywidualnie, żeby odpowiednio dobrać kwiaty pod okazję.
            </p>
            <div className="flex flex-col gap-3 md:gap-4">
              <span className="font-body text-[13px] md:text-[14.5px] leading-[22px] md:leading-[23px] text-[#EDE4DC]">
                📞 22 555 12 34
              </span>
              <span className="font-body text-[13px] md:text-[14.5px] leading-[22px] md:leading-[23px] text-[#EDE4DC]">
                📷 @rozanyzakatek
              </span>
              <span className="font-body text-[13px] md:text-[14.5px] leading-[22px] md:leading-[23px] text-[#EDE4DC]">
                📍 ul. Puławska, Mokotów, Warszawa
              </span>
            </div>
          </div>

          {/* Form card */}
          <div className="w-full lg:w-[477px] bg-pearl-bush-solid rounded-[16px] md:rounded-[20px] p-5 md:p-[27px_28px_28px] flex flex-col gap-3 md:gap-3.5">
            <h3 className="font-heading font-semibold text-[18px] md:text-[20px] leading-[22px] text-heavy-metal">
              Wyślij zapytanie
            </h3>

            {sent ? (
              <div className="bg-tawny-port/10 border border-tawny-port/20 rounded-xl p-5 md:p-6 text-center">
                <p className="font-heading font-semibold text-[16px] md:text-[18px] text-heavy-metal mb-2">
                  Dziękujemy! ✨
                </p>
                <p className="font-body text-[13px] md:text-[14px] text-soya-bean">
                  Twoje zapytanie zostało wysłane. Odezwemy się najszybciej jak to możliwe.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-3 md:gap-3.5">
                {/* Name */}
                <div className="flex flex-col gap-1.5">
                  <label className="font-body text-[12px] md:text-[12.5px] leading-[20px] text-soya-bean">
                    Imię
                  </label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Twoje imię"
                    className={`w-full bg-white border rounded-[8px] md:rounded-[10px] px-3 md:px-3.5 py-2.5 font-body text-[14px] text-heavy-metal placeholder:text-boulder outline-none focus:border-tawny-port transition-colors ${
                      errors.name ? 'border-red-500' : 'border-cocoa-brown/14'
                    }`}
                  />
                  {errors.name && (
                    <span className="font-body text-[12px] text-red-600">{errors.name}</span>
                  )}
                </div>

                {/* Phone */}
                <div className="flex flex-col gap-1.5">
                  <label className="font-body text-[12px] md:text-[12.5px] leading-[20px] text-soya-bean">
                    Telefon
                  </label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="Numer telefonu"
                    className={`w-full bg-white border rounded-[8px] md:rounded-[10px] px-3 md:px-3.5 py-2.5 font-body text-[14px] text-heavy-metal placeholder:text-boulder outline-none focus:border-tawny-port transition-colors ${
                      errors.phone ? 'border-red-500' : 'border-cocoa-brown/14'
                    }`}
                  />
                  {errors.phone && (
                    <span className="font-body text-[12px] text-red-600">{errors.phone}</span>
                  )}
                </div>

                {/* Message */}
                <div className="flex flex-col gap-1.5">
                  <label className="font-body text-[12px] md:text-[12.5px] leading-[20px] text-soya-bean">
                    Wiadomość
                  </label>
                  <textarea
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Okazja, termin, wstępny budżet..."
                    rows={3}
                    className={`w-full bg-white border rounded-[8px] md:rounded-[10px] px-3 md:px-3.5 py-2.5 font-body text-[14px] text-heavy-metal placeholder:text-boulder outline-none focus:border-tawny-port transition-colors resize-none ${
                      errors.message ? 'border-red-500' : 'border-cocoa-brown/14'
                    }`}
                  />
                  {errors.message && (
                    <span className="font-body text-[12px] text-red-600">{errors.message}</span>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full bg-tawny-port text-dawn-pink font-medium text-[14px] md:text-[14.5px] leading-[23px] py-2.5 md:py-3 rounded-full shadow-[0_6px_16px_rgba(107,39,55,0.28)] hover:bg-[#5a1f2e] transition-colors cursor-pointer border-none"
                >
                  Wyślij zapytanie
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
