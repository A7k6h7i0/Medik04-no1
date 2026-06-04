"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Eye, Heart, ShoppingCart } from "lucide-react";
import type { Product } from "@/data/products";
import { fallbackProductImage } from "@/data/images";
import { useCart } from "@/context/CartContext";
import { StarRating } from "@/components/ui/StarRating";
import { AnimateIn } from "@/components/ui/AnimateIn";

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const { addToCart, toggleWishlist, isInWishlist } = useCart();
  const [imgSrc, setImgSrc] = useState(product.image);
  const price = product.salePrice ?? product.price;
  const hasSale = product.salePrice !== undefined;

  return (
    <AnimateIn animation="fadeInUp" delay={index * 0.05}>
      <div className="group relative overflow-hidden rounded-xl bg-white transition-all duration-300 hover:shadow-medik-accent">
        <div className="relative aspect-square overflow-hidden bg-surface">
          <Link href={`/product/${product.slug}`}>
            <Image
              src={imgSrc}
              alt={product.name}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 768px) 50vw, 20vw"
              onError={() => setImgSrc(fallbackProductImage)}
            />
          </Link>
          {!product.inStock && (
            <span className="absolute left-3 top-3 rounded bg-tertiary px-2 py-1 text-xs text-white">
              Sold Out
            </span>
          )}
          {hasSale && product.inStock && (
            <span className="absolute left-3 top-3 rounded bg-secondary px-2 py-1 text-xs text-white">
              Sale
            </span>
          )}
          <div className="absolute inset-x-0 bottom-0 flex translate-y-full justify-center gap-2 bg-primary/90 py-3 transition-transform duration-300 group-hover:translate-y-0">
            <button
              type="button"
              onClick={() => toggleWishlist(product.slug)}
              className="rounded-full bg-white/20 p-2 text-white hover:bg-white/30"
              aria-label="Add to wishlist"
            >
              <Heart className={`h-4 w-4 ${isInWishlist(product.slug) ? "fill-red-400 text-red-400" : ""}`} />
            </button>
            <Link
              href={`/product/${product.slug}`}
              className="rounded-full bg-white/20 p-2 text-white hover:bg-white/30"
              aria-label="Quick view"
            >
              <Eye className="h-4 w-4" />
            </Link>
            {product.inStock && (
              <button
                type="button"
                onClick={() => addToCart(product)}
                className="rounded-full bg-white/20 p-2 text-white hover:bg-white/30"
                aria-label="Add to cart"
              >
                <ShoppingCart className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        <div className="p-4 text-center">
          <p className="text-xs text-primary">
            {product.categories.join(", ")}
          </p>
          <Link href={`/product/${product.slug}`}>
            <h5 className="mt-1 font-heading font-semibold text-heading hover:text-primary">
              {product.name}
            </h5>
          </Link>
          <div className="mt-2 flex justify-center">
            <StarRating rating={product.rating} />
          </div>
          <div className="mt-2 flex items-center justify-center gap-2">
            {hasSale && (
              <span className="text-sm text-muted line-through">
                ${product.price.toFixed(2)}
              </span>
            )}
            <span className="font-semibold text-primary">
              ${price.toFixed(2)}
            </span>
          </div>
        </div>
      </div>
    </AnimateIn>
  );
}
