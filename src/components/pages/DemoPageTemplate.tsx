"use client";

import Image from "next/image";
import { ProductCard } from "@/components/shop/ProductCard";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { Button } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import type { DemoPage } from "@/data/demos";
import { products } from "@/data/products";
import { getProductImage } from "@/data/images";
import { FeatureIcon } from "@/components/icons/FeatureIcon";

export function DemoPageTemplate({ demo }: { demo: DemoPage }) {
  const related = products.slice(0, 6);

  return (
    <>
      <PageHeader
        title={demo.title}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: demo.title },
        ]}
      />
      <section className="relative overflow-hidden bg-surface py-16">
        <div className="container mx-auto grid items-center gap-10 px-4 lg:grid-cols-2">
          <AnimateIn animation="fadeInLeft">
            <span className="inline-block rounded-full bg-secondary/20 px-4 py-1 text-sm font-semibold text-primary">
              {demo.promoDiscount}
            </span>
            <h2 className="mt-4 font-heading text-4xl font-bold text-heading">
              {demo.promoTitle}
            </h2>
            <p className="mt-4 text-lg text-muted">{demo.promoSubtitle}</p>
            <p className="mt-2 text-muted">{demo.subtitle}</p>
            <div className="mt-8">
              <Button href="/shop" size="lg">
                Shop Now
              </Button>
            </div>
          </AnimateIn>
          <AnimateIn animation="fadeInRight">
            <div className="relative aspect-video overflow-hidden rounded-2xl bg-white shadow-medik">
              <Image
                src={related[0]?.image ?? getProductImage("n95-mask")}
                alt={demo.title}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </AnimateIn>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {demo.features.map((f, i) => (
              <AnimateIn key={f.title} animation="fadeInUp" delay={i * 0.1}>
                <div className="group rounded-xl border border-gray-100 p-6 text-center transition-shadow hover:shadow-medik-accent">
                  <FeatureIcon name={f.icon} />
                  <h4 className="mt-4 font-heading font-bold text-heading">{f.title}</h4>
                  <p className="mt-2 text-sm text-muted">{f.description}</p>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface py-16">
        <div className="container mx-auto px-4">
          <h2 className="mb-8 text-center font-heading text-3xl font-bold text-heading title-decoration">
            Related Products
          </h2>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
            {related.map((p, i) => (
              <ProductCard key={p.slug} product={p} index={i} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
