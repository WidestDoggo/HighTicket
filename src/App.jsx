import Hero from './components/Hero.jsx'
import Offer from './components/Offer.jsx'
import Pricing from './components/Pricing.jsx'
import Faq from './components/Faq.jsx'

export default function App() {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100 antialiased">
      <Hero />
      <Offer />
      <Pricing />
      <Faq />
    </main>
  )
}
