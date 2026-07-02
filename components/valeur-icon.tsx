import {
  Landmark,
  Heart,
  HandHeart,
  Users,
  Rocket,
  Hammer,
  Sparkles,
  ShieldCheck,
  type LucideProps,
} from "lucide-react";
import type { ValeurItem } from "@/lib/site-config";

const iconMap: Record<ValeurItem["icon"], React.ComponentType<LucideProps>> = {
  Landmark,
  Heart,
  HandHeart,
  Users,
  Rocket,
  Hammer,
  Sparkles,
  ShieldCheck,
};

export function ValeurIcon({ icon, ...props }: { icon: ValeurItem["icon"] } & LucideProps) {
  const Icon = iconMap[icon];
  return <Icon aria-hidden="true" {...props} />;
}
