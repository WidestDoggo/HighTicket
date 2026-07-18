const QUESTIONS = [
  {
    q: 'How much does it cost?',
    a: 'Two options: $97 per month, or $997 once for lifetime access. Both unlock the exact same community and coaching — the only difference is how you pay.',
  },
  {
    q: 'What happens right after I pay?',
    a: 'Checkout runs through Whop. The moment payment clears, Whop sends you a Discord invite and assigns your member role automatically. You are in the channels within a minute or two.',
  },
  {
    q: 'Can I cancel the monthly plan?',
    a: 'Yes, anytime, from your Whop account in two clicks. You keep access until the end of the billing period you already paid for, and you can rejoin whenever you want.',
  },
  {
    q: 'Is there a refund policy?',
    a: 'Monthly plans can simply be cancelled — you will never be billed again. Lifetime purchases are refundable within 14 days if you have joined the calls and it is not for you.',
  },
  {
    q: 'Do I need Discord experience?',
    a: 'No. If you can use a group chat, you can use Discord. There is a start-here channel that walks you through the whole server in five minutes.',
  },
  {
    q: 'Who is this for?',
    a: 'Closers, setters, and founders selling high-ticket offers — coaching, agencies, B2B services. If you take sales calls and want to close more of them, it is for you.',
  },
]

export default function Faq() {
  return (
    <section className="border-b border-line">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 sm:py-24 lg:grid-cols-[280px_1fr] lg:gap-20">
        <div className="lg:sticky lg:top-12 lg:self-start">
          <p className="text-xs font-semibold tracking-[0.25em] text-brass uppercase">
            FAQ
          </p>
          <h2 className="font-display mt-4 text-3xl font-light text-bone sm:text-4xl">
            Questions, <em>answered.</em>
          </h2>
        </div>
        <div>
          {QUESTIONS.map((item) => (
            <details key={item.q} className="group border-t border-line py-6 first:border-t-0 first:pt-0">
              <summary className="flex cursor-pointer list-none items-baseline justify-between gap-6 text-lg font-semibold text-bone [&::-webkit-details-marker]:hidden">
                {item.q}
                <span
                  className="font-display text-xl text-brass italic transition-transform group-open:rotate-45"
                  aria-hidden="true"
                >
                  +
                </span>
              </summary>
              <p className="mt-4 max-w-xl leading-relaxed text-muted">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
