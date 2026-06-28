"use client";

import { Star } from "lucide-react";
import { useReveal } from "@/hooks/useReveal";

const TESTIMONIALS = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "Homeowner",
    content: "Found an amazing electrician through Alibabs. Professional, reliable, and fair pricing. Highly recommend!",
    rating: 5,
    photo: "https://images.unsplash.com/photo-1494790108755-2616b612b1c0?w=80&q=80",
  },
  {
    id: 2,
    name: "Marcus Chen",
    role: "Plumber",
    content: "Alibabs helped me reach more customers. The platform is easy to use and payments are always secure.",
    rating: 5,
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&q=80",
  },
  {
    id: 3,
    name: "Amara Okafor",
    role: "Business Owner",
    content: "We use Alibabs for all our maintenance needs. Consistent quality and quick response times every time.",
    rating: 5,
    photo: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=80&q=80",
  },
];

export default function Testimonials() {
  const sectionRef = useReveal();

  return (
    <section ref={sectionRef as React.RefObject<HTMLElement>} className="py-20 px-4 bg-[#060f1e]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <p className="reveal text-sm font-semibold uppercase tracking-wider mb-2" style={{ color: "#f59e0b" }}>Reviews</p>
          <h2 className="reveal reveal-delay-1 text-3xl font-bold text-white mb-3">Trusted by Workers & Customers</h2>
          <p className="reveal reveal-delay-2" style={{ color: "rgba(251,191,36,0.5)" }}>See what people are saying about Alibabs</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <div
              key={t.id}
              className={`reveal reveal-delay-${i + 3} card-hover rounded-2xl p-6`}
              style={{ border: "1px solid #1e2a42", background: "#0c1220" }}
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} size={15} className="fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-sm leading-relaxed mb-6" style={{ color: "rgba(251,191,36,0.6)" }}>"{t.content}"</p>
              <div className="flex items-center gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={t.photo}
                  alt={t.name}
                  className="w-10 h-10 rounded-full object-cover border-2" style={{ borderColor: "#f59e0b" }}
                />
                <div>
                  <p className="font-semibold text-white text-sm">{t.name}</p>
                  <p className="text-xs" style={{ color: "rgba(251,191,36,0.5)" }}>{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
