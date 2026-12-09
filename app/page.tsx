export default function Home() {
  return (
    <main className="min-h-screen bg-neutral-950 text-white">
      <section className="relative min-h-screen overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#3b2b16,transparent_45%),linear-gradient(#080808,#15110b)]" />
        <div className="relative z-10 mx-auto flex min-h-screen max-w-6xl items-center px-6 py-20">
          <div className="w-full rounded-3xl border border-white/15 bg-white/10 p-8 shadow-2xl backdrop-blur-xl md:p-12">
            <p className="mb-3 text-sm uppercase tracking-[0.35em] text-amber-300">
              Hussaini Kameti
            </p>
            <h1 className="text-4xl font-semibold tracking-tight md:text-6xl">
              Khidmat, Amanat aur Imandari
            </h1>
            <p className="mt-5 max-w-2xl text-white/70">
              Committee functions, chanda, expenses and member requests — managed
              securely in one place.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a className="rounded-full bg-amber-300 px-6 py-3 font-medium text-black" href="/chanda">
                Chanda
              </a>
              <a className="rounded-full border border-white/20 bg-white/10 px-6 py-3" href="/functions">
                Functions
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
