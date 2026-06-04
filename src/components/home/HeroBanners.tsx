import { AnimateIn } from "@/components/ui/AnimateIn";
import { Button } from "@/components/ui/Button";

export function HeroBanners() {
  return (
    <section className="bg-gradient-to-br from-surface via-surface-alt to-white py-8 md:py-12">
      <div className="container mx-auto grid gap-6 px-4 md:grid-cols-2">
        <AnimateIn animation="fadeInLeft">
          <div className="rounded-2xl bg-gradient-to-br from-secondary/30 to-primary/20 p-8 md:p-12">
            <h2 className="font-heading text-4xl font-bold text-heading md:text-5xl">
              Save 20%
            </h2>
            <h3 className="mt-2 font-heading text-2xl font-light text-white md:text-3xl">
              On Sanitizers
            </h3>
            <p className="mt-3 font-body text-lg text-black/80">
              99.9% Germ Production
            </p>
            <div className="mt-6">
              <Button href="/shop">Shop Now</Button>
            </div>
          </div>
        </AnimateIn>

        <AnimateIn animation="fadeInRight">
          <div className="rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/40 p-8 text-right md:p-12">
            <h2 className="font-heading text-4xl font-bold text-heading md:text-5xl">
              15% Off
            </h2>
            <h3 className="mt-2 font-heading text-2xl font-light text-primary md:text-3xl">
              Protective Gears
            </h3>
            <p className="mt-3 font-body text-lg text-black/80">
              Covid Protection
            </p>
            <div className="mt-6 flex justify-end">
              <Button href="/shop" variant="secondary">
                Shop Now
              </Button>
            </div>
          </div>
        </AnimateIn>
      </div>
    </section>
  );
}
