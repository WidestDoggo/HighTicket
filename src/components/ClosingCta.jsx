import { MONTHLY_CHECKOUT_URL, LIFETIME_CHECKOUT_URL } from '../config.js'

function CtaButton({ label, sublabel, url, highlighted = false }) {
  if (!url) {
    return (
      <button
        type="button"
        disabled
        title="Checkout opens soon"
        className="flex w-full cursor-not-allowed flex-col items-center border border-line px-8 py-4 text-muted/60 sm:w-auto"
      >
        <span className="text-base font-semibold">{label}</span>
        <span className="text-xs">Coming soon</span>
      </button>
    )
  }
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={`flex w-full flex-col items-center px-8 py-4 transition-colors sm:w-auto ${
        highlighted
          ? 'bg-bone text-ink hover:bg-white'
          : 'border border-line text-bone hover:border-brass hover:text-brass'
      }`}
    >
      <span className="text-base font-semibold">{label}</span>
      <span className="text-xs opacity-70">{sublabel}</span>
    </a>
  )
}

export default function ClosingCta() {
  return (
    <section>
      <div className="mx-auto max-w-4xl px-6 py-20 text-center sm:py-28">
        <p className="text-xs font-semibold tracking-[0.25em] text-brass uppercase">
          The Closing Room
        </p>
        <h2 className="font-display mt-6 text-4xl leading-[1.1] font-light tracking-tight text-bone sm:text-6xl">
          Your next deal is waiting.
          <br />
          <em className="text-brass">Walk in ready to close it.</em>
        </h2>
        <p className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-muted">
          Live coaching, call reviews, and a community of closers — all inside
          Discord the minute you check out.
        </p>
        <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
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
      <footer className="border-t border-line py-8 text-center text-xs text-muted">
        © {new Date().getFullYear()} The Closing Room. Payments and access are
        handled securely by Whop.
      </footer>
    </section>
  )
}
