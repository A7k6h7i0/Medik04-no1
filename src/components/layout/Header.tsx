"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ChevronDown,
  Heart,
  Mail,
  Menu,
  Phone,
  Search,
  ShoppingCart,
  User,
  X,
} from "lucide-react";
import { mainNav, siteConfig } from "@/data/site";
import { useCart } from "@/context/CartContext";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const { cartCount } = useCart();

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="bg-primary text-white">
        <div className="container mx-auto flex flex-wrap items-center justify-between gap-2 px-4 py-2 text-sm">
          <div className="flex flex-wrap items-center gap-4">
            <a href={`tel:${siteConfig.phone}`} className="flex items-center gap-2 hover:opacity-90">
              <Phone className="h-4 w-4" />
              {siteConfig.phone}
            </a>
            <span className="hidden h-4 w-px bg-white/40 sm:block" />
            <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-2 hover:opacity-90">
              <Mail className="h-4 w-4" />
              {siteConfig.email}
            </a>
          </div>
          <div className="flex items-center gap-3">
            {["twitter", "facebook", "instagram"].map((s) => (
              <a key={s} href="#" className="opacity-80 hover:opacity-100 capitalize">
                {s[0].toUpperCase()}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          <Link href="/" className="flex items-center gap-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-xl font-bold text-white">
              M
            </span>
            <span className="font-heading text-2xl font-bold text-primary">Medik</span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {mainNav.map((item) => (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => item.children && setOpenDropdown(item.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <Link
                  href={item.href}
                  className="flex items-center gap-1 px-4 py-2 font-medium text-nav transition-colors hover:text-primary"
                >
                  {item.label}
                  {item.children && <ChevronDown className="h-4 w-4" />}
                </Link>
                {item.children && openDropdown === item.label && (
                  <div className="absolute left-0 top-full min-w-[220px] rounded-lg border border-gray-100 bg-white py-2 shadow-lg">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block px-4 py-2 text-sm text-nav hover:bg-surface hover:text-primary"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button type="button" className="rounded-full p-2 text-nav hover:bg-surface hover:text-primary" aria-label="Search">
              <Search className="h-5 w-5" />
            </button>
            <Link href="/wishlist" className="rounded-full p-2 text-nav hover:bg-surface hover:text-primary" aria-label="Wishlist">
              <Heart className="h-5 w-5" />
            </Link>
            <Link href="/my-account" className="hidden rounded-full p-2 text-nav hover:bg-surface hover:text-primary sm:block" aria-label="Account">
              <User className="h-5 w-5" />
            </Link>
            <Link href="/cart" className="relative rounded-full p-2 text-nav hover:bg-surface hover:text-primary" aria-label="Cart">
              <ShoppingCart className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs text-white">
                  {cartCount}
                </span>
              )}
            </Link>
            <button
              type="button"
              className="rounded-lg p-2 text-nav lg:hidden"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Menu"
            >
              {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-gray-100 bg-white px-4 py-4 lg:hidden">
          {mainNav.map((item) => (
            <div key={item.label} className="border-b border-gray-50 py-2">
              <Link href={item.href} className="block font-medium text-nav" onClick={() => setMobileOpen(false)}>
                {item.label}
              </Link>
              {item.children?.map((child) => (
                <Link
                  key={child.href}
                  href={child.href}
                  className="block py-1 pl-4 text-sm text-muted"
                  onClick={() => setMobileOpen(false)}
                >
                  {child.label}
                </Link>
              ))}
            </div>
          ))}
        </div>
      )}
    </header>
  );
}
