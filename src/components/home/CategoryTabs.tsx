"use client";

import Image from "next/image";
import { useState } from "react";
import { productCategories } from "@/data/site";
import { products } from "@/data/products";
import { ProductCard } from "@/components/shop/ProductCard";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { AnimateIn } from "@/components/ui/AnimateIn";

export function CategoryTabs() {
  const [active, setActive] = useState(0);
  const categoryName = productCategories[active]?.name ?? "Medication";
  const filtered = products.filter((p) =>
    p.categories.some(
      (c) =>
        c.toLowerCase().includes(categoryName.toLowerCase().slice(0, 4)) ||
        categoryName.toLowerCase().includes(c.toLowerCase().slice(0, 4))
    )
  );
  const displayProducts = filtered.length > 0 ? filtered.slice(0, 6) : products.slice(0, 6);

  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <SectionTitle
          title="Our Products"
          subtitle="Lorem Ipsum is simply dummy text of the printing and typesetting industry"
        />

        <AnimateIn animation="fadeInDown">
          <div className="mb-10 flex flex-wrap justify-center gap-4">
            {productCategories.map((cat, i) => (
              <button
                key={cat.name}
                type="button"
                onClick={() => setActive(i)}
                className={`flex flex-col items-center gap-2 rounded-xl px-4 py-3 transition-all ${
                  active === i
                    ? "bg-primary text-white shadow-medik"
                    : "bg-surface text-nav hover:bg-primary/10"
                }`}
              >
                <Image src={cat.icon} alt={cat.name} width={48} height={48} />
                <span className="text-sm font-medium">{cat.name}</span>
              </button>
            ))}
          </div>
        </AnimateIn>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {displayProducts.map((product, i) => (
            <ProductCard key={product.slug} product={product} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
