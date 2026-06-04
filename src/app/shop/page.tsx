"use client";

import { useState } from "react";
import { ProductCard } from "@/components/shop/ProductCard";
import { PageHeader } from "@/components/ui/PageHeader";
import { products } from "@/data/products";

const categories = ["All", ...Array.from(new Set(products.flatMap((p) => p.categories)))];

export default function ShopPage() {
  const [filter, setFilter] = useState("All");
  const filtered =
    filter === "All"
      ? products
      : products.filter((p) => p.categories.includes(filter));

  return (
    <>
      <PageHeader
        title="Shop"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Shop" }]}
      />
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="mb-8 flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  filter === cat
                    ? "bg-primary text-white shadow-medik"
                    : "bg-surface text-nav hover:bg-primary/10"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <p className="mb-6 text-muted">{filtered.length} products found</p>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
            {filtered.map((p, i) => (
              <ProductCard key={p.slug} product={p} index={i} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
