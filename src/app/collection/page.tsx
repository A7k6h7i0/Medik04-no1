import { ProductCard } from "@/components/shop/ProductCard";
import { PageHeader } from "@/components/ui/PageHeader";
import { products } from "@/data/products";

export default function CollectionPage() {
  return (
    <>
      <PageHeader
        title="Collection"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Collection" }]}
      />
      <section className="py-16">
        <div className="container mx-auto px-4">
          <p className="mb-8 text-center text-muted">
            Browse our curated medical product collections
          </p>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
            {products.map((p, i) => (
              <ProductCard key={p.slug} product={p} index={i} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
