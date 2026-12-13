import { Check } from 'lucide-react';
import { Reveal } from '../hooks/useReveal';

const priceGroups = [
  {
    category: 'Hair',
    items: [
      { name: 'Signature Blowout', price: '$75' },
      { name: 'Cut & Style', price: '$95' },
      { name: 'Full Balayage', price: '$185' },
      { name: 'Root Color & Gloss', price: '$140' },
      { name: 'Keratin Smoothing', price: '$240' },
    ],
  },
  {
    category: 'Skin & Makeup',
    items: [
      { name: 'ÉLAN Glow Facial', price: '$95' },
      { name: '24k Gold Ritual Facial', price: '$150' },
      { name: 'Enzyme Resurfacing Peel', price: '$120' },
      { name: 'Evening Makeup Artistry', price: '$85' },
      { name: 'Bridal Makeup & Trial', price: '$220' },
    ],
  },
  {
    category: 'Nails',
    items: [
      { name: 'Classic Manicure', price: '$55' },
      { name: 'Gel Manicure', price: '$75' },
      { name: 'Structured Gel Extensions', price: '$105' },
      { name: 'Classic Pedicure', price: '$70' },
      { name: 'Luxury Spa Pedicure', price: '$95' },
    ],
  },
] as const;

export default function Pricing() {
  return (
    <section id="pricing" className="bg-espresso-800 py-24 text-ivory-100 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow !text-champagne-300">The Menu</p>
          <h2 className="mt-4 font-serif text-4xl leading-tight text-ivory-50 sm:text-5xl">
            Pricing, <span className="italic text-champagne-300">simply stated</span>
          </h2>
          <p className="mt-5 text-sm font-light leading-relaxed text-ivory-200/80">
            All prices shown are illustrative examples for this fictional studio and do not represent
            real rates. Every service begins with a consultation and a firm quote before we begin.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-12 lg:grid-cols-3">
          {priceGroups.map((group, gi) => (
            <Reveal key={group.category} delay={gi * 120}>
              <div className="border border-ivory-100/10 bg-espresso-700/50 p-8 transition-colors duration-500 hover:border-champagne-400/40">
                <h3 className="font-serif text-2xl text-champagne-300">{group.category}</h3>
                <div className="mt-1 h-px w-12 bg-champagne-400/60" aria-hidden="true" />
                <ul className="mt-7 space-y-5">
                  {group.items.map((item) => (
                    <li key={item.name} className="group flex items-baseline gap-3">
                      <Check
                        size={14}
                        strokeWidth={2}
                        aria-hidden="true"
                        className="shrink-0 self-center text-champagne-400"
                      />
                      <span className="text-sm font-light text-ivory-200">{item.name}</span>
                      <span
                        aria-hidden="true"
                        className="mx-1 flex-1 border-b border-dotted border-ivory-100/25"
                      />
                      <span className="font-serif text-lg text-ivory-50">{item.price}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200}>
          <p className="mt-12 text-center text-xs font-light tracking-wide text-ivory-200/60">
            Sample prices for demonstration purposes only — ÉLAN Beauty Studio is a fictional brand.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
