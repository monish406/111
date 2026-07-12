import { Star } from "lucide-react";
import SectionWrapper from "@/components/ui/SectionWrapper";

const testimonials = [
  {
    name: "Ananya Sharma",
    role: "CTO, FinEdge",
    quote:
      "NexoraTech rebuilt our banking platform with zero downtime. Their engineering rigor is outstanding.",
  },
  {
    name: "James Miller",
    role: "Founder, ShopSwift",
    quote:
      "The team shipped our e-commerce app three weeks ahead of schedule with excellent quality.",
  },
  {
    name: "Priya Nair",
    role: "VP Engineering, HealthSync",
    quote:
      "Their cloud migration reduced our infrastructure costs by 40% within the first quarter.",
  },
];

export default function Testimonials() {
  return (
    <SectionWrapper>
      <div className="text-center mb-14">
        <h2 className="section-heading">What Our Clients Say</h2>
        <p className="section-subheading mx-auto">
          Trusted by startups and enterprises across industries.
        </p>
      </div>
      <div className="grid gap-8 md:grid-cols-3">
        {testimonials.map((t) => (
          <div
            key={t.name}
            className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm"
          >
            <div className="flex gap-1 text-yellow-400 mb-4">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={16} fill="currentColor" />
              ))}
            </div>
            <p className="text-gray-600 mb-6">&ldquo;{t.quote}&rdquo;</p>
            <p className="font-semibold text-dark">{t.name}</p>
            <p className="text-sm text-gray-500">{t.role}</p>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
