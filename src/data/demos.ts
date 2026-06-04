import type { FeatureIconName } from "@/types/feature-icon";

export type DemoPage = {
  slug: string;
  title: string;
  subtitle: string;
  heroImage: string;
  promoTitle: string;
  promoSubtitle: string;
  promoDiscount: string;
  features: { title: string; description: string; icon: FeatureIconName }[];
};

const img = (path: string) =>
  `https://medik.wpenginepowered.com/wp-content/uploads/${path}`;

export const demoPages: Record<string, DemoPage> = {
  "covid-19-supplies-demo": {
    slug: "covid-19-supplies-demo",
    title: "COVID-19 Supplies",
    subtitle: "Medical Supplies & Protective Equipment",
    heroImage: img("2020/05/covid-banner.jpg"),
    promoTitle: "Protect Your Family",
    promoSubtitle: "Premium COVID-19 prevention supplies",
    promoDiscount: "25% Off",
    features: [
      {
        title: "N95 Masks",
        description: "Certified filtration for maximum protection.",
        icon: "shield",
      },
      {
        title: "Test Kits",
        description: "Rapid results for peace of mind.",
        icon: "test-kit",
      },
      {
        title: "Sanitizers",
        description: "99.9% germ elimination formulas.",
        icon: "sanitizer",
      },
      {
        title: "Gloves",
        description: "Disposable nitrile gloves in bulk.",
        icon: "gloves",
      },
    ],
  },
  "pressure-monitor-demo": {
    slug: "pressure-monitor-demo",
    title: "Pressure Monitor",
    subtitle: "Digital Blood Pressure Devices",
    heroImage: img("2020/05/pressure-banner.jpg"),
    promoTitle: "Track Your Health",
    promoSubtitle: "Clinic-grade BP monitors for home use",
    promoDiscount: "20% Off",
    features: [
      {
        title: "Digital BP Monitor",
        description: "Automatic readings with memory.",
        icon: "heart-pulse",
      },
      {
        title: "Upper Arm Cuff",
        description: "Comfortable adjustable sizing.",
        icon: "cuff",
      },
      {
        title: "LCD Display",
        description: "Large, easy-to-read results.",
        icon: "display",
      },
      {
        title: "Doctor Approved",
        description: "Recommended for daily tracking.",
        icon: "approved",
      },
    ],
  },
  "thermometer-demo": {
    slug: "thermometer-demo",
    title: "Digital Thermometer",
    subtitle: "Accurate Temperature Monitoring",
    heroImage: img("2020/05/thermo-banner.jpg"),
    promoTitle: "Fast & Accurate",
    promoSubtitle: "Infrared and digital thermometers",
    promoDiscount: "15% Off",
    features: [
      {
        title: "Non-Contact",
        description: "Safe infrared forehead readings.",
        icon: "thermometer",
      },
      {
        title: "Digital Readout",
        description: "Results in under 10 seconds.",
        icon: "zap",
      },
      {
        title: "Fever Alert",
        description: "Visual and audio warnings.",
        icon: "bell",
      },
      {
        title: "Battery Included",
        description: "Ready to use out of the box.",
        icon: "battery",
      },
    ],
  },
  "hand-sanitizer": {
    slug: "hand-sanitizer",
    title: "Hand Sanitizer",
    subtitle: "Gel, Liquid & Herbal Formulas",
    heroImage: img("2020/05/5-14-1000x1000.jpg"),
    promoTitle: "Stay Protected",
    promoSubtitle: "Hospital-grade hand sanitizers",
    promoDiscount: "Save 20%",
    features: [
      {
        title: "Sanitizer Gel",
        description: "Thick gel for controlled application.",
        icon: "droplet",
      },
      {
        title: "Liquid Sanitizer",
        description: "Ideal for dispensers and clinics.",
        icon: "droplets",
      },
      {
        title: "Herbal Formula",
        description: "Gentle on skin with aloe vera.",
        icon: "leaf",
      },
      {
        title: "Bulk Packs",
        description: "Value packs for offices and schools.",
        icon: "package",
      },
    ],
  },
  "medik-shop": {
    slug: "medik-shop",
    title: "Medik Shop",
    subtitle: "Full Medical Equipment Store",
    heroImage: img("2020/05/shop-banner.jpg"),
    promoTitle: "Everything Medical",
    promoSubtitle: "One-stop shop for healthcare supplies",
    promoDiscount: "Shop Deals",
    features: [
      {
        title: "Wide Selection",
        description: "60+ products across categories.",
        icon: "store",
      },
      {
        title: "Fast Shipping",
        description: "Free shipping on orders over $50.",
        icon: "truck",
      },
      {
        title: "Secure Checkout",
        description: "Encrypted payment processing.",
        icon: "lock",
      },
      {
        title: "Expert Support",
        description: "Medical product specialists on call.",
        icon: "phone",
      },
    ],
  },
};

export function getDemoPage(slug: string): DemoPage | undefined {
  return demoPages[slug];
}
