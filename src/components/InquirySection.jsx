import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, EnvelopeSimple, MapPin, Phone, Plus, WhatsappLogo } from '@phosphor-icons/react';
import Reveal from './Reveal';
import SplitHeading from './SplitHeading';
import Ornament from './Ornament';
import { BRAND, EVENT_TYPES, RENTALS } from '../data/site';

const EMPTY = { name: '', phone: '', date: '', days: '1', eventType: EVENT_TYPES[0], venue: '', message: '' };
const RENTAL_TITLES = RENTALS.map((r) => r.title);

const todayISO = () => {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
};

function validate(form) {
  const errors = {};
  if (form.name.trim().length < 2) errors.name = 'Enter your name so we know who to reply to.';
  const digits = form.phone.replace(/[\s()-]/g, '');
  if (!/^(\+?91)?[6-9]\d{9}$/.test(digits)) errors.phone = 'Enter a 10 digit mobile number.';
  if (!form.date) errors.date = 'Choose the first day of your event.';
  else if (form.date < todayISO()) errors.date = 'This date has already passed.';
  return errors;
}

function buildMessage(form, items) {
  const date = new Date(`${form.date}T00:00:00`).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
  const days = form.days === '1' ? '1 day' : `${form.days} days`;
  const details = [
    `Name: ${form.name.trim()}`,
    `Phone: ${form.phone.trim()}`,
    `Event: ${form.eventType}`,
    `Dates: from ${date}, for ${days}`,
    form.venue.trim() && `Venue: ${form.venue.trim()}`,
    items.length > 0 && `Items: ${items.join(', ')}`,
    form.message.trim() && `Notes: ${form.message.trim()}`,
  ].filter(Boolean);
  return `Hello ${BRAND.name}, I would like to check availability.\n\n${details.join('\n')}`;
}

const inputBase =
  'w-full rounded-xl border bg-ink px-4 text-[15px] text-bone placeholder:text-mute/80 transition duration-200 focus:border-marigold focus:outline-none focus:ring-2 focus:ring-marigold/30';

function Field({ id, label, optional, error, children }) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-medium text-bone/90">
        {label}
        {optional && <span className="ml-1.5 font-normal text-mute">(optional)</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="text-sm text-[#f3a195]">
          {error}
        </p>
      )}
    </div>
  );
}

export default function InquirySection({ picked, togglePick, clearPicked }) {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [triedSubmit, setTriedSubmit] = useState(false);
  const [sent, setSent] = useState(null);

  const chipOptions = [...picked.filter((p) => !RENTAL_TITLES.includes(p)), ...RENTAL_TITLES];

  const update = (key) => (e) => {
    const next = { ...form, [key]: e.target.value };
    setForm(next);
    if (triedSubmit) setErrors(validate(next));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setTriedSubmit(true);
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      document.getElementById(Object.keys(found)[0])?.focus();
      return;
    }
    const text = buildMessage(form, picked);
    const whatsapp = `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(text)}`;
    const email = `mailto:${BRAND.email}?subject=${encodeURIComponent('Availability enquiry')}&body=${encodeURIComponent(text)}`;
    window.open(whatsapp, '_blank', 'noopener');
    setSent({ whatsapp, email });
  };

  const reset = () => {
    setForm(EMPTY);
    setErrors({});
    setTriedSubmit(false);
    setSent(null);
    clearPicked();
  };

  const describedBy = (id) => (errors[id] ? `${id}-error` : undefined);
  const borderFor = (id) => (errors[id] ? 'border-[#f3a195]' : 'border-white/15');

  return (
    <section id="contact" data-nav="contact" className="mx-auto max-w-page px-4 pb-24 sm:px-8 md:pb-36">
      <Ornament className="mb-20 md:mb-28" />
      <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.2em] text-marigold">Bookings</p>
          <SplitHeading
            text="Tell us the date."
            accent="We will tell you what is free."
            className="text-4xl font-semibold leading-[1.04] tracking-[-0.025em] md:text-6xl"
          />
          <p className="mt-6 max-w-[44ch] text-lg leading-relaxed text-mute">
            Send your dates and the items you need. We reply within 24 hours with availability and a day rate.
          </p>

          <ul className="mt-12 space-y-2">
            {[
              { Icon: Phone, label: 'Call us', value: BRAND.phoneDisplay, href: BRAND.phoneHref },
              { Icon: WhatsappLogo, label: 'WhatsApp', value: BRAND.phoneDisplay, href: `https://wa.me/${BRAND.whatsappNumber}` },
              { Icon: EnvelopeSimple, label: 'Email', value: BRAND.email, href: `mailto:${BRAND.email}` },
              { Icon: MapPin, label: 'Based in', value: BRAND.city },
            ].map(({ Icon, label, value, href }) => {
              const inner = (
                <>
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/5 text-marigold ring-1 ring-white/10 transition group-hover:bg-marigold group-hover:text-ink">
                    <Icon size={20} weight="light" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm text-mute">{label}</span>
                    <span className="block truncate text-bone">{value}</span>
                  </span>
                </>
              );
              return (
                <li key={label}>
                  {href ? (
                    <a
                      href={href}
                      target={href.startsWith('http') ? '_blank' : undefined}
                      rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="group -mx-3 flex items-center gap-4 rounded-2xl px-3 py-2.5 transition hover:bg-white/[0.04]"
                    >
                      {inner}
                    </a>
                  ) : (
                    <div className="-mx-3 flex items-center gap-4 px-3 py-2.5">{inner}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </Reveal>

        <Reveal delay={0.1} className="relative lg:col-span-7">
          {/* Two gold arches framing the form like a palace doorway */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 left-1/2 -z-10 hidden h-[calc(100%+5rem)] w-[88%] -translate-x-1/2 rounded-t-full border border-b-0 border-marigold/15 lg:block"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-10 left-1/2 -z-10 hidden h-[calc(100%+2.5rem)] w-[76%] -translate-x-1/2 rounded-t-full border border-b-0 border-marigold/10 bg-[radial-gradient(closest-side,rgba(232,162,63,0.08),transparent)] lg:block"
          />
          <div className="rounded-[28px] bg-white/[0.03] p-1.5 ring-1 ring-white/10 sm:p-2">
            <div className="rounded-card bg-ink-raised p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] sm:p-10">
              <AnimatePresence mode="wait" initial={false}>
                {sent ? (
                  <motion.div
                    key="sent"
                    role="status"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="py-6"
                  >
                    <span className="grid h-14 w-14 place-items-center rounded-full bg-marigold text-ink">
                      <Check size={26} weight="bold" />
                    </span>
                    <h3 className="mt-8 text-3xl font-semibold tracking-tight">Your enquiry is ready in WhatsApp</h3>
                    <p className="mt-4 max-w-[48ch] leading-relaxed text-mute">
                      Press send in WhatsApp and we will reply with availability and a day rate. If it did not open, use
                      one of the links below or call us on {BRAND.phoneDisplay}.
                    </p>
                    <div className="mt-8 flex flex-wrap gap-3">
                      <a
                        href={sent.whatsapp}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-bone px-5 py-3 text-sm font-medium text-ink transition hover:bg-white active:scale-[0.98]"
                      >
                        <WhatsappLogo size={18} /> Open WhatsApp again
                      </a>
                      <a
                        href={sent.email}
                        className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm font-medium text-bone transition hover:border-white/40 active:scale-[0.98]"
                      >
                        <EnvelopeSimple size={18} /> Send by email instead
                      </a>
                    </div>
                    <button
                      type="button"
                      onClick={reset}
                      className="mt-8 text-sm text-mute underline underline-offset-4 transition hover:text-bone"
                    >
                      Start a new enquiry
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    noValidate
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="grid gap-6 sm:grid-cols-2"
                  >
                    <Field id="name" label="Your name" error={errors.name}>
                      <input
                        id="name"
                        type="text"
                        autoComplete="name"
                        value={form.name}
                        onChange={update('name')}
                        aria-invalid={!!errors.name}
                        aria-describedby={describedBy('name')}
                        placeholder="Full name"
                        className={`${inputBase} h-12 ${borderFor('name')}`}
                      />
                    </Field>

                    <Field id="phone" label="Mobile number" error={errors.phone}>
                      <input
                        id="phone"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        value={form.phone}
                        onChange={update('phone')}
                        aria-invalid={!!errors.phone}
                        aria-describedby={describedBy('phone')}
                        placeholder="98xxx xxxxx"
                        className={`${inputBase} h-12 ${borderFor('phone')}`}
                      />
                    </Field>

                    <Field id="date" label="First day of event" error={errors.date}>
                      <input
                        id="date"
                        type="date"
                        min={todayISO()}
                        value={form.date}
                        onChange={update('date')}
                        aria-invalid={!!errors.date}
                        aria-describedby={describedBy('date')}
                        className={`${inputBase} h-12 ${borderFor('date')}`}
                      />
                    </Field>

                    <Field id="days" label="Number of days">
                      <select id="days" value={form.days} onChange={update('days')} className={`${inputBase} h-12 border-white/15`}>
                        {['1', '2', '3', '4', '5', '7', '10'].map((d) => (
                          <option key={d} value={d}>
                            {d === '1' ? '1 day' : `${d} days`}
                          </option>
                        ))}
                      </select>
                    </Field>

                    <Field id="eventType" label="Type of event">
                      <select
                        id="eventType"
                        value={form.eventType}
                        onChange={update('eventType')}
                        className={`${inputBase} h-12 border-white/15`}
                      >
                        {EVENT_TYPES.map((t) => (
                          <option key={t}>{t}</option>
                        ))}
                      </select>
                    </Field>

                    <Field id="venue" label="Venue or city" optional>
                      <input
                        id="venue"
                        type="text"
                        value={form.venue}
                        onChange={update('venue')}
                        placeholder="Lawn, hall or ground name"
                        className={`${inputBase} h-12 border-white/15`}
                      />
                    </Field>

                    <fieldset className="sm:col-span-2">
                      <legend className="mb-3 text-sm font-medium text-bone/90">
                        What do you need? <span className="font-normal text-mute">(tap to select)</span>
                      </legend>
                      <div className="flex flex-wrap gap-2">
                        {chipOptions.map((item) => {
                          const on = picked.includes(item);
                          return (
                            <button
                              key={item}
                              type="button"
                              onClick={() => togglePick(item)}
                              aria-pressed={on}
                              className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-sm transition duration-200 active:scale-[0.97] ${
                                on
                                  ? 'border-marigold bg-marigold/15 text-marigold'
                                  : 'border-white/15 text-bone/85 hover:border-white/35'
                              }`}
                            >
                              {on ? <Check size={14} weight="bold" /> : <Plus size={14} />}
                              {item}
                            </button>
                          );
                        })}
                      </div>
                    </fieldset>

                    <div className="sm:col-span-2">
                      <Field id="message" label="Anything else" optional>
                        <textarea
                          id="message"
                          rows={4}
                          value={form.message}
                          onChange={update('message')}
                          placeholder="Guest count, stage size, colours, timings..."
                          className={`${inputBase} resize-none border-white/15 py-3`}
                        />
                      </Field>
                    </div>

                    <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                      <p className="text-sm text-mute">Opens WhatsApp with your details filled in.</p>
                      <button
                        type="submit"
                        className="group inline-flex items-center justify-center gap-3 rounded-full bg-marigold py-1.5 pl-6 pr-1.5 text-[15px] font-medium text-ink transition duration-300 ease-out hover:bg-marigold-soft active:scale-[0.98]"
                      >
                        Send enquiry
                        <span className="grid h-9 w-9 place-items-center rounded-full bg-ink/10 transition-transform duration-300 group-hover:scale-105">
                          <WhatsappLogo size={18} weight="bold" />
                        </span>
                      </button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
