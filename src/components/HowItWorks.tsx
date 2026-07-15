const steps = [
  {
    step: "01",
    title: "Tell Us About Your Event",
    desc: "Share your event date, guest count, location and budget through our contact form or a quick phone call.",
  },
  {
    step: "02",
    title: "Get a Custom Menu & Quote",
    desc: "We recommend dishes and packages that suit your occasion and put together a transparent quote for you.",
  },
  {
    step: "03",
    title: "We Cook & Serve, Fresh",
    desc: "Our chefs and service team arrive on time, cook fresh where needed, and serve your guests with care.",
  },
  {
    step: "04",
    title: "You Celebrate, Stress-Free",
    desc: "Sit back and enjoy your event while we handle the food, presentation, and clean-up.",
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-ink py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-bold uppercase tracking-[0.25em] text-gold-light">
            How It Works
          </span>
          <h2 className="mt-4 text-3xl font-extrabold text-cream sm:text-4xl">
            Booking Us Is Simple
          </h2>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <div key={s.step} className="relative">
              <span className="text-5xl font-extrabold text-cream/10">
                {s.step}
              </span>
              <h3 className="mt-2 text-lg font-bold text-cream">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-cream/65">
                {s.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
