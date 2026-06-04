"use client";

import { AnimateIn } from "./AnimateIn";

export function PageHeader({
  title,
  breadcrumbs,
}: {
  title: string;
  breadcrumbs?: { label: string; href?: string }[];
}) {
  return (
    <section className="bg-gradient-to-r from-primary to-secondary py-16 text-white">
      <div className="container mx-auto px-4">
        <AnimateIn animation="fadeInDown">
          <h1 className="font-heading text-4xl font-bold md:text-5xl">{title}</h1>
          {breadcrumbs && (
            <nav className="mt-4 flex flex-wrap gap-2 text-sm text-white/80">
              {breadcrumbs.map((crumb, i) => (
                <span key={crumb.label} className="flex items-center gap-2">
                  {i > 0 && <span>/</span>}
                  {crumb.href ? (
                    <a href={crumb.href} className="hover:text-white">
                      {crumb.label}
                    </a>
                  ) : (
                    <span className="text-white">{crumb.label}</span>
                  )}
                </span>
              ))}
            </nav>
          )}
        </AnimateIn>
      </div>
    </section>
  );
}
