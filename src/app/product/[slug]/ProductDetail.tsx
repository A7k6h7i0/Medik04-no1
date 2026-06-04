"use client";

import Image from "next/image";
import { useState } from "react";
import { Heart, ShoppingCart } from "lucide-react";
import type { Product } from "@/data/products";
import { fallbackProductImage } from "@/data/images";
import { PageHeader } from "@/components/ui/PageHeader";
import { StarRating } from "@/components/ui/StarRating";
import { Button } from "@/components/ui/Button";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { useCart } from "@/context/CartContext";

export function ProductDetail({ product }: { product: Product }) {
  const { addToCart, toggleWishlist, isInWishlist } = useCart();
  const [imgSrc, setImgSrc] = useState(product.image);
  const price = product.salePrice ?? product.price;

  return (
    <>
      <PageHeader
        title={product.name}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Shop", href: "/shop" },
          { label: product.name },
        ]}
      />
      <section className="py-16">
        <div className="container mx-auto grid gap-12 px-4 lg:grid-cols-2">
          <AnimateIn animation="fadeInLeft">
            <div className="relative aspect-square overflow-hidden rounded-2xl bg-surface">
              <Image
                src={imgSrc}
                alt={product.name}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                onError={() => setImgSrc(fallbackProductImage)}
              />
            </div>
          </AnimateIn>
          <AnimateIn animation="fadeInRight">
            <p className="text-sm text-primary">{product.categories.join(" • ")}</p>
            <h1 className="mt-2 font-heading text-3xl font-bold text-heading">
              {product.name}
            </h1>
            <div className="mt-4">
              <StarRating rating={product.rating} />
            </div>
            <div className="mt-6 flex items-baseline gap-3">
              {product.salePrice && (
                <span className="text-xl text-muted line-through">
                  ${product.price.toFixed(2)}
                </span>
              )}
              <span className="text-3xl font-bold text-primary">
                ${price.toFixed(2)}
              </span>
            </div>
            <p className="mt-6 leading-relaxed text-muted">{product.description}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              {product.inStock ? (
                <Button onClick={() => addToCart(product)}>
                  <span className="flex items-center gap-2">
                    <ShoppingCart className="h-5 w-5" />
                    Add to Cart
                  </span>
                </Button>
              ) : (
                <span className="rounded-full bg-tertiary px-6 py-3 text-white">
                  Out of Stock
                </span>
              )}
              <button
                type="button"
                onClick={() => toggleWishlist(product.slug)}
                className="flex items-center gap-2 rounded-full border-2 border-primary px-6 py-3 text-primary hover:bg-primary hover:text-white"
              >
                <Heart
                  className={`h-5 w-5 ${isInWishlist(product.slug) ? "fill-current" : ""}`}
                />
                Wishlist
              </button>
            </div>
          </AnimateIn>
        </div>
      </section>
    </>
  );
}
