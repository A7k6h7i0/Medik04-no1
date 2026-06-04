/** Verified working image URLs from medik.wpenginepowered.com (HTTP 200) */
const CDN = "https://medik.wpenginepowered.com/wp-content/uploads";

export const productImages: Record<string, string> = {
  "vitamin-c-tablet": `${CDN}/2019/01/5-15-1000x1000.jpg`,
  "sanitizer-gel": `${CDN}/2020/05/5-14-1000x1000.jpg`,
  "liquid-sanitizer": `${CDN}/2020/05/shop-5-13-1000x1000.jpg`,
  "herbal-sanitizer": `${CDN}/2020/05/shop-4-14-1000x1000.jpg`,
  "hand-sanitizer": `${CDN}/2020/05/shop-4-13-1000x1000.jpg`,
  "digital-thermometer": `${CDN}/2019/01/product-12-1000x1000.jpg`,
  "infrared-thermometer": `${CDN}/2020/05/shop-4-22-1000x1000.jpg`,
  "forehead-thermometer": `${CDN}/2019/01/product-14-1000x1000.jpg`,
  "digital-pressure-machine": `${CDN}/2019/01/product-15-1000x1000.jpg`,
  "bp-machine": `${CDN}/2020/05/shop-5-10-1000x1000.jpg`,
  "n95-mask": `${CDN}/2020/05/shop-4-16-1000x1000.jpg`,
  "3-ply-mask": `${CDN}/2020/05/shop-4-17-1000x1000.jpg`,
  "smart-mask": `${CDN}/2019/01/product-4-1000x1000.jpg`,
  "safe-disposable-gloves": `${CDN}/2019/01/product-2-1000x1000.jpg`,
  "glucometer-machine": `${CDN}/2019/01/product-21-1000x1000.jpg`,
  "cleaning-scissor": `${CDN}/2019/01/product-19-1000x1000.jpg`,
  "operation-scissors": `${CDN}/2019/01/product-6-1000x1000.jpg`,
  "first-aid-kit": `${CDN}/2020/05/shop-5-5-1000x1000.jpg`,
  "classic-stethoscope": `${CDN}/2020/05/shop-5-2-1000x1000.jpg`,
  "portable-nebulizer": `${CDN}/2020/05/shop-5-3-1000x1000.jpg`,
  "microscope": `${CDN}/2020/05/shop-4-7-1000x1000.jpg`,
  "test-kit": `${CDN}/2020/05/shop-4-11-1000x1000.jpg`,
  "vaccine": `${CDN}/2020/05/shop-4-15-1000x1000.jpg`,
  "pedometer": `${CDN}/2019/07/product-1-1000x1000.jpg`,
};

export const blogImages: Record<string, string> = {
  "covid-prevention-tips": `${CDN}/2020/05/blog-4-1-1000x641.jpg`,
  "choosing-right-thermometer": `${CDN}/2020/05/blog-4-2-1000x641.jpg`,
  "home-blood-pressure-monitoring": `${CDN}/2020/05/blog-4-3-1000x641.jpg`,
  "sanitizer-buying-guide": `${CDN}/2020/05/blog-4-4-1000x641.jpg`,
};

export const fallbackProductImage = `${CDN}/2019/01/5-15-1000x1000.jpg`;

export function getProductImage(slug: string): string {
  return productImages[slug] ?? fallbackProductImage;
}

export function getBlogImage(slug: string): string {
  return blogImages[slug] ?? `${CDN}/2020/05/blog-4-6-1000x641.jpg`;
}
