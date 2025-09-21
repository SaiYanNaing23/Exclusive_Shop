import type { BadgeProps } from "@/types/components/badge";

export default function BadgeIcon({
  value,
  show = true,
  className = "",
}: BadgeProps) {
  if (!show) return null;

  return (
    <span
      aria-label={`${value} items`}
      className={`absolute -top-1 -right-1 inline-flex items-center justify-center h-5 w-5 rounded-full bg-red-500 text-white text-xs font-semibold ${className}`}
    >
      {value}
    </span>
  );
}
