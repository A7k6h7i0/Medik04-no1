"use client";

import { useEffect, useState } from "react";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { Button } from "@/components/ui/Button";

function getTimeLeft() {
  const end = new Date();
  end.setDate(end.getDate() + 7);
  const diff = end.getTime() - Date.now();
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds };
}

export function CountdownSection() {
  const [time, setTime] = useState(getTimeLeft());

  useEffect(() => {
    const t = setInterval(() => setTime(getTimeLeft()), 1000);
    return () => clearInterval(t);
  }, []);

  const units = [
    { label: "Days", value: time.days },
    { label: "Hours", value: time.hours },
    { label: "Minutes", value: time.minutes },
    { label: "Seconds", value: time.seconds },
  ];

  return (
    <section className="bg-gradient-to-r from-surface-alt to-white py-20">
      <div className="container mx-auto px-4 text-center">
        <AnimateIn animation="fadeInDown">
          <h2 className="font-heading text-3xl font-bold text-heading md:text-4xl">
            <span className="animate-color-cycle">Medical Equipment</span> for Sale. Hurry!
          </h2>
          <p className="mt-4 font-body text-xl text-black">Offer Ends on</p>
        </AnimateIn>

        <AnimateIn animation="fadeInDown" delay={0.2}>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            {units.map((u) => (
              <div
                key={u.label}
                className="min-w-[80px] rounded-xl bg-white px-6 py-4 shadow-medik"
              >
                <span className="block font-body text-3xl font-black text-black">
                  {String(u.value).padStart(2, "0")}
                </span>
                <span className="text-sm font-light text-muted">{u.label}</span>
              </div>
            ))}
          </div>
        </AnimateIn>

        <AnimateIn animation="fadeInUp" delay={0.3}>
          <div className="mt-8">
            <Button href="/shop" size="lg">
              Shop Now
            </Button>
          </div>
        </AnimateIn>
      </div>
    </section>
  );
}
