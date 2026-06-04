import { PageHeader } from "@/components/ui/PageHeader";

export default function ShippingDetailsPage() {
  return (
    <>
      <PageHeader title="Shipping Details" breadcrumbs={[{ label: "Home", href: "/" }, { label: "Shipping" }]} />
      <section className="py-16">
        <div className="container mx-auto max-w-3xl px-4 text-muted">
          <h2 className="font-heading text-xl font-bold text-heading">Shipping Policy</h2>
          <p className="mt-4">Free standard shipping on orders over $50 within the continental United States. Medical equipment orders are processed within 1–2 business days.</p>
          <h2 className="mt-8 font-heading text-xl font-bold text-heading">Delivery Times</h2>
          <ul className="mt-4 list-disc space-y-2 pl-6">
            <li>Standard: 5–7 business days</li>
            <li>Express: 2–3 business days</li>
            <li>Overnight: 1 business day (select regions)</li>
          </ul>
          <h2 className="mt-8 font-heading text-xl font-bold text-heading">Returns</h2>
          <p className="mt-4">Unopened medical supplies may be returned within 30 days. Certain regulated items are non-returnable per health regulations.</p>
        </div>
      </section>
    </>
  );
}
