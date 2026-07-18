export default function Nav() {
  return (
    <header className="border-b border-line">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <a href="#" className="font-display text-lg text-bone italic">
          The Closing Room
        </a>
        <a
          href="#pricing"
          className="rounded-full border border-line px-5 py-2 text-sm font-medium text-bone transition-colors hover:border-brass hover:text-brass"
        >
          Join
        </a>
      </div>
    </header>
  )
}
