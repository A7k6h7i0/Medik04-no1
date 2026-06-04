import { getBlogImage } from "./images";

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  category: string;
  image: string;
  content: string[];
};

function post(data: Omit<BlogPost, "image"> & { slug: string }): BlogPost {
  return { ...data, image: getBlogImage(data.slug) };
}

export const blogPosts: BlogPost[] = [
  post({
    slug: "covid-prevention-tips",
    title: "Essential COVID-19 Prevention Tips for Families",
    excerpt: "Learn how protective gear and sanitizers help keep your household safe.",
    date: "2023-11-15",
    author: "Dr. Sarah Mitchell",
    category: "Health",
    content: [
      "The Medik team recommends a layered approach to prevention: masks, hand hygiene, and surface disinfection.",
      "Stock your home with FDA-approved sanitizers and maintain proper ventilation in shared spaces.",
      "Regular temperature checks using a digital thermometer can help identify symptoms early.",
    ],
  }),
  post({
    slug: "choosing-right-thermometer",
    title: "How to Choose the Right Medical Thermometer",
    excerpt: "Compare digital, infrared, and forehead thermometers for accurate readings.",
    date: "2023-10-22",
    author: "Medik Editorial",
    category: "Devices",
    content: [
      "Digital thermometers offer reliable oral and underarm readings for daily use.",
      "Infrared non-contact models are ideal for clinics screening multiple patients quickly.",
      "Always calibrate new devices and follow manufacturer guidelines for best accuracy.",
    ],
  }),
  post({
    slug: "home-blood-pressure-monitoring",
    title: "Home Blood Pressure Monitoring Guide",
    excerpt: "Why a quality BP machine matters for cardiovascular health tracking.",
    date: "2023-09-08",
    author: "Dr. James Chen",
    category: "Wellness",
    content: [
      "Consistent monitoring helps detect hypertension before complications arise.",
      "Choose a cuff size appropriate for your arm and sit quietly for five minutes before measuring.",
      "Record readings at the same time each day and share logs with your physician.",
    ],
  }),
  post({
    slug: "sanitizer-buying-guide",
    title: "Hand Sanitizer Buying Guide: Gel vs Liquid",
    excerpt: "Understand alcohol percentages and formulations for effective germ protection.",
    date: "2023-08-14",
    author: "Medik Editorial",
    category: "Products",
    content: [
      "Look for sanitizers with at least 60% alcohol content for effective disinfection.",
      "Gel formulas are less messy for personal carry; liquid versions suit high-traffic areas.",
      "Herbal options add skin conditioners but should still meet efficacy standards.",
    ],
  }),
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}
