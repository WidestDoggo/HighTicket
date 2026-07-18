const ITEMS = [
  {
    title: 'Weekly live coaching calls',
    body: 'Group coaching every week on objection handling, discovery, and closing frameworks — bring your toughest deals and leave with a plan.',
  },
  {
    title: 'Real call reviews',
    body: 'Post your sales calls and get them broken down line by line. Hear what top closers would have said instead, on your actual conversations.',
  },
  {
    title: 'The full training library',
    body: 'Every framework, script, and recorded session in one place. Discovery to close, organized so you can find the answer mid-deal.',
  },
  {
    title: 'A room full of closers',
    body: 'Daily conversation with people selling high-ticket right now. Share what is working, steal what works for others, stay sharp.',
  },
  {
    title: 'Accountability that sticks',
    body: 'Weekly targets, public check-ins, and a community that notices when you go quiet. Momentum is the product.',
  },
  {
    title: 'Direct access to coaches',
    body: 'Ask questions in the channels any day of the week and get answers from coaches who close deals for a living.',
  },
]

export default function Offer() {
  return (
    <section className="border-t border-zinc-900 bg-zinc-950 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Everything inside the Discord
          </h2>
          <p className="mt-4 text-lg text-zinc-400">
            One membership. Every tool you need to close high-ticket, and the
            people who will hold you to it.
          </p>
        </div>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ITEMS.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 transition hover:border-amber-400/40"
            >
              <h3 className="text-lg font-bold text-white">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
