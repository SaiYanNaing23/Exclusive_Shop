import Badge from "@/components/common/Badge";
import type { IconButtonProps } from "@/types/components/IconButton";

export default function IconButton({
  icon,
  badgeValue,
  onClick,
  className = "",
  ariaLabel = "icon button",
}: IconButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`relative inline-flex items-center justify-center p-2 rounded-md hover:bg-slate-100 ${className}`}
      aria-label={ariaLabel}
    >
      {icon}
      {badgeValue !== undefined && badgeValue > 0 && (
        <Badge value={badgeValue} />
      )}
    </button>
  );
}
