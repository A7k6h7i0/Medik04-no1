import {
  Activity,
  BadgeCheck,
  BarChart3,
  Battery,
  Bell,
  Droplet,
  Droplets,
  FlaskConical,
  Hand,
  HeartPulse,
  Leaf,
  Lock,
  Package,
  Phone,
  Shield,
  SprayCan,
  Store,
  Thermometer,
  Truck,
  Zap,
  type LucideIcon,
} from "lucide-react";
import type { FeatureIconName } from "@/types/feature-icon";

export type { FeatureIconName };

const iconMap: Record<FeatureIconName, LucideIcon> = {
  shield: Shield,
  "test-kit": FlaskConical,
  sanitizer: SprayCan,
  gloves: Hand,
  "heart-pulse": HeartPulse,
  cuff: Activity,
  display: BarChart3,
  approved: BadgeCheck,
  thermometer: Thermometer,
  zap: Zap,
  bell: Bell,
  battery: Battery,
  droplet: Droplet,
  droplets: Droplets,
  leaf: Leaf,
  package: Package,
  store: Store,
  truck: Truck,
  lock: Lock,
  phone: Phone,
};

export function FeatureIcon({
  name,
  size = "md",
}: {
  name: FeatureIconName;
  size?: "sm" | "md" | "lg";
}) {
  const Icon = iconMap[name];
  const box =
    size === "sm"
      ? "h-12 w-12"
      : size === "lg"
        ? "h-20 w-20"
        : "h-16 w-16";
  const icon =
    size === "sm" ? "h-6 w-6" : size === "lg" ? "h-10 w-10" : "h-8 w-8";

  return (
    <div
      className={`mx-auto flex ${box} items-center justify-center rounded-full bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white`}
      aria-hidden
    >
      <Icon className={icon} strokeWidth={1.75} />
    </div>
  );
}
