import { HeroBanners } from "@/components/home/HeroBanners";
import { CategoryTabs } from "@/components/home/CategoryTabs";
import { FeaturesSection } from "@/components/home/FeaturesSection";
import { CountdownSection } from "@/components/home/CountdownSection";
import { CountersSection } from "@/components/home/CountersSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { ProductCard } from "@/components/shop/ProductCard";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { products } from "@/data/products";

export default function HomePage() {
  return (
    <>
      <HeroBanners />
      <CategoryTabs />
      <section className="bg-surface-alt py-16">
        <div className="container mx-auto px-4">
          <SectionTitle
            title="Featured Products"
            subtitle="Top-rated medical supplies this week"
          />
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
            {products.slice(6, 12).map((p, i) => (
              <ProductCard key={p.slug} product={p} index={i} />
            ))}
          </div>
        </div>
      </section>
      <FeaturesSection />
      <CountdownSection />
      <CountersSection />
      <TestimonialsSection />
    </>
  );
}
