"use client";

import Image from "next/image";
import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";
import { Button } from "@/components/ui/Button";
import { useCart } from "@/context/CartContext";
import { Minus, Plus, Trash2 } from "lucide-react";

export default function CartPage() {
  const { items, updateQuantity, removeFromCart, subtotal } = useCart();

  return (
    <>
      <PageHeader
        title="Cart"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Shop", href: "/shop" },
          { label: "Cart" },
        ]}
      />
      <section className="py-16">
        <div className="container mx-auto px-4">
          {items.length === 0 ? (
            <div className="rounded-xl bg-surface py-16 text-center">
              <p className="text-lg text-muted">Your cart is empty.</p>
              <div className="mt-6">
                <Button href="/shop">Continue Shopping</Button>
              </div>
            </div>
          ) : (
            <div className="grid gap-8 lg:grid-cols-3">
              <div className="lg:col-span-2">
                <div className="space-y-4">
                  {items.map((item) => {
                    const price = item.product.salePrice ?? item.product.price;
                    return (
                      <div
                        key={item.product.slug}
                        className="flex gap-4 rounded-xl border border-gray-100 bg-white p-4 shadow-sm"
                      >
                        <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-lg bg-surface">
                          <Image
                            src={item.product.image}
                            alt={item.product.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div className="flex flex-1 flex-col justify-between">
                          <div>
                            <Link
                              href={`/product/${item.product.slug}`}
                              className="font-heading font-semibold hover:text-primary"
                            >
                              {item.product.name}
                            </Link>
                            <p className="text-primary font-semibold">
                              ${price.toFixed(2)}
                            </p>
                          </div>
                          <div className="flex items-center gap-3">
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(item.product.slug, item.quantity - 1)
                              }
                              className="rounded border p-1 hover:bg-surface"
                            >
                              <Minus className="h-4 w-4" />
                            </button>
                            <span>{item.quantity}</span>
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(item.product.slug, item.quantity + 1)
                              }
                              className="rounded border p-1 hover:bg-surface"
                            >
                              <Plus className="h-4 w-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => removeFromCart(item.product.slug)}
                              className="ml-auto text-red-500 hover:text-red-700"
                            >
                              <Trash2 className="h-5 w-5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
              <div className="rounded-xl bg-surface p-6 h-fit">
                <h3 className="font-heading text-xl font-bold">Cart Totals</h3>
                <div className="mt-4 flex justify-between border-b py-3">
                  <span>Subtotal</span>
                  <span className="font-semibold">${subtotal.toFixed(2)}</span>
                </div>
                <div className="mt-4 flex justify-between py-3 text-lg font-bold">
                  <span>Total</span>
                  <span className="text-primary">${subtotal.toFixed(2)}</span>
                </div>
                <div className="mt-6">
                  <Button href="/checkout" className="w-full">
                    Proceed to Checkout
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
