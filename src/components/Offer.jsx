const ITEMS = [
  {
    title: 'Weekly live coaching calls',
    body: 'Group coaching every week on objection handling, discovery, and closing frameworks. Bring your toughest deal, leave with a plan.',
  },
  {
    title: 'Real call reviews',
    body: 'Post your sales calls and get them broken down line by line — what top closers would have said, on your actual conversations.',
  },
  {
    title: 'The full training library',
    body: 'Every framework, script, and recorded session in one place, organized so you can find the answer mid-deal.',
  },
  {
    title: 'A room full of closers',
    body: 'Daily conversation with people selling high-ticket right now. Share what works, steal what works better.',
  },
  {
    title: 'Accountability that sticks',
    body: 'Weekly targets, public check-ins, and a community that notices when you go quiet.',
  },
  {
    title: 'Direct access to coaches',
    body: 'Ask questions any day of the week and get answers from coaches who close deals for a living.',
  },
]

export default function Offer() {
  return (
    <section id="inside" className="border-b border-line">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 sm:py-24 lg:grid-cols-[280px_1fr] lg:gap-20">
        <div className="lg:sticky lg:top-12 lg:self-start">
          <p className="text-xs font-semibold tracking-[0.25em] text-brass uppercase">
            What&rsquo;s inside
          </p>
          <h2 className="font-display mt-4 text-3xl font-light text-bone sm:text-4xl">
            One membership.
            <br />
            <em>Everything you need.</em>
          </h2>
        </div>
        <ol>
          {ITEMS.map((item, i) => (
            <li
              key={item.title}
              className="grid gap-2 border-t border-line py-7 first:border-t-0 first:pt-0 sm:grid-cols-[64px_1fr] sm:gap-6"
            >
              <span className="font-display text-sm text-brass italic">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div>
                <h3 className="text-lg font-semibold text-bone">{item.title}</h3>
                <p className="mt-2 max-w-lg leading-relaxed text-muted">{item.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
