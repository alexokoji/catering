import Image from "next/image";
import { images } from "@/lib/images";

const menuCategories = [
  {
    name: "Rice & Swallow",
    items: [
      "Party Jollof Rice",
      "Native Jollof (Ofada-style)",
      "Fried Rice with Mixed Vegetables",
      "Coconut Rice",
      "Pounded Yam, Eba, Amala & Fufu",
      "Semo with Assorted Meat",
    ],
  },
  {
    name: "Soups & Stews",
    items: [
      "Egusi Soup",
      "Efo Riro",
      "Banga Soup",
      "Ogbono Soup",
      "Ofada Stew",
      "Pepper Soup (Goat / Fish)",
    ],
  },
  {
    name: "Proteins & Grills",
    items: [
      "Suya (Beef, Chicken, Ram)",
      "Grilled Chicken & Turkey",
      "Peppered Gizzard",
      "Fried Fish & Croaker",
      "Asun (Spicy Grilled Goat Meat)",
      "Beef & Cow Leg Stew",
    ],
  },
  {
    name: "Small Chops & Sides",
    items: [
      "Puff-Puff & Chin Chin",
      "Spring Rolls & Samosa",
      "Fried & Dodo Plantain",
      "Moi Moi",
      "Meat Pie & Sausage Rolls",
      "Nigerian Salad",
    ],
  },
];

export default function Menu() {
  return (
    <section id="menu" className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
      <div className="grid gap-14 lg:grid-cols-2 lg:items-start">
        <div>
          <span className="text-sm font-bold uppercase tracking-[0.25em] text-ember">
            Our Menu
          </span>
          <h2 className="mt-4 text-3xl font-extrabold text-ink sm:text-4xl">
            A Taste of Nigeria, Made to Order
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-ink/70">
            Every menu is fully customisable to your event, budget, and guest
            count — from an intimate family dinner to a 500-guest owambe.
            Here&apos;s a sample of the dishes our guests love most.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2">
            {menuCategories.map((cat) => (
              <div key={cat.name}>
                <h3 className="border-b-2 border-gold pb-2 text-base font-bold uppercase tracking-wide text-forest">
                  {cat.name}
                </h3>
                <ul className="mt-4 space-y-2">
                  {cat.items.map((item) => (
                    <li
                      key={item}
                      className="text-sm text-ink/80 before:mr-2 before:text-ember before:content-['—']"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <a
            href="#contact"
            className="mt-10 inline-block rounded-full bg-forest px-8 py-3.5 text-sm font-bold text-cream shadow-sm transition hover:bg-forest/90"
          >
            Ask About Custom Menus
          </a>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="relative col-span-2 aspect-[16/10] overflow-hidden rounded-2xl shadow-md">
            <Image
              src={images.jollof}
              alt="Party jollof rice with grilled chicken and plantain"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </div>
          <div className="relative aspect-square overflow-hidden rounded-2xl shadow-md">
            <Image
              src={images.suya}
              alt="Skewered Nigerian suya on the grill"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 25vw, 50vw"
            />
          </div>
          <div className="relative aspect-square overflow-hidden rounded-2xl shadow-md">
            <Image
              src={images.ricePlate}
              alt="Plated Nigerian rice dish with stew"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 25vw, 50vw"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
