"use client";

import { PageHeader } from "@/components/ui/PageHeader";
import { Button } from "@/components/ui/Button";
import { AnimateIn } from "@/components/ui/AnimateIn";
import { siteConfig } from "@/data/site";
import { Mail, MapPin, Phone, Clock } from "lucide-react";

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="Contact Us"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />
      <section className="py-16">
        <div className="container mx-auto grid gap-12 px-4 lg:grid-cols-2">
          <AnimateIn animation="fadeInLeft">
            <h2 className="font-heading text-2xl font-bold text-heading">Get in Touch</h2>
            <ul className="mt-6 space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 shrink-0 text-primary" />
                <span className="text-muted">{siteConfig.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary" />
                <a href={`tel:${siteConfig.phone}`} className="text-muted hover:text-primary">
                  {siteConfig.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-primary" />
                <a href={`mailto:${siteConfig.email}`} className="text-muted hover:text-primary">
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="h-5 w-5 text-primary" />
                <span className="text-muted">{siteConfig.hours}</span>
              </li>
            </ul>
            <div className="mt-8 aspect-video overflow-hidden rounded-xl bg-surface">
              <iframe
                title="Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.9663095343008!2d-74.00425878428618!3d40.74076684379132!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDQ0JzI2LjgiTiA3NMKwMDAnMTUuMyJX!5e0!3m2!1sen!2sus!4v1600000000000"
                className="h-full w-full border-0"
                loading="lazy"
              />
            </div>
          </AnimateIn>
          <AnimateIn animation="fadeInRight">
            <form className="space-y-4 rounded-xl bg-surface p-8">
              <input required placeholder="Your Name" className="w-full rounded-lg border bg-white px-4 py-3 focus:border-primary focus:outline-none" />
              <input required type="email" placeholder="Email" className="w-full rounded-lg border bg-white px-4 py-3 focus:border-primary focus:outline-none" />
              <input placeholder="Subject" className="w-full rounded-lg border bg-white px-4 py-3 focus:border-primary focus:outline-none" />
              <textarea required rows={5} placeholder="Message" className="w-full rounded-lg border bg-white px-4 py-3 focus:border-primary focus:outline-none" />
              <Button type="submit">Send Message</Button>
            </form>
          </AnimateIn>
        </div>
      </section>
    </>
  );
}
