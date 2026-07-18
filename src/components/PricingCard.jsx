export default function PricingCard({
  tierName,
  price,
  billingLabel,
  features,
  checkoutUrl,
  highlighted = false,
}) {
  const hasUrl = Boolean(checkoutUrl)

  const button = hasUrl ? (
    <a
      href={checkoutUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`mt-10 block px-6 py-4 text-center text-base font-semibold transition-colors ${
        highlighted
          ? 'bg-ink text-bone hover:bg-black'
          : 'bg-bone text-ink hover:bg-white'
      }`}
    >
      Join {tierName}
    </a>
  ) : (
    <button
      type="button"
      disabled
      title="Checkout opens soon"
      className={`mt-10 block w-full cursor-not-allowed border px-6 py-4 text-base font-semibold ${
        highlighted ? 'border-ink/30 text-ink/40' : 'border-line text-muted/60'
      }`}
    >
      Coming soon
    </button>
  )

  return (
    <div
      className={`flex flex-col p-8 sm:p-10 ${
        highlighted ? 'bg-bone text-ink' : 'border border-line bg-panel text-bone'
      }`}
    >
      <div className="flex items-baseline justify-between">
        <h3 className="text-xs font-semibold tracking-[0.25em] uppercase">
          {tierName}
        </h3>
        {highlighted && (
          <span className="font-display text-sm italic">Best value</span>
        )}
      </div>
      <div className="mt-6 flex items-baseline gap-3">
        <span className="font-display text-6xl font-light tracking-tight">
          {price}
        </span>
        <span className={highlighted ? 'text-ink/60' : 'text-muted'}>
          {billingLabel}
        </span>
      </div>
      <ul
        className={`mt-8 flex-1 space-y-3 border-t pt-8 text-[15px] ${
          highlighted ? 'border-ink/15 text-ink/80' : 'border-line text-muted'
        }`}
      >
        {features.map((feature) => (
          <li key={feature} className="flex items-baseline gap-3">
            <span
              className={`font-display italic ${highlighted ? 'text-ink/50' : 'text-brass'}`}
              aria-hidden="true"
            >
              —
            </span>
            {feature}
          </li>
        ))}
      </ul>
      {button}
    </div>
  )
}
