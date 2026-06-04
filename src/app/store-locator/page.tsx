import { PageHeader } from "@/components/ui/PageHeader";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { stores } from "@/data/stores";
import { MapPin, Phone, Clock } from "lucide-react";

export default function StoreLocatorPage() {
  return (
    <>
      <PageHeader
        title="Store Locator"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Contact", href: "/contact" },
          { label: "Store Locator" },
        ]}
      />
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid gap-6 md:grid-cols-2">
            {stores.map((store, i) => (
              <AnimateIn key={store.id} animation="fadeInUp" delay={i * 0.1}>
                <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm hover:shadow-medik-accent">
                  <h3 className="font-heading text-xl font-bold text-primary">
                    {store.name}
                  </h3>
                  <ul className="mt-4 space-y-2 text-sm text-muted">
                    <li className="flex items-start gap-2">
                      <MapPin className="h-4 w-4 shrink-0 text-primary" />
                      {store.address}, {store.city}
                    </li>
                    <li className="flex items-center gap-2">
                      <Phone className="h-4 w-4 text-primary" />
                      {store.phone}
                    </li>
                    <li className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-primary" />
                      {store.hours}
                    </li>
                  </ul>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
