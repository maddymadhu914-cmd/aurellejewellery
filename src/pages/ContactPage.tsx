import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Clock, Mail, MapPin, Phone, Plus } from 'lucide-react';
import { buildWhatsappUrl, SHOP_DATA } from '../data/shop';
import { usePageSeo } from '../lib/usePageSeo';
import { PageBanner } from '../components/PageBanner';
import { MagneticButton } from '../components/MagneticButton';

interface BookingForm {
  name: string;
  email: string;
  date: string;
  time: string;
  category: string;
  message: string;
}

type BookingErrors = Partial<Record<keyof BookingForm, string>>;

const INITIAL: BookingForm = {
  name: '',
  email: '',
  date: '',
  time: '',
  category: 'Bridal',
  message: '',
};

const CONTACT_FAQS = [
  {
    id: 'faq-sizing',
    q: 'How does ring sizing work?',
    a: 'We measure accurately during your private appointment and include one complimentary initial adjustment on solitaire and halo rings.',
  },
  {
    id: 'faq-repairs',
    q: 'Do you handle repairs and cleaning?',
    a: 'Yes — prong checks, gentle ultrasonic cleaning, satin re-polishing, and heirloom restoration are available by appointment.',
  },
  {
    id: 'faq-lead',
    q: 'How long do custom commissions take?',
    a: 'Most bespoke commissions take four to six weeks from approved sketch to presentation inside our emerald velvet box.',
  },
];

export function ContactPage() {
  const { contact } = SHOP_DATA;
  const [form, setForm] = useState<BookingForm>(INITIAL);
  const [errors, setErrors] = useState<BookingErrors>({});
  const [confirmed, setConfirmed] = useState(false);
  const [openFaq, setOpenFaq] = useState<string | null>(CONTACT_FAQS[0].id);

  usePageSeo({
    title: 'Contact & Private Appointment — AURELLE',
    description:
      'Visit the AURELLE Geneva demo boutique or book a private jewellery consultation online.',
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof BookingForm]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (confirmed) setConfirmed(false);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const errs: BookingErrors = {};
    if (!form.name.trim()) errs.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      errs.email = 'Please enter a valid email address.';
    }
    if (!form.date) errs.date = 'Please select a preferred date.';
    if (!form.time) errs.time = 'Please select a preferred time.';
    if (!form.message.trim()) errs.message = 'Please add a short note.';
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      setConfirmed(true);
      const summary = [
        `Hello ${SHOP_DATA.brand.name}, I would like to request a private appointment:`,
        `• Name: ${form.name.trim()}`,
        `• Email: ${form.email.trim()}`,
        `• Preferred Date: ${form.date}`,
        `• Preferred Time: ${form.time}`,
        `• Jewellery Category: ${form.category}`,
        `• Message: ${form.message.trim()}`,
      ].join('\n');
      window.open(buildWhatsappUrl(summary), '_blank', 'noopener,noreferrer');
    }
  };

  const inputClass = (err?: string) =>
    `w-full border bg-white px-4 py-3 text-sm font-light text-charcoal placeholder:text-charcoal/45 focus:border-champagne focus:outline-none ${
      err ? 'border-red-700' : 'border-charcoal/20'
    }`;

  return (
    <main className="bg-ivory text-charcoal">
      <PageBanner
        compact
        breadcrumb="Contact"
        eyebrow="Salon & Appointments"
        title="Visit AURELLE"
        subtitle="Connect with our Geneva demo salon or arrange an unhurried private viewing."
        image="/images/bangles-collection.png"
        imageAlt="AURELLE luxury jewellery salon contact banner"
      />

      {/* Section 1: Visit Our Boutique */}
      <section className="section-pad bg-ivory px-6 md:px-10 lg:px-14">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="mb-3 text-[10px] font-medium uppercase tracking-[0.32em] text-champagne">
              Visit Our Boutique
            </p>
            <h2 className="font-serif text-[clamp(2.2rem,4vw,3.4rem)] font-light">
              Geneva Salon (Demo Location)
            </h2>

            <ul className="mt-8 space-y-5 text-sm font-light text-charcoal/85">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-champagne" />
                <span>{contact.address}</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-champagne" />
                <div className="space-y-1">
                  {contact.hours.map((h) => (
                    <p key={h.day}>
                      <span className="font-medium text-charcoal">{h.day}:</span> {h.time}
                    </p>
                  ))}
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-champagne" />
                <span>{contact.phone}</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-champagne" />
                <a
                  href={`mailto:${contact.email}`}
                  className="hover:text-champagne"
                >
                  {contact.email}
                </a>
              </li>
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              {contact.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-charcoal/20 px-4 py-2 text-[10px] font-medium uppercase tracking-[0.2em] text-charcoal transition-colors hover:border-champagne hover:text-emerald-deep"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="aspect-[16/10] w-full overflow-hidden border border-charcoal/15 bg-white">
              <iframe
                title="AURELLE Demo Boutique — Geneva, Switzerland"
                src={contact.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0"
              />
            </div>
            <p className="mt-2 text-xs font-light text-charcoal/65">
              Illustrative demo location — Rue du Rhône, Geneva, Switzerland.
            </p>
          </div>
        </div>
      </section>

      {/* Section 2: Book a Private Appointment */}
      <section
        id="booking"
        className="section-pad border-t border-charcoal/10 bg-white px-6 md:px-10 lg:px-14"
      >
        <div className="mx-auto max-w-3xl">
          <div className="mb-10 text-center">
            <p className="mb-3 text-[10px] font-medium uppercase tracking-[0.32em] text-champagne">
              Book a Private Appointment
            </p>
            <h2 className="font-serif text-[clamp(2.2rem,4.2vw,3.5rem)] font-light">
              Reserve your consultation.
            </h2>
            <p className="mt-3 text-xs font-light text-charcoal/70">
              <span className="mr-2 inline-block border border-champagne px-2 py-0.5 text-[9px] font-medium uppercase tracking-[0.2em] text-emerald-deep">
                Demo Form
              </span>
              Validated locally in your browser — no booking is transmitted.
            </p>
          </div>

          {confirmed && (
            <div
              role="status"
              aria-live="polite"
              className="mb-8 border border-champagne bg-ivory px-5 py-4 text-sm font-light text-charcoal"
            >
              Thank you, <span className="font-medium">{form.name}</span>. Your demo
              appointment request for <strong>{form.category}</strong> on {form.date} at{' '}
              {form.time} has been validated locally.
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="b-name"
                  className="mb-1.5 block text-[10px] font-medium uppercase tracking-[0.22em]"
                >
                  Full Name
                </label>
                <input
                  id="b-name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Claire Moreau"
                  className={inputClass(errors.name)}
                />
                {errors.name && (
                  <p className="mt-1 text-xs text-red-700">{errors.name}</p>
                )}
              </div>
              <div>
                <label
                  htmlFor="b-email"
                  className="mb-1.5 block text-[10px] font-medium uppercase tracking-[0.22em]"
                >
                  Email
                </label>
                <input
                  id="b-email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="claire@example.com"
                  className={inputClass(errors.email)}
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-red-700">{errors.email}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
              <div>
                <label
                  htmlFor="b-date"
                  className="mb-1.5 block text-[10px] font-medium uppercase tracking-[0.22em]"
                >
                  Preferred Date
                </label>
                <input
                  id="b-date"
                  name="date"
                  type="date"
                  value={form.date}
                  onChange={handleChange}
                  className={inputClass(errors.date)}
                />
                {errors.date && (
                  <p className="mt-1 text-xs text-red-700">{errors.date}</p>
                )}
              </div>
              <div>
                <label
                  htmlFor="b-time"
                  className="mb-1.5 block text-[10px] font-medium uppercase tracking-[0.22em]"
                >
                  Preferred Time
                </label>
                <input
                  id="b-time"
                  name="time"
                  type="time"
                  value={form.time}
                  onChange={handleChange}
                  className={inputClass(errors.time)}
                />
                {errors.time && (
                  <p className="mt-1 text-xs text-red-700">{errors.time}</p>
                )}
              </div>
              <div>
                <label
                  htmlFor="b-cat"
                  className="mb-1.5 block text-[10px] font-medium uppercase tracking-[0.22em]"
                >
                  Jewellery Category
                </label>
                <select
                  id="b-cat"
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  className={inputClass()}
                >
                  <option>Bridal</option>
                  <option>Rings</option>
                  <option>Necklaces</option>
                  <option>Earrings</option>
                  <option>Bracelets</option>
                  <option>Bespoke Commission</option>
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="b-message"
                className="mb-1.5 block text-[10px] font-medium uppercase tracking-[0.22em]"
              >
                Additional Message
              </label>
              <textarea
                id="b-message"
                name="message"
                rows={4}
                value={form.message}
                onChange={handleChange}
                placeholder="Share any pieces, occasions, or sizing notes."
                className={inputClass(errors.message)}
              />
              {errors.message && (
                <p className="mt-1 text-xs text-red-700">{errors.message}</p>
              )}
            </div>

            <div className="mt-3 flex justify-center">
              <MagneticButton type="submit" variant="emerald">
                Request Appointment
              </MagneticButton>
            </div>
          </form>
        </div>
      </section>

      {/* Section 3: Animated FAQ Accordion */}
      <section className="section-pad bg-ivory px-6 text-charcoal md:px-10 lg:px-14">
        <div className="mx-auto max-w-3xl">
          <div className="mb-10">
            <p className="mb-2 text-[10px] font-medium uppercase tracking-[0.32em] text-champagne">
              Common Enquiries
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.8vw,3.1rem)] font-light">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="divide-y divide-charcoal/12 border-y border-charcoal/12">
            {CONTACT_FAQS.map((faq) => {
              const isOpen = openFaq === faq.id;
              return (
                <div key={faq.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : faq.id)}
                    className="flex w-full items-center justify-between gap-6 py-5 text-left transition-colors hover:text-champagne"
                  >
                    <span className="font-serif text-2xl font-light text-charcoal">
                      {faq.q}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-champagne/60 text-champagne"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pb-5 pr-10 text-sm leading-relaxed font-light text-charcoal/80">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
