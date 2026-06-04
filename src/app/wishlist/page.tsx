"use client";

import { ProductCard } from "@/components/shop/ProductCard";
import { PageHeader } from "@/components/ui/PageHeader";
import { Button } from "@/components/ui/Button";
import { useCart } from "@/context/CartContext";
import { products } from "@/data/products";

export default function WishlistPage() {
  const { wishlist } = useCart();
  const wishlistProducts = products.filter((p) => wishlist.includes(p.slug));

  return (
    <>
      <PageHeader
        title="Wishlist"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Wishlist" }]}
      />
      <section className="py-16">
        <div className="container mx-auto px-4">
          {wishlistProducts.length === 0 ? (
            <div className="rounded-xl bg-surface py-16 text-center">
              <p className="text-muted">No items in your wishlist yet.</p>
              <div className="mt-6">
                <Button href="/shop">Browse Products</Button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
              {wishlistProducts.map((p, i) => (
                <ProductCard key={p.slug} product={p} index={i} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
