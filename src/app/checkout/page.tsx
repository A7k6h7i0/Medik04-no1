"use client";

import { useState } from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Button } from "@/components/ui/Button";
import { useCart } from "@/context/CartContext";

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const [placed, setPlaced] = useState(false);

  if (placed) {
    return (
      <>
        <PageHeader title="Order Confirmed" />
        <section className="py-16 text-center">
          <div className="container mx-auto px-4">
            <h2 className="font-heading text-2xl font-bold text-primary">
              Thank you for your order!
            </h2>
            <p className="mt-4 text-muted">We will send a confirmation email shortly.</p>
            <div className="mt-8">
              <Button href="/shop">Continue Shopping</Button>
            </div>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <PageHeader
        title="Checkout"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Cart", href: "/cart" },
          { label: "Checkout" },
        ]}
      />
      <section className="py-16">
        <div className="container mx-auto max-w-4xl px-4">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              clearCart();
              setPlaced(true);
            }}
            className="grid gap-8 md:grid-cols-2"
          >
            <div className="space-y-4">
              <h3 className="font-heading text-xl font-bold">Billing Details</h3>
              {["First Name", "Last Name", "Email", "Phone", "Address", "City", "ZIP"].map(
                (field) => (
                  <input
                    key={field}
                    required
                    placeholder={field}
                    className="w-full rounded-lg border border-gray-200 px-4 py-3 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                )
              )}
            </div>
            <div className="rounded-xl bg-surface p-6">
              <h3 className="font-heading text-xl font-bold">Your Order</h3>
              <ul className="mt-4 space-y-2 text-sm">
                {items.map((i) => (
                  <li key={i.product.slug} className="flex justify-between">
                    <span>
                      {i.product.name} × {i.quantity}
                    </span>
                    <span>
                      $
                      {(
                        (i.product.salePrice ?? i.product.price) * i.quantity
                      ).toFixed(2)}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 border-t pt-4 flex justify-between font-bold text-lg">
                <span>Total</span>
                <span className="text-primary">${subtotal.toFixed(2)}</span>
              </div>
              <Button type="submit" className="mt-6 w-full">
                Place Order
              </Button>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}
