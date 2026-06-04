"use client";

import { useState } from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Button } from "@/components/ui/Button";

export default function MyAccountPage() {
  const [tab, setTab] = useState<"login" | "register">("login");

  return (
    <>
      <PageHeader
        title="My Account"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "My Account" }]}
      />
      <section className="py-16">
        <div className="container mx-auto max-w-md px-4">
          <div className="mb-6 flex rounded-full bg-surface p-1">
            {(["login", "register"] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTab(t)}
                className={`flex-1 rounded-full py-2 text-sm font-medium capitalize transition-colors ${
                  tab === t ? "bg-primary text-white shadow-medik" : "text-muted"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
          <form className="space-y-4 rounded-xl border border-gray-100 bg-white p-8 shadow-sm">
            {tab === "register" && (
              <input
                required
                placeholder="Full Name"
                className="w-full rounded-lg border px-4 py-3 focus:border-primary focus:outline-none"
              />
            )}
            <input
              required
              type="email"
              placeholder="Email"
              className="w-full rounded-lg border px-4 py-3 focus:border-primary focus:outline-none"
            />
            <input
              required
              type="password"
              placeholder="Password"
              className="w-full rounded-lg border px-4 py-3 focus:border-primary focus:outline-none"
            />
            <Button type="submit" className="w-full">
              {tab === "login" ? "Login" : "Register"}
            </Button>
          </form>
        </div>
      </section>
    </>
  );
}
