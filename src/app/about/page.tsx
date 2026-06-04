import Image from "next/image";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { PageHeader } from "@/components/ui/PageHeader";
import { CountersSection } from "@/components/home/CountersSection";

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="About Us"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
      />
      <section className="py-16">
        <div className="container mx-auto grid items-center gap-12 px-4 lg:grid-cols-2">
          <AnimateIn animation="fadeInLeft">
            <h2 className="font-heading text-3xl font-bold text-heading">
              Welcome to Medik Medical Store
            </h2>
            <p className="mt-4 text-muted leading-relaxed">
              Medik is a responsive medical and drug store eCommerce theme, best suited for
              hospital supplies, clinics, medical supplies, and healthcare centers. We provide
              quality protective gears, surgical equipment, pharmacy products, and clinical
              laboratory supplies.
            </p>
            <p className="mt-4 text-muted leading-relaxed">
              Our mission is to make healthcare products accessible with professional service,
              competitive pricing, and fast nationwide shipping. Whether you need COVID-19
              prevention supplies or daily medical devices, Medik is your trusted partner.
            </p>
          </AnimateIn>
          <AnimateIn animation="fadeInRight">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-medik">
              <Image
                src="https://medik.wpenginepowered.com/wp-content/uploads/2020/05/shop-5-5-1000x1000.jpg"
                alt="About Medik"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </AnimateIn>
        </div>
      </section>
      <CountersSection />
    </>
  );
}
