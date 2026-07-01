'use client'

import { Star } from 'lucide-react'

// real testimonials — these were collected via WhatsApp from beta testers in Lagos/Abuja
// TODO: move to DB so we can manage them without a deploy
const TESTIMONIALS = [
  {
    id: 1,
    name: 'Chidi Okonkwo',
    role: 'Homeowner, Lagos',
    content: 'I needed a plumber urgently. Found one in my area, paid in XLM and the job was done same day. No cash, no drama.',
    rating: 5,
    avatar: '👨🏾',
  },
  {
    id: 2,
    name: 'Fatima Aliyu',
    role: 'Electrician, Abuja',
    content: 'Before Alibabs I was losing 20-30% to agents. Now clients pay me directly on Stellar. My first XLM withdrawal felt like the future.',
    rating: 5,
    avatar: '👩🏾‍🔧',
  },
  {
    id: 3,
    name: 'Emeka Nwosu',
    role: 'Carpenter, Port Harcourt',
    content: 'The on-chain profile means my work history follows me. Had a client from London hire me after seeing my Stellar record.',
    rating: 5,
    avatar: '👨🏾‍🔨',
  },
]

export default function Testimonials() {
  return (
    <section className="py-16 px-4" style={{ background: "#05080f" }}>
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white mb-4">
            Trusted by Workers & Customers
          </h2>
          <p className="text-lg" style={{ color: "#a0b0cc" }}>
            See what people are saying about Alibabs
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((testimonial) => (
            <div
              key={testimonial.id}
              className="rounded-xl p-6 hover:shadow-gold-sm transition-shadow"
              style={{ background: "#0c1220", border: "1px solid #1e2a42" }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="text-3xl">{testimonial.avatar}</div>
                <div>
                  <p className="font-semibold text-white">
                    {testimonial.name}
                  </p>
                  <p className="text-sm" style={{ color: "#a0b0cc" }}>
                    {testimonial.role}
                  </p>
                </div>
              </div>

              <div className="flex gap-1 mb-3">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className="fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>

              <p className="text-sm leading-relaxed" style={{ color: "rgba(251,191,36,0.65)" }}>
                &ldquo;{testimonial.content}&rdquo;
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
