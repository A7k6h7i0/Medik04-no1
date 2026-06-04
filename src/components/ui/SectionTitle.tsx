"use client";

import { AnimateIn } from "./AnimateIn";

export function SectionTitle({
  title,
  subtitle,
  align = "center",
}: {
  title: string;
  subtitle?: string;
  align?: "left" | "center";
}) {
  return (
    <AnimateIn animation="fadeInDown" className={`mb-10 ${align === "center" ? "text-center" : "text-left"}`}>
      <h2 className="font-heading text-3xl font-bold text-heading md:text-4xl">
        <span className="relative inline-block after:absolute after:-bottom-2 after:left-1/2 after:h-1 after:w-16 after:-translate-x-1/2 after:bg-primary after:content-['']">
          {title}
        </span>
      </h2>
      {subtitle && (
        <p className="mt-4 font-body text-muted">{subtitle}</p>
      )}
    </AnimateIn>
  );
}
