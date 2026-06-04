import { AnimateIn } from "@/components/ui/AnimateIn";
import { Shield, Truck, Headphones, Award } from "lucide-react";

const features = [
  { icon: Shield, title: "Quality Products", desc: "Certified medical supplies from trusted brands." },
  { icon: Truck, title: "Free Shipping", desc: "Free delivery on orders over $50 nationwide." },
  { icon: Headphones, title: "24/7 Support", desc: "Expert assistance for all medical inquiries." },
  { icon: Award, title: "Best Prices", desc: "Competitive pricing on healthcare equipment." },
];

export function FeaturesSection() {
  return (
    <section className="bg-surface py-16">
      <div className="container mx-auto grid gap-8 px-4 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((f, i) => (
          <AnimateIn key={f.title} animation="fadeInUp" delay={i * 0.1}>
            <div className="group rounded-xl bg-white p-6 text-center shadow-sm transition-all hover:shadow-medik-accent">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                <f.icon className="h-8 w-8" />
              </div>
              <h4 className="mt-4 font-heading text-lg font-bold text-heading">{f.title}</h4>
              <p className="mt-2 text-sm text-muted">{f.desc}</p>
            </div>
          </AnimateIn>
        ))}
      </div>
    </section>
  );
}
