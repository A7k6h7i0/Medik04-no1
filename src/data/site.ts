export const DEMO_BASE = "https://medik.wpenginepowered.com";
export const IMG = `${DEMO_BASE}/wp-content/uploads`;

export const siteConfig = {
  name: "Medik",
  tagline: "Medical & Drug Store eCommerce",
  phone: "00000111222",
  email: "info@somedomain.com",
  address: "123 Medical Street, Healthcare City, HC 10001",
  hours: "Mon - Fri: 9:00 AM - 6:00 PM",
};

export type NavItem = {
  label: string;
  href: string;
  children?: NavItem[];
};

export const mainNav: NavItem[] = [
  {
    label: "Home",
    href: "/",
    children: [
      { label: "Covid-19 Supplies Demo", href: "/covid-19-supplies-demo" },
      { label: "Pressure Monitor Demo", href: "/pressure-monitor-demo" },
      { label: "Thermometer Demo", href: "/thermometer-demo" },
      { label: "Hand Sanitizer", href: "/hand-sanitizer" },
      { label: "Medik Shop", href: "/medik-shop" },
    ],
  },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Collection", href: "/collection" },
  {
    label: "Shop",
    href: "/shop",
    children: [
      { label: "Cart", href: "/cart" },
      { label: "Checkout", href: "/checkout" },
      { label: "Wishlist", href: "/wishlist" },
      { label: "My account", href: "/my-account" },
    ],
  },
  {
    label: "Contact Us",
    href: "/contact",
    children: [{ label: "Store Locator", href: "/store-locator" }],
  },
];

export const footerProducts = [
  { label: "Glucometer", href: "/product/glucometer-machine" },
  { label: "Disposable Gloves", href: "/product/safe-disposable-gloves" },
  { label: "Cleaning Scissor", href: "/product/cleaning-scissor" },
  { label: "Smart Mask", href: "/product/smart-mask" },
];

export const footerSupport = [
  { label: "Digital Thermometer", href: "/product/digital-thermometer" },
  { label: "Pedometer", href: "/product/pedometer" },
  { label: "Cleaning Scissor", href: "/product/cleaning-scissor" },
  { label: "Smart Mask", href: "/product/smart-mask" },
];

export const footerInfo = [
  { label: "Operation Scissors", href: "/product/operation-scissors" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Shipping Details", href: "/shipping-details" },
  { label: "Store Locator", href: "/store-locator" },
];

export const productCategories = [
  { name: "Medication", icon: `${IMG}/2020/05/Medication.png` },
  { name: "Drugs", icon: `${IMG}/2020/05/Drugs.png` },
  { name: "Laboratory", icon: `${IMG}/2020/05/Laboratory.png` },
  { name: "Equipments", icon: `${IMG}/2020/05/Equipments.png` },
  { name: "Radiology", icon: `${IMG}/2020/05/Radiology.png` },
  { name: "Devices", icon: `${IMG}/2020/05/Devices.png` },
];
