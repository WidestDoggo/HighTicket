export default function PricingCard({
  tierName,
  price,
  billingLabel,
  features,
  checkoutUrl,
  highlighted = false,
}) {
  const hasUrl = Boolean(checkoutUrl)

  return (
    <div
      className={`flex flex-col rounded-2xl border p-8 ${
        highlighted
          ? 'border-amber-400/60 bg-zinc-900 shadow-xl shadow-amber-400/10'
          : 'border-zinc-800 bg-zinc-900/50'
      }`}
    >
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-bold text-white">{tierName}</h3>
        {highlighted && (
          <span className="rounded-full bg-amber-400/15 px-3 py-1 text-xs font-semibold text-amber-300">
            Best value
          </span>
        )}
      </div>
      <div className="mt-4 flex items-baseline gap-2">
        <span className="text-5xl font-extrabold tracking-tight text-white">
          {price}
        </span>
        <span className="text-sm text-zinc-400">{billingLabel}</span>
      </div>
      <ul className="mt-8 flex-1 space-y-3">
        {features.map((feature) => (
          <li key={feature} className="flex items-start gap-3 text-sm text-zinc-300">
            <svg
              className="mt-0.5 h-4 w-4 shrink-0 text-amber-400"
              viewBox="0 0 20 20"
              fill="currentColor"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z"
                clipRule="evenodd"
              />
            </svg>
            {feature}
          </li>
        ))}
      </ul>
      {hasUrl ? (
        <a
          href={checkoutUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`mt-8 rounded-xl px-6 py-4 text-center text-base font-bold transition ${
            highlighted
              ? 'bg-amber-400 text-zinc-950 hover:bg-amber-300'
              : 'bg-zinc-100 text-zinc-950 hover:bg-white'
          }`}
        >
          Join {tierName}
        </a>
      ) : (
        <button
          type="button"
          disabled
          title="Checkout opens soon"
          className="mt-8 cursor-not-allowed rounded-xl bg-zinc-800 px-6 py-4 text-base font-bold text-zinc-500"
        >
          Coming soon
        </button>
      )}
    </div>
  )
}
