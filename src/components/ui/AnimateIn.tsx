"use client";

import { useEffect, useRef, useState, type ReactNode, type CSSProperties } from "react";

type AnimationType =
  | "fadeIn"
  | "fadeInLeft"
  | "fadeInRight"
  | "fadeInDown"
  | "fadeInUp";

const hiddenStyle: Record<AnimationType, CSSProperties> = {
  fadeIn: { opacity: 0 },
  fadeInLeft: { opacity: 0, transform: "translateX(-40px)" },
  fadeInRight: { opacity: 0, transform: "translateX(40px)" },
  fadeInDown: { opacity: 0, transform: "translateY(-30px)" },
  fadeInUp: { opacity: 0, transform: "translateY(30px)" },
};

const visibleStyle: CSSProperties = {
  opacity: 1,
  transform: "none",
};

export function AnimateIn({
  children,
  animation = "fadeInUp",
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  animation?: AnimationType;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: "-80px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        ...(!visible ? hiddenStyle[animation] : visibleStyle),
        transition: `opacity 0.8s ease-out ${delay}s, transform 0.8s ease-out ${delay}s`,
        willChange: visible ? "auto" : "opacity, transform",
      }}
    >
      {children}
    </div>
  );
}
