import Link from "next/link";
import { footerInfo, footerProducts, footerSupport, siteConfig } from "@/data/site";

export function Footer() {
  return (
    <footer className="bg-tertiary text-white">
      <div className="container mx-auto grid gap-10 px-4 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link href="/" className="flex items-center gap-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-xl font-bold">M</span>
            <span className="font-heading text-2xl font-bold">Medik</span>
          </Link>
          <p className="mt-4 text-sm text-white/70">
            {siteConfig.tagline}. Best suited for hospital supplies, clinics, and medical stores.
          </p>
          <div className="mt-4 flex gap-3">
            {["Facebook", "Twitter", "Instagram", "LinkedIn"].map((s) => (
              <a key={s} href="#" className="text-sm text-white/60 hover:text-secondary">
                {s}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-heading text-lg font-bold">Products</h4>
          <ul className="mt-4 space-y-2">
            {footerProducts.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-sm text-white/70 hover:text-secondary">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-heading text-lg font-bold">Support</h4>
          <ul className="mt-4 space-y-2">
            {footerSupport.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-sm text-white/70 hover:text-secondary">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-heading text-lg font-bold">Information</h4>
          <ul className="mt-4 space-y-2">
            {footerInfo.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-sm text-white/70 hover:text-secondary">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container mx-auto flex flex-wrap items-center justify-between gap-4 px-4 py-6 text-sm text-white/60">
          <p>Copyright © {new Date().getFullYear()} Medik | Designthemes</p>
          <div className="flex gap-4">
            <Link href="/privacy-policy" className="hover:text-secondary">Privacy</Link>
            <Link href="/shipping-details" className="hover:text-secondary">Shipping</Link>
            <Link href="/contact" className="hover:text-secondary">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
