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
    <section className="border-t border-zinc-900 bg-zinc-950 py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-6">
        <h2 className="text-center text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          Questions, answered
        </h2>
        <div className="mt-12 divide-y divide-zinc-800 rounded-2xl border border-zinc-800 bg-zinc-900/50">
          {QUESTIONS.map((item) => (
            <details key={item.q} className="group px-6 py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold text-white [&::-webkit-details-marker]:hidden">
                {item.q}
                <span
                  className="text-xl leading-none text-amber-400 transition-transform group-open:rotate-45"
                  aria-hidden="true"
                >
                  +
                </span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
