import { MONTHLY_CHECKOUT_URL, LIFETIME_CHECKOUT_URL } from '../config.js'

function CtaButton({ label, sublabel, url, highlighted = false }) {
  const base =
    'flex w-full flex-col items-center rounded-xl px-8 py-4 text-center transition sm:w-auto'
  if (!url) {
    return (
      <button
        type="button"
        disabled
        title="Checkout opens soon"
        className={`${base} cursor-not-allowed bg-zinc-800 text-zinc-500`}
      >
        <span className="text-base font-bold">{label}</span>
        <span className="text-xs">Coming soon</span>
      </button>
    )
  }
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={`${base} ${
        highlighted
          ? 'bg-amber-400 text-zinc-950 shadow-lg shadow-amber-400/25 hover:bg-amber-300'
          : 'bg-zinc-100 text-zinc-950 hover:bg-white'
      }`}
    >
      <span className="text-base font-bold">{label}</span>
      <span className="text-xs opacity-70">{sublabel}</span>
    </a>
  )
}

export default function ClosingCta() {
  return (
    <section className="relative overflow-hidden border-t border-zinc-900">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(251,191,36,0.1),transparent_60%)]"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-3xl px-6 py-20 text-center sm:py-28">
        <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
          Your next deal is waiting.
          <br />
          <span className="text-amber-400">Walk in ready to close it.</span>
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-lg text-zinc-400">
          Join The Closing Room today — live coaching, call reviews, and a
          community of closers, all inside Discord the minute you check out.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <CtaButton
            label="Join Monthly — $97/mo"
            sublabel="Cancel anytime"
            url={MONTHLY_CHECKOUT_URL}
          />
          <CtaButton
            label="Go Lifetime — $997"
            sublabel="One payment, permanent access"
            url={LIFETIME_CHECKOUT_URL}
            highlighted
          />
        </div>
      </div>
      <footer className="relative border-t border-zinc-900 py-8 text-center text-xs text-zinc-600">
        © {new Date().getFullYear()} The Closing Room. Payments and access are
        handled securely by Whop.
      </footer>
    </section>
  )
}
