'use client'

import { Star } from 'lucide-react'

const TESTIMONIALS = [
  {
    id: 1,
    name: 'Sarah Johnson',
    role: 'Homeowner',
    content: 'Found an amazing electrician through Aibabs. Professional, reliable, and fair pricing. Highly recommend!',
    rating: 5,
    avatar: '👩‍💼',
  },
  {
    id: 2,
    name: 'Marcus Chen',
    role: 'Plumber',
    content: 'Aibabs helped me reach more customers. The platform is easy to use and payments are secure.',
    rating: 5,
    avatar: '👨‍🔧',
  },
  {
    id: 3,
    name: 'Amara Okafor',
    role: 'Business Owner',
    content: 'We use Aibabs for all our maintenance needs. Consistent quality and quick response times.',
    rating: 5,
    avatar: '👩‍💼',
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
