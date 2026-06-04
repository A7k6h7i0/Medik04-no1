import { getProductImage } from "./images";

export type Product = {
  slug: string;
  name: string;
  price: number;
  salePrice?: number;
  categories: string[];
  image: string;
  rating: number;
  inStock: boolean;
  description: string;
};

function product(
  data: Omit<Product, "image"> & { slug: string }
): Product {
  return { ...data, image: getProductImage(data.slug) };
}

export const products: Product[] = [
  product({ slug: "vitamin-c-tablet", name: "Vitamin C Tablet", price: 24.99, categories: ["Medicine", "Pills"], rating: 5, inStock: true, description: "High-potency vitamin C supplement for daily immune support." }),
  product({ slug: "sanitizer-gel", name: "Sanitizer Gel", price: 12.99, categories: ["Pharmacies", "Pills"], rating: 5, inStock: true, description: "Alcohol-based hand sanitizer gel with 99.9% germ protection." }),
  product({ slug: "liquid-sanitizer", name: "Liquid Sanitizer", price: 14.5, categories: ["Pharmacies", "Pills"], rating: 5, inStock: true, description: "Fast-drying liquid sanitizer for clinical and home use." }),
  product({ slug: "herbal-sanitizer", name: "Herbal Sanitizer", price: 16.99, categories: ["Medicine"], rating: 5, inStock: true, description: "Plant-based sanitizer with aloe and essential oils." }),
  product({ slug: "hand-sanitizer", name: "Hand Sanitizer", price: 9.99, salePrice: 7.99, categories: ["Medicine"], rating: 5, inStock: false, description: "Portable hand sanitizer bottle for on-the-go protection." }),
  product({ slug: "digital-thermometer", name: "Digital Thermometer", price: 29.99, categories: ["Devices"], rating: 5, inStock: true, description: "Accurate digital thermometer with fast readout." }),
  product({ slug: "infrared-thermometer", name: "Infrared Thermometer", price: 49.99, categories: ["Devices"], rating: 5, inStock: true, description: "Non-contact infrared thermometer for forehead readings." }),
  product({ slug: "forehead-thermometer", name: "Forehead Thermometer", price: 39.99, categories: ["Devices"], rating: 4.5, inStock: true, description: "Clinical-grade forehead thermometer with LCD display." }),
  product({ slug: "digital-pressure-machine", name: "Digital Pressure Machine", price: 89.99, categories: ["Equipments"], rating: 5, inStock: true, description: "Automatic blood pressure monitor with memory storage." }),
  product({ slug: "bp-machine", name: "BP Machine", price: 79.99, categories: ["Equipments"], rating: 4.5, inStock: true, description: "Upper arm blood pressure machine with large cuff." }),
  product({ slug: "n95-mask", name: "N95 Mask", price: 19.99, categories: ["Medicine"], rating: 5, inStock: true, description: "N95 respirator mask for maximum particle filtration." }),
  product({ slug: "3-ply-mask", name: "3 Ply Mask", price: 8.99, categories: ["Medicine"], rating: 4.5, inStock: true, description: "Disposable 3-ply surgical face masks, box of 50." }),
  product({ slug: "smart-mask", name: "Smart Mask", price: 34.99, categories: ["Devices"], rating: 5, inStock: true, description: "Reusable smart mask with replaceable filters." }),
  product({ slug: "safe-disposable-gloves", name: "Safe Disposable Gloves", price: 11.99, categories: ["Equipments"], rating: 5, inStock: true, description: "Nitrile disposable gloves for medical procedures." }),
  product({ slug: "glucometer-machine", name: "Glucometer Machine", price: 59.99, categories: ["Devices"], rating: 5, inStock: true, description: "Digital glucometer with test strips included." }),
  product({ slug: "cleaning-scissor", name: "Cleaning Scissor", price: 18.99, categories: ["Equipments"], rating: 4.5, inStock: true, description: "Stainless steel medical scissors for clinical use." }),
  product({ slug: "operation-scissors", name: "Operation Scissors", price: 22.99, categories: ["Equipments"], rating: 5, inStock: true, description: "Precision operation scissors for surgical settings." }),
  product({ slug: "first-aid-kit", name: "First Aid Kit", price: 45.99, categories: ["Medicine"], rating: 5, inStock: true, description: "Complete first aid kit for home and travel." }),
  product({ slug: "classic-stethoscope", name: "Classic Stethoscope", price: 69.99, categories: ["Devices"], rating: 5, inStock: true, description: "Professional dual-head stethoscope for clinicians." }),
  product({ slug: "portable-nebulizer", name: "Portable Nebulizer", price: 99.99, categories: ["Devices"], rating: 4.5, inStock: true, description: "Compact nebulizer for respiratory therapy at home." }),
  product({ slug: "microscope", name: "Microscope", price: 249.99, categories: ["Laboratory"], rating: 5, inStock: true, description: "Laboratory microscope for educational and clinical use." }),
  product({ slug: "test-kit", name: "Test Kit", price: 35.99, categories: ["Laboratory"], rating: 5, inStock: true, description: "Rapid diagnostic test kit with reliable results." }),
  product({ slug: "vaccine", name: "Vaccine", price: 0, categories: ["Medicine"], rating: 5, inStock: true, description: "Consult your pharmacist for vaccine availability." }),
  product({ slug: "pedometer", name: "Pedometer", price: 27.99, categories: ["Devices"], rating: 4, inStock: true, description: "Digital pedometer to track daily steps and activity." }),
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: string): Product[] {
  return products.filter((p) =>
    p.categories.some((c) => c.toLowerCase() === category.toLowerCase())
  );
}
