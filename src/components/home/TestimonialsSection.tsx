import { AnimateIn } from "@/components/ui/AnimateIn";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { StarRating } from "@/components/ui/StarRating";

const testimonials = [
  {
    name: "toxroom",
    text: "Excellent contact with Support. Very professional approach. The template is intuitive and easy to modify. Very good product — I recommend it!",
    rating: 5,
  },
  {
    name: "john_JT",
    text: "Well documented with good support team. I like the theme functionality and design. Nice work for medical stores.",
    rating: 4,
  },
  {
    name: "Thabuks",
    text: "Best design quality, great documentation, customizable, support is thumbs up. Perfect for our clinic website.",
    rating: 5,
  },
];

export function TestimonialsSection() {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <SectionTitle title="Customer Reviews" subtitle="What our clients say about Medik" />
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <AnimateIn key={t.name} animation="fadeInUp" delay={i * 0.15}>
              <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm transition-shadow hover:shadow-medik-secondary">
                <StarRating rating={t.rating} />
                <p className="mt-4 text-muted">&ldquo;{t.text}&rdquo;</p>
                <p className="mt-4 font-heading font-bold text-primary">— {t.name}</p>
              </div>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  );
}
