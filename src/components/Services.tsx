import Image from "next/image";
import { images } from "@/lib/images";

const services = [
  {
    title: "Weddings & Traditional Engagements",
    desc: "Full-course wedding menus and traditional engagement (introduction) spreads, styled to match your aso-ebi and theme.",
    img: images.weddingSetup,
  },
  {
    title: "Owambe & Milestone Parties",
    desc: "Birthdays, house-warmings, chieftaincy and milestone celebrations catered with generous, crowd-pleasing spreads.",
    img: images.owambeParty,
  },
  {
    title: "Corporate & Office Events",
    desc: "Business breakfasts, conferences, product launches and staff-appreciation lunches served on time, every time.",
    img: images.buffetTable,
  },
  {
    title: "Burial & Remembrance Ceremonies",
    desc: "Dignified, well-organised catering for burial and memorial services, handled with care and professionalism.",
    img: images.eventTable,
  },
  {
    title: "Private Chef & Small Gatherings",
    desc: "Intimate dinners, small chops for house parties, and private chef services for family occasions.",
    img: images.buffetServing,
  },
  {
    title: "Small Chops & Cocktail Catering",
    desc: "Spring rolls, puff-puff, samosa, chicken wings and more — perfectly fried and passed around hot.",
    img: images.smallChops,
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-forest/5 py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-bold uppercase tracking-[0.25em] text-ember">
            What We Do
          </span>
          <h2 className="mt-4 text-3xl font-extrabold text-ink sm:text-4xl">
            Catering Services for Every Nigerian Occasion
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink/70">
            Whatever the celebration, we tailor the menu, presentation, and
            service style to fit your event and guests.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.title}
              className="group overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-black/5 transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="relative h-52 w-full overflow-hidden">
                <Image
                  src={service.img}
                  alt={service.title}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold text-ink">{service.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/70">
                  {service.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
