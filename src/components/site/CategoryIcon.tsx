import { FileText, Pill, Sparkles, Leaf, Stethoscope, Baby, type LucideIcon } from 'lucide-react';

const MAP: Record<string, LucideIcon> = {
  FileText,
  Pill,
  Sparkles,
  Leaf,
  Stethoscope,
  Baby,
};

export function CategoryIcon({ name, size = 22, className }: { name: string; size?: number; className?: string }) {
  const Icon = MAP[name] ?? Pill;
  return <Icon size={size} className={className} />;
}
