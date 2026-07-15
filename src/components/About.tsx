import Image from "next/image";
import { images } from "@/lib/images";

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
      <div className="grid items-center gap-14 lg:grid-cols-2">
        <div className="relative">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl shadow-xl">
            <Image
              src={images.chef}
              alt="Nigerian chef preparing a catering dish"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 40vw, 90vw"
            />
          </div>
          <div className="absolute -bottom-8 -right-6 hidden aspect-square w-40 overflow-hidden rounded-2xl border-4 border-cream shadow-xl sm:block">
            <Image
              src={images.smallChops}
              alt="Assorted Nigerian small chops"
              fill
              className="object-cover"
              sizes="200px"
            />
          </div>
        </div>

        <div>
          <span className="text-sm font-bold uppercase tracking-[0.25em] text-ember">
            Our Story
          </span>
          <h2 className="mt-4 text-3xl font-extrabold text-ink sm:text-4xl">
            Rooted in Nigerian Tradition, Perfected for Every Occasion
          </h2>
          <p className="mt-6 text-base leading-relaxed text-ink/75">
            Adùn Delights Catering was born out of a love for the bold,
            comforting flavours of home — smoky suya, slow-simmered jollof,
            rich egusi, and perfectly fried plantain. What started as
            small family gatherings in Lagos has grown into a full-service
            catering company trusted for weddings, owambe celebrations,
            burial ceremonies, corporate functions, and everyday private
            dining across Nigeria.
          </p>
          <p className="mt-4 text-base leading-relaxed text-ink/75">
            Every dish is prepared by experienced Nigerian chefs using fresh,
            locally sourced ingredients — because great catering isn&apos;t
            just about feeding people, it&apos;s about honouring culture and
            celebrating with them.
          </p>

          <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {[
              "Locally sourced ingredients",
              "Experienced Nigerian chefs",
              "Custom menus for any budget",
              "On-site cooking & service staff",
            ].map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-forest text-cream">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <span className="text-sm font-medium text-ink/80">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
