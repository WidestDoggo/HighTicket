const META = [
  ['Live coaching', 'every week'],
  ['Call reviews', 'every day'],
  ['Discord access', 'instant'],
]

export default function Hero() {
  return (
    <section className="border-b border-line">
      <div className="mx-auto grid max-w-6xl gap-14 px-6 pt-20 pb-16 sm:pt-28 sm:pb-24 lg:grid-cols-[1fr_240px] lg:gap-20">
        <div>
          <p className="text-xs font-semibold tracking-[0.25em] text-brass uppercase">
            A private community for high-ticket closers
          </p>
          <h1 className="font-display mt-6 text-5xl leading-[1.05] font-light tracking-tight text-bone sm:text-7xl">
            Close bigger deals,
            <br />
            <em className="font-normal text-brass">more often.</em>
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted">
            Live coaching, real call reviews, and a proven playbook — with the
            closers who use it every day. All inside one Discord server.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-6">
            <a
              href="#pricing"
              className="rounded-none bg-bone px-8 py-4 text-base font-semibold text-ink transition-colors hover:bg-white"
            >
              Join The Closing Room
            </a>
            <a
              href="#inside"
              className="text-sm font-medium text-muted underline decoration-line underline-offset-4 transition-colors hover:text-bone"
            >
              See what&rsquo;s inside
            </a>
          </div>
        </div>
        <ul className="flex flex-row gap-10 lg:flex-col lg:justify-end lg:gap-8 lg:border-l lg:border-line lg:pl-8">
          {META.map(([label, value]) => (
            <li key={label}>
              <p className="text-xs tracking-[0.15em] text-muted uppercase">{label}</p>
              <p className="font-display mt-1 text-xl text-bone italic">{value}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
