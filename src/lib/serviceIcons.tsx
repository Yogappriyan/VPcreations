import React from 'react';
import {
  Globe,
  ShoppingBag,
  Bot,
  Workflow,
  Cpu,
  Smartphone,
  Palette,
  Cloud,
  Receipt,
  Package,
  ClipboardList,
  Building2,
  Users,
  Wallet,
  GraduationCap,
  Stethoscope,
  Store,
  Truck,
  Home,
  Kanban,
  Layers,
  MessageSquare,
  Mail,
  FileSpreadsheet,
  FileText,
  Sparkles,
  Plug,
  ShieldCheck,
  Database,
  Code2,
  TrendingUp,
  Compass,
  Wrench,
  LucideProps
} from 'lucide-react';

export const SERVICE_ICON_MAP: Record<string, React.ComponentType<LucideProps>> = {
  Globe,
  ShoppingBag,
  Bot,
  Workflow,
  Cpu,
  Smartphone,
  Palette,
  Cloud,
  Receipt,
  Package,
  ClipboardList,
  Building2,
  Users,
  Wallet,
  GraduationCap,
  Stethoscope,
  Store,
  Truck,
  Home,
  Kanban,
  Layers,
  MessageSquare,
  Mail,
  FileSpreadsheet,
  FileText,
  Sparkles,
  Plug,
  ShieldCheck,
  Database,
  Code2,
  TrendingUp,
  Compass,
  Wrench
};

export const AVAILABLE_SERVICE_ICONS = Object.keys(SERVICE_ICON_MAP);

export function getServiceIcon(name?: string): React.ComponentType<LucideProps> {
  if (name && SERVICE_ICON_MAP[name]) {
    return SERVICE_ICON_MAP[name];
  }
  return Globe;
}
