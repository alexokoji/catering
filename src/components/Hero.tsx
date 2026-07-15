import Image from "next/image";
import { images } from "@/lib/images";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-ink">
      <Image
        src={images.hero}
        alt="Steaming platter of Nigerian jollof rice prepared for an event"
        fill
        priority
        className="object-cover opacity-60"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/20" />

      <div className="relative mx-auto flex max-w-7xl flex-col items-start px-6 pb-24 pt-28 lg:px-8 lg:pb-36 lg:pt-40">
        <span className="rounded-full border border-gold/60 bg-black/20 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.25em] text-gold-light">
          Lagos, Nigeria — Serving events nationwide
        </span>

        <h1 className="mt-6 max-w-3xl text-4xl font-extrabold leading-tight text-cream sm:text-5xl lg:text-6xl">
          Authentic Nigerian Flavours, Served with Excellence
        </h1>

        <p className="mt-6 max-w-xl text-lg leading-relaxed text-cream/85">
          From owambe parties and weddings to corporate events and intimate
          dinners, Adùn Delights Catering brings rich, authentic Nigerian and
          pan-African cuisine to your table — cooked fresh, plated
          beautifully, served with heart.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <a
            href="#contact"
            className="rounded-full bg-ember px-8 py-3.5 text-center text-sm font-bold text-cream shadow-lg shadow-ember/30 transition hover:bg-ember-dark"
          >
            Request a Quote
          </a>
          <a
            href="#menu"
            className="rounded-full border border-cream/40 bg-white/5 px-8 py-3.5 text-center text-sm font-bold text-cream backdrop-blur transition hover:bg-white/15"
          >
            View Our Menu
          </a>
        </div>

        <dl className="mt-16 grid w-full max-w-2xl grid-cols-3 gap-6 border-t border-cream/20 pt-8">
          {[
            ["10+", "Years catering"],
            ["800+", "Events served"],
            ["100%", "Nigerian-owned"],
          ].map(([value, label]) => (
            <div key={label}>
              <dt className="text-2xl font-extrabold text-gold-light sm:text-3xl">
                {value}
              </dt>
              <dd className="mt-1 text-xs font-medium uppercase tracking-wide text-cream/70">
                {label}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
