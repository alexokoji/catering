import Image from "next/image";
import { images } from "@/lib/images";

const gallery = [
  { src: images.buffetSpread, alt: "Full Nigerian buffet spread at an event", span: "sm:col-span-2 sm:row-span-2" },
  { src: images.chefPlating, alt: "Chef plating a Nigerian dish" },
  { src: images.eventDecor, alt: "Elegant event catering table decor" },
  { src: images.smallChops, alt: "Tray of Nigerian small chops" },
  { src: images.platedFood, alt: "Beautifully plated jollof rice with grilled protein" },
  { src: images.suyaAlt, alt: "Suya skewers grilling over open flame" },
];

export default function Gallery() {
  return (
    <section id="gallery" className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <span className="text-sm font-bold uppercase tracking-[0.25em] text-ember">
          Gallery
        </span>
        <h2 className="mt-4 text-3xl font-extrabold text-ink sm:text-4xl">
          Moments We&apos;ve Catered
        </h2>
        <p className="mt-4 text-base leading-relaxed text-ink/70">
          A glimpse into the weddings, owambe parties, and events we&apos;ve
          had the honour of feeding.
        </p>
      </div>

      <div className="mt-14 grid grid-cols-2 auto-rows-[140px] gap-4 sm:grid-cols-4 sm:auto-rows-[180px]">
        {gallery.map((g) => (
          <div
            key={g.src}
            className={`relative overflow-hidden rounded-2xl shadow-sm ${g.span ?? ""}`}
          >
            <Image
              src={g.src}
              alt={g.alt}
              fill
              className="object-cover transition duration-500 hover:scale-105"
              sizes="(min-width: 640px) 25vw, 50vw"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
