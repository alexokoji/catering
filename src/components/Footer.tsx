export default function Footer() {
  return (
    <footer className="bg-ink py-12">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 border-b border-cream/10 pb-10 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xl font-extrabold text-cream">Adùn</span>
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-gold-light">
                Delights Catering
              </span>
            </div>
            <p className="mt-3 max-w-sm text-sm text-cream/60">
              Authentic Nigerian catering for weddings, owambe parties,
              corporate events and private dining — served with excellence.
            </p>
          </div>

          <div className="flex gap-4">
            {["Instagram", "Facebook", "WhatsApp"].map((s) => (
              <a
                key={s}
                href="#"
                className="rounded-full border border-cream/20 px-4 py-2 text-xs font-semibold text-cream/80 transition hover:border-gold hover:text-gold-light"
              >
                {s}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-4 text-xs text-cream/50 sm:flex-row">
          <p>© {new Date().getFullYear()} Adùn Delights Catering. All rights reserved.</p>
          <p>Proudly Nigerian-owned · Lagos, Nigeria</p>
        </div>
      </div>
    </footer>
  );
}
