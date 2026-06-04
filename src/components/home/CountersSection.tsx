"use client";

import { useEffect, useRef, useState } from "react";
import { AnimateIn } from "@/components/ui/AnimateIn";

const counters = [
  { end: 150, suffix: "+", label: "Products" },
  { end: 1200, suffix: "+", label: "Happy Clients" },
  { end: 48, suffix: "", label: "Websites Built" },
  { end: 10, suffix: "+", label: "Years Experience" },
];

function useCountUp(end: number, active: boolean) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!active) return;
    let start = 0;
    const duration = 2000;
    const step = Math.ceil(end / (duration / 16));
    const timer = setInterval(() => {
      start += step;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 16);
    return () => clearInterval(timer);
  }, [end, active]);
  return count;
}

export function CountersSection() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => e.isIntersecting && setActive(true),
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section ref={ref} className="bg-primary py-16 text-white">
      <div className="container mx-auto grid grid-cols-2 gap-8 px-4 md:grid-cols-4">
        {counters.map((c, i) => (
          <CounterItem key={c.label} {...c} active={active} delay={i} />
        ))}
      </div>
    </section>
  );
}

function CounterItem({
  end,
  suffix,
  label,
  active,
  delay,
}: {
  end: number;
  suffix: string;
  label: string;
  active: boolean;
  delay: number;
}) {
  const count = useCountUp(end, active);
  return (
    <AnimateIn animation="fadeInUp" delay={delay * 0.1} className="text-center">
      <div className="font-heading text-4xl font-bold md:text-5xl">
        {count}
        {suffix}
      </div>
      <p className="mt-2 text-white/80">{label}</p>
    </AnimateIn>
  );
}
