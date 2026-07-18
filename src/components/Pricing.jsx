import PricingCard from './PricingCard.jsx'
import { MONTHLY_CHECKOUT_URL, LIFETIME_CHECKOUT_URL } from '../config.js'

export default function Pricing() {
  return (
    <section id="pricing" className="border-b border-line">
      <div className="mx-auto max-w-6xl px-6 py-16 sm:py-24">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.25em] text-brass uppercase">
            Membership
          </p>
          <h2 className="font-display mt-4 text-3xl font-light text-bone sm:text-4xl">
            Pick how you join
          </h2>
          <p className="mt-4 leading-relaxed text-muted">
            Same community, same coaching, same access — pay monthly or once.
            Checkout runs through Whop and your Discord invite is instant.
          </p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:gap-8">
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
