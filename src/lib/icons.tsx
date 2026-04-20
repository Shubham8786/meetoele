import { 
  type LucideIcon,
  Wind, 
  Sun, 
  Zap, 
  CheckCircle, 
  MessageCircle, 
  ArrowRight, 
  X, 
  Phone, 
  ShoppingBag,
  HardHat,
  Settings,
  Cpu,
  Star,
  Quote,
  TrendingUp,
  MapPin,
  ThumbsUp,
  Package
} from 'lucide-react'

export const iconMap: Record<string, LucideIcon> = {
  Wind,
  Sun,
  Zap,
  CheckCircle,
  MessageCircle,
  ArrowRight,
  X,
  Phone,
  ShoppingBag,
  HardHat,
  Settings,
  Cpu,
  Star,
  Quote,
  TrendingUp,
  MapPin,
  ThumbsUp,
  Package
}

export type IconName = keyof typeof iconMap

export function getIcon(name: string): LucideIcon {
  return iconMap[name as IconName] || Package
}
