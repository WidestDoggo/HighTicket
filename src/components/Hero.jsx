export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(251,191,36,0.12),transparent_60%)]"
        aria-hidden="true"
      />
      <div className="relative mx-auto flex max-w-4xl flex-col items-center px-6 pt-28 pb-24 text-center sm:pt-36 sm:pb-32">
        <span className="mb-6 rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-1.5 text-xs font-semibold tracking-widest text-amber-300 uppercase">
          Private Discord Community
        </span>
        <h1 className="text-4xl leading-tight font-extrabold tracking-tight text-white sm:text-6xl">
          Close bigger deals.
          <br />
          <span className="text-amber-400">Every single week.</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-zinc-400 sm:text-xl">
          The Closing Room is a private community of high-ticket closers with
          live coaching, real call reviews, and a proven playbook — inside
          Discord, working for you every day.
        </p>
        <a
          href="#pricing"
          className="mt-10 rounded-xl bg-amber-400 px-8 py-4 text-lg font-bold text-zinc-950 shadow-lg shadow-amber-400/25 transition hover:bg-amber-300"
        >
          Join The Closing Room
        </a>
        <p className="mt-4 text-sm text-zinc-500">
          Instant access after checkout · Cancel monthly anytime
        </p>
      </div>
    </section>
  )
}
