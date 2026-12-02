import {
  Clapperboard,
  Code2,
  Crown,
  Magnet,
  Megaphone,
  MessageCircle,
  Palette,
  SearchCheck,
  Share2,
  Sparkles,
  Target,
  TrendingUp,
} from "lucide-react";
import type { ServiceIconKey } from "@/data/services";

interface ServiceIconProps {
  icon: ServiceIconKey;
  className?: string;
}

export function ServiceIcon({ icon, className = "h-6 w-6" }: ServiceIconProps) {
  switch (icon) {
    case "share2":
      return <Share2 className={className} />;
    case "target":
      return <Target className={className} />;
    case "searchCheck":
      return <SearchCheck className={className} />;
    case "code2":
      return <Code2 className={className} />;
    case "trendingUp":
      return <TrendingUp className={className} />;
    case "sparkles":
      return <Sparkles className={className} />;
    case "palette":
      return <Palette className={className} />;
    case "crown":
      return <Crown className={className} />;
    case "clapperboard":
      return <Clapperboard className={className} />;
    case "magnet":
      return <Magnet className={className} />;
    case "messageCircle":
      return <MessageCircle className={className} />;
    case "megaphone":
      return <Megaphone className={className} />;
  }
}
