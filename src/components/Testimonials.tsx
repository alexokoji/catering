const testimonials = [
  {
    quote:
      "Adùn Delights catered our traditional engagement and the jollof rice was the talk of the whole event! Guests kept asking for more. Professional from start to finish.",
    name: "Chiamaka O.",
    role: "Bride, Lagos",
  },
  {
    quote:
      "We used them for our company's end-of-year party — over 300 staff served hot, fresh food with no delays. Will definitely book again next year.",
    name: "Tunde A.",
    role: "HR Manager, Lekki",
  },
  {
    quote:
      "The small chops and suya at my daughter's birthday were finished in minutes. Everything was well seasoned, exactly like home cooking but better presented.",
    name: "Funmilayo B.",
    role: "Client, Ikeja",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-forest/5 py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-bold uppercase tracking-[0.25em] text-ember">
            Testimonials
          </span>
          <h2 className="mt-4 text-3xl font-extrabold text-ink sm:text-4xl">
            What Our Clients Say
          </h2>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="flex flex-col rounded-2xl bg-white p-8 shadow-sm ring-1 ring-black/5"
            >
              <div className="flex gap-1 text-gold" aria-hidden>
                {Array.from({ length: 5 }).map((_, i) => (
                  <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14l-5-4.87 6.91-1.01L12 2z" />
                  </svg>
                ))}
              </div>
              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-ink/80">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6 border-t border-black/5 pt-4">
                <div className="text-sm font-bold text-ink">{t.name}</div>
                <div className="text-xs text-ink/60">{t.role}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
