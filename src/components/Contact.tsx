import Image from "next/image";
import { images } from "@/lib/images";

export default function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden py-24">
      <Image
        src={images.buffetServing}
        alt="Caterers serving food at a Nigerian event"
        fill
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-ink/85" />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <span className="text-sm font-bold uppercase tracking-[0.25em] text-gold-light">
            Let&apos;s Cater Your Event
          </span>
          <h2 className="mt-4 text-3xl font-extrabold text-cream sm:text-4xl">
            Ready to Give Your Guests a Meal to Remember?
          </h2>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-cream/75">
            Tell us about your event and we&apos;ll get back to you within 24
            hours with a custom menu and quote.
          </p>

          <div className="mt-10 space-y-5">
            <div className="flex items-center gap-4">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-ember/20 text-gold-light">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
                </svg>
              </span>
              <div>
                <div className="text-xs uppercase tracking-wide text-cream/60">Call / WhatsApp</div>
                <div className="text-base font-semibold text-cream">+234 803 123 4567</div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-ember/20 text-gold-light">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 4h16v16H4z" />
                  <path d="M22 6l-10 7L2 6" />
                </svg>
              </span>
              <div>
                <div className="text-xs uppercase tracking-wide text-cream/60">Email</div>
                <div className="text-base font-semibold text-cream">hello@adundelights.ng</div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-ember/20 text-gold-light">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </span>
              <div>
                <div className="text-xs uppercase tracking-wide text-cream/60">Based in</div>
                <div className="text-base font-semibold text-cream">Lekki, Lagos, Nigeria</div>
              </div>
            </div>
          </div>
        </div>

        <form className="rounded-2xl bg-cream p-8 shadow-xl">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label className="text-xs font-bold uppercase tracking-wide text-ink/60">
                Full Name
              </label>
              <input
                type="text"
                name="name"
                required
                className="mt-2 w-full rounded-lg border border-black/10 bg-white px-4 py-2.5 text-sm text-ink outline-none ring-ember focus:ring-2"
                placeholder="Your name"
              />
            </div>
            <div>
              <label className="text-xs font-bold uppercase tracking-wide text-ink/60">
                Phone Number
              </label>
              <input
                type="tel"
                name="phone"
                required
                className="mt-2 w-full rounded-lg border border-black/10 bg-white px-4 py-2.5 text-sm text-ink outline-none ring-ember focus:ring-2"
                placeholder="080X XXX XXXX"
              />
            </div>
          </div>

          <div className="mt-5">
            <label className="text-xs font-bold uppercase tracking-wide text-ink/60">
              Event Type
            </label>
            <select
              name="eventType"
              className="mt-2 w-full rounded-lg border border-black/10 bg-white px-4 py-2.5 text-sm text-ink outline-none ring-ember focus:ring-2"
              defaultValue="Wedding"
            >
              <option>Wedding / Traditional Engagement</option>
              <option>Owambe / Birthday Party</option>
              <option>Corporate Event</option>
              <option>Burial / Remembrance</option>
              <option>Private Dinner</option>
              <option>Other</option>
            </select>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label className="text-xs font-bold uppercase tracking-wide text-ink/60">
                Event Date
              </label>
              <input
                type="date"
                name="date"
                className="mt-2 w-full rounded-lg border border-black/10 bg-white px-4 py-2.5 text-sm text-ink outline-none ring-ember focus:ring-2"
              />
            </div>
            <div>
              <label className="text-xs font-bold uppercase tracking-wide text-ink/60">
                Guest Count
              </label>
              <input
                type="number"
                name="guests"
                min={1}
                className="mt-2 w-full rounded-lg border border-black/10 bg-white px-4 py-2.5 text-sm text-ink outline-none ring-ember focus:ring-2"
                placeholder="e.g. 150"
              />
            </div>
          </div>

          <div className="mt-5">
            <label className="text-xs font-bold uppercase tracking-wide text-ink/60">
              Message
            </label>
            <textarea
              name="message"
              rows={3}
              className="mt-2 w-full rounded-lg border border-black/10 bg-white px-4 py-2.5 text-sm text-ink outline-none ring-ember focus:ring-2"
              placeholder="Tell us more about your event..."
            />
          </div>

          <button
            type="submit"
            className="mt-6 w-full rounded-full bg-ember px-6 py-3.5 text-sm font-bold text-cream shadow-sm transition hover:bg-ember-dark"
          >
            Send Request
          </button>
        </form>
      </div>
    </section>
  );
}
