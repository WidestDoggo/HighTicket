import PricingCard from './PricingCard.jsx'
import { MONTHLY_CHECKOUT_URL, LIFETIME_CHECKOUT_URL } from '../config.js'

export default function Pricing() {
  return (
    <section id="pricing" className="border-t border-zinc-900 bg-zinc-950 py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Pick how you join
          </h2>
          <p className="mt-4 text-lg text-zinc-400">
            Same community, same coaching, same access. Pay monthly or once —
            checkout runs through Whop and your Discord invite is instant.
          </p>
        </div>
        <div className="mx-auto mt-14 grid max-w-3xl gap-8 md:grid-cols-2">
          <PricingCard
            tierName="Monthly"
            price="$97"
            billingLabel="per month"
            features={[
              'Full access to every channel',
              'Weekly live coaching calls',
              'Call review submissions',
              'Complete training library',
              'Cancel anytime',
            ]}
            checkoutUrl={MONTHLY_CHECKOUT_URL}
          />
          <PricingCard
            tierName="Lifetime"
            price="$997"
            billingLabel="one-time"
            features={[
              'Everything in Monthly',
              'Pay once, never again',
              'All future content included',
              'Lifetime member role',
              'Priority call reviews',
            ]}
            checkoutUrl={LIFETIME_CHECKOUT_URL}
            highlighted
          />
        </div>
      </div>
    </section>
  )
}
